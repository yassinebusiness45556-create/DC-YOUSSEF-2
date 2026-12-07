import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Phone, User, MessageSquare, Sparkles } from 'lucide-react';
import { CLINIC_INFO, SERVICES_DATA } from '../data/clinicData';
import { Language, AppointmentData } from '../types/clinic';

interface BookingSectionProps {
  lang: Language;
  preSelectedServiceId?: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  lang,
  preSelectedServiceId,
}) => {
  const isAr = lang === 'ar';
  const isEn = lang === 'en';

  const [formData, setFormData] = useState<AppointmentData>({
    fullName: '',
    phone: '',
    serviceId: preSelectedServiceId || 'whitening',
    preferredDate: '',
    preferredTime: '10:00 - 12:00',
    notes: '',
  });

  useEffect(() => {
    if (preSelectedServiceId) {
      setFormData((prev) => ({ ...prev, serviceId: preSelectedServiceId }));
    }
  }, [preSelectedServiceId]);

  // Set default date to tomorrow
  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    setFormData((prev) => ({ ...prev, preferredDate: `${yyyy}-${mm}-${dd}` }));
  }, []);

  const timeSlots = isAr
    ? [
        { id: 'morning-1', label: 'الفترة الصباحية (09:30 - 11:30)' },
        { id: 'morning-2', label: 'منتصف النهار (11:30 - 13:30)' },
        { id: 'afternoon-1', label: 'الفترة المسائية (15:00 - 17:00)' },
        { id: 'afternoon-2', label: 'آخر المساء (17:00 - 19:00)' },
      ]
    : isEn
    ? [
        { id: 'morning-1', label: 'Morning (09:30 AM - 11:30 AM)' },
        { id: 'morning-2', label: 'Midday (11:30 AM - 01:30 PM)' },
        { id: 'afternoon-1', label: 'Afternoon (03:00 PM - 05:00 PM)' },
        { id: 'afternoon-2', label: 'Evening (05:00 PM - 07:00 PM)' },
      ]
    : [
        { id: 'morning-1', label: 'Matin (09h30 - 11h30)' },
        { id: 'morning-2', label: 'Midi (11h30 - 13h30)' },
        { id: 'afternoon-1', label: 'Après-midi (15h00 - 17h00)' },
        { id: 'afternoon-2', label: 'Fin d’après-midi (17h00 - 19h00)' },
      ];

  const handleWhatsAppBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) {
      alert(
        isAr
          ? 'يرجى إدخال الاسم ورقم الهاتف أولاً'
          : isEn
          ? 'Please enter your name and phone number'
          : 'Veuillez saisir votre nom et téléphone'
      );
      return;
    }

    const selectedService = SERVICES_DATA.find((s) => s.id === formData.serviceId);
    const serviceName = selectedService
      ? isAr
        ? selectedService.titleAr
        : isEn
        ? selectedService.titleEn
        : selectedService.titleFr
      : formData.serviceId;

    let message = '';
    if (isAr) {
      message = `السلام عليكم دكتور يوسف أيت أوزدي،\nأود طلب موعد في مركز ابتسامة الأفق (Horizon Smile) بمراكش:\n\n👤 الاسم: ${formData.fullName}\n📞 الهاتف: ${formData.phone}\n🦷 العلاج المطلوب: ${serviceName}\n📅 التاريخ المفضل: ${formData.preferredDate}\n⏰ التوقيت المفضل: ${formData.preferredTime}\n📝 ملاحظات: ${formData.notes || 'لا توجد'}`;
    } else if (isEn) {
      message = `Hello Dr. Youssef Ait Ouzdi,\nI would like to request an appointment at Horizon Smile Dental Clinic Marrakech:\n\n👤 Name: ${formData.fullName}\n📞 Phone: ${formData.phone}\n🦷 Service: ${serviceName}\n📅 Preferred Date: ${formData.preferredDate}\n⏰ Preferred Time: ${formData.preferredTime}\n📝 Notes: ${formData.notes || 'None'}`;
    } else {
      message = `Bonjour Dr. Youssef Ait Ouzdi,\nJe souhaite prendre un rendez-vous au centre Horizon Smile Marrakech :\n\n👤 Nom : ${formData.fullName}\n📞 Téléphone : ${formData.phone}\n🦷 Soin souhaité : ${serviceName}\n📅 Date préférée : ${formData.preferredDate}\n⏰ Créneau horaire : ${formData.preferredTime}\n📝 Notes : ${formData.notes || 'Aucune'}`;
    }

    const encoded = encodeURIComponent(message);
    window.open(`${CLINIC_INFO.whatsappUrl}?text=${encoded}`, '_blank');
  };

  return (
    <section id="booking" className="py-16 lg:py-20 bg-linear-to-b from-slate-50 to-teal-50/40 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 bg-teal-100/70 border border-teal-200/80 px-3 py-1 rounded-full mb-3">
            <Calendar className="w-3.5 h-3.5 text-teal-700" />
            <span>{isAr ? 'حجز المواعيد' : isEn ? 'Book an Appointment' : 'Prise de Rendez-vous'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            {isAr
              ? 'احجز موعد استشارتك مع د. يوسف أيت أوزدي'
              : isEn
              ? 'Schedule Your Consultation with Dr. Youssef Ait Ouzdi'
              : 'Planifiez Votre Consultation avec le Dr. Youssef'}
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            {isAr
              ? 'املأ الاستمارة أدناه واضغط على زر الواتساب لإرسال طلب الموعد مباشرة إلى عيادة ابتسامة الأفق بمراكش.'
              : isEn
              ? 'Fill out the form below and click the WhatsApp button to instantly send your appointment request to Horizon Smile.'
              : 'Complétez le formulaire ci-dessous et envoyez votre demande directement par WhatsApp au cabinet.'}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 overflow-hidden">
            <div className="p-6 sm:p-8">
              <form onSubmit={handleWhatsAppBooking} className="space-y-6">
                
                {/* Two Column Name & Phone */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isAr ? 'الاسم الكامل *' : isEn ? 'Full Name *' : 'Nom et Prénom *'}
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute top-3.5 right-3.5 pointer-events-none" />
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder={isAr ? 'مثال: كريم المنصوري' : isEn ? 'e.g. John Doe' : 'ex. Karim Mansouri'}
                        className="w-full pl-3 pr-10 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm text-slate-900 transition-colors outline-hidden"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isAr ? 'رقم الهاتف (للتأكيد والتواصل) *' : isEn ? 'Phone Number (for confirmation) *' : 'Numéro de Téléphone *'}
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute top-3.5 right-3.5 pointer-events-none" />
                      <input
                        type="tel"
                        required
                        dir="ltr"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="07 15 08 71 53"
                        className="w-full pl-3 pr-10 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm text-slate-900 transition-colors outline-hidden text-right"
                      />
                    </div>
                  </div>
                </div>

                {/* Treatment Choice */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {isAr ? 'نوع العلاج أو الاستشارة المطلوبة *' : isEn ? 'Desired Treatment or Consultation *' : 'Traitement ou Consultation *'}
                  </label>
                  <select
                    value={formData.serviceId}
                    onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm text-slate-900 bg-white transition-colors outline-hidden"
                  >
                    {SERVICES_DATA.map((srv) => (
                      <option key={srv.id} value={srv.id}>
                        {isAr ? srv.titleAr : isEn ? srv.titleEn : srv.titleFr}
                      </option>
                    ))}
                    <option value="general-consultation">
                      {isAr ? 'فحص وتشخيص عام للأسنان' : isEn ? 'Comprehensive Oral Examination & Checkup' : 'Consultation générale & Bilan'}
                    </option>
                    <option value="emergency">
                      {isAr ? 'طوارئ وألم حاد في الأسنان' : isEn ? 'Emergency Dental Care (Severe Toothache)' : 'Urgence dentaire (douleur aigue)'}
                    </option>
                  </select>
                </div>

                {/* Date & Time Slot */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isAr ? 'التاريخ المفضل للموعد *' : isEn ? 'Preferred Date *' : 'Date souhaitée *'}
                    </label>
                    <input
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm text-slate-900 bg-white transition-colors outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isAr ? 'الفترة الزمنية المناسبة لكم *' : isEn ? 'Preferred Time Slot *' : 'Créneau horaire *'}
                    </label>
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm text-slate-900 bg-white transition-colors outline-hidden"
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot.id} value={slot.label}>
                          {slot.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Notes / Comments */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {isAr ? 'ملاحظات إضافية أو وصف الحالة (اختياري)' : isEn ? 'Additional Notes or Symptoms (Optional)' : 'Remarques ou détails sur vos symptômes (optionnel)'}
                  </label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder={
                      isAr
                        ? 'مثال: أرغب في تبييض قبل مناسبة زفاف، أو لدي ألم في الضرس العلوي...'
                        : isEn
                        ? 'e.g. Seeking smile makeover before an event, or pain in upper molar...'
                        : 'ex. Préférence pour un RDV en fin de journée...'
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm text-slate-900 transition-colors outline-hidden resize-none"
                  />
                </div>

                {/* Single Powerful WhatsApp Booking Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-base shadow-lg shadow-emerald-600/25 transition-all hover:scale-[1.01] flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    <MessageSquare className="w-5 h-5" />
                    <span>
                      {isAr
                        ? 'إرسال طلب الموعد عبر الواتساب'
                        : isEn
                        ? 'Send Appointment Request via WhatsApp'
                        : 'Envoyer la demande par WhatsApp'}
                    </span>
                  </button>
                </div>

                <p className="text-[11px] text-slate-500 text-center">
                  {isAr
                    ? '🔒 نحترم خصوصية بياناتكم الطبية. سيتم فتح محادثة الواتساب مباشرة لإرسال طلبكم.'
                    : isEn
                    ? '🔒 Your medical details remain strictly confidential. WhatsApp will open instantly to send your request.'
                    : '🔒 Vos coordonnées restent strictement confidentielles. WhatsApp s’ouvrira instantanément.'}
                </p>

              </form>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
