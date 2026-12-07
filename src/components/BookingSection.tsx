import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Phone,
  User,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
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
    preferredTime: '',
    notes: '',
  });

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);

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

  useEffect(() => {
    if (preSelectedServiceId) {
      setFormData((prev) => ({ ...prev, serviceId: preSelectedServiceId }));
      setSubmittedWaUrl(null);
    }
  }, [preSelectedServiceId]);

  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    setFormData((prev) => ({
      ...prev,
      preferredDate: prev.preferredDate || `${yyyy}-${mm}-${dd}`,
      preferredTime: timeSlots[0].label,
    }));
  }, [lang]);

  const getSelectedServiceName = () => {
    if (formData.serviceId === 'general-consultation') {
      return isAr
        ? 'فحص وتشخيص عام للأسنان'
        : isEn
        ? 'Comprehensive Oral Examination & Checkup'
        : 'Consultation générale & Bilan';
    }
    if (formData.serviceId === 'emergency') {
      return isAr
        ? 'طوارئ وألم حاد في الأسنان'
        : isEn
        ? 'Emergency Dental Care (Severe Toothache)'
        : 'Urgence dentaire (douleur aiguë)';
    }
    const found = SERVICES_DATA.find((s) => s.id === formData.serviceId);
    if (!found) return formData.serviceId;
    return isAr ? found.titleAr : isEn ? found.titleEn : found.titleFr;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formData.fullName.trim();
    const cleanedPhone = formData.phone.replace(/\s+/g, '');

    if (trimmedName.length < 2) {
      setErrorMessage(
        isAr
          ? 'يرجى إدخال الاسم الكامل بشكل صحيح.'
          : isEn
          ? 'Please enter your full name.'
          : 'Veuillez saisir votre nom complet.'
      );
      return;
    }

    if (!/^[+0-9]{8,15}$/.test(cleanedPhone)) {
      setErrorMessage(
        isAr
          ? 'يرجى إدخال رقم هاتف صحيح للتواصل وتأكيد الموعد.'
          : isEn
          ? 'Please enter a valid phone number so we can confirm your appointment.'
          : 'Veuillez saisir un numéro de téléphone valide.'
      );
      return;
    }

    setErrorMessage(null);
    const serviceName = getSelectedServiceName();

    let message = '';
    if (isAr) {
      message = `السلام عليكم دكتور يوسف أيت أوزدي،\nأود طلب موعد في مركز ابتسامة الأفق (Horizon Smile) بمراكش:\n\nالاسم: ${trimmedName}\nالهاتف: ${formData.phone.trim()}\nالعلاج المطلوب: ${serviceName}\nالتاريخ المفضل: ${formData.preferredDate}\nالتوقيت المفضل: ${formData.preferredTime}\nملاحظات: ${formData.notes.trim() || 'لا توجد'}`;
    } else if (isEn) {
      message = `Hello Dr. Youssef Ait Ouzdi,\nI would like to request an appointment at Horizon Smile Dental Clinic Marrakech:\n\nName: ${trimmedName}\nPhone: ${formData.phone.trim()}\nService: ${serviceName}\nPreferred Date: ${formData.preferredDate}\nPreferred Time: ${formData.preferredTime}\nNotes: ${formData.notes.trim() || 'None'}`;
    } else {
      message = `Bonjour Dr. Youssef Ait Ouzdi,\nJe souhaite prendre un rendez-vous au centre Horizon Smile Marrakech :\n\nNom : ${trimmedName}\nTéléphone : ${formData.phone.trim()}\nSoin souhaité : ${serviceName}\nDate préférée : ${formData.preferredDate}\nCréneau horaire : ${formData.preferredTime}\nNotes : ${formData.notes.trim() || 'Aucune'}`;
    }

    const encoded = encodeURIComponent(message);
    setSubmittedWaUrl(`${CLINIC_INFO.whatsappUrl}?text=${encoded}`);
  };

  return (
    <section
      id="booking"
      className="py-16 lg:py-20 bg-linear-to-b from-slate-50 to-teal-50/40 border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-xs font-bold text-teal-700 tracking-wide mb-2">
            {isAr ? 'حجز المواعيد' : isEn ? 'Book an Appointment' : 'Prise de Rendez-vous'}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
            {isAr
              ? 'احجز موعد استشارتك مع د. يوسف أيت أوزدي'
              : isEn
              ? 'Schedule Your Consultation with Dr. Youssef Ait Ouzdi'
              : 'Planifiez Votre Consultation avec le Dr. Youssef'}
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            {isAr
              ? 'املأ الاستمارة أدناه لتجهيز طلب الموعد وإرساله مباشرة عبر الواتساب إلى عيادة ابتسامة الأفق بمراكش.'
              : isEn
              ? 'Fill out the form below to prepare and send your appointment request directly via WhatsApp to Horizon Smile.'
              : 'Complétez le formulaire ci-dessous pour préparer et envoyer votre demande par WhatsApp au cabinet.'}
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200/80 overflow-hidden">
            <div className="p-6 sm:p-8">
              {submittedWaUrl ? (
                <div className="py-6 text-center space-y-5">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-2 max-w-lg mx-auto">
                    <h3 className="text-xl font-extrabold text-slate-900">
                      {isAr
                        ? 'تم تجهيز طلب موعدكم بنجاح'
                        : isEn
                        ? 'Your Appointment Request Is Ready'
                        : 'Votre demande de rendez-vous est prête'}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {isAr
                        ? 'اضغط على الزر أدناه لإرسال تفاصيل الموعد مباشرة إلى واتساب العيادة وتأكيده فوراً.'
                        : isEn
                        ? 'Click the button below to send your appointment details directly on WhatsApp for quick confirmation.'
                        : 'Cliquez sur le bouton ci-dessous pour envoyer votre demande sur WhatsApp et confirmer l’horaire.'}
                    </p>
                  </div>

                  <div className="max-w-md mx-auto p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1.5">
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">{isAr ? 'الاسم:' : isEn ? 'Name:' : 'Nom :'}</span>
                      <strong className="text-slate-900">{formData.fullName}</strong>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">{isAr ? 'العلاج:' : isEn ? 'Service:' : 'Soin :'}</span>
                      <strong className="text-slate-900">{getSelectedServiceName()}</strong>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">{isAr ? 'التاريخ:' : isEn ? 'Date:' : 'Date :'}</span>
                      <strong className="text-slate-900 tabular-nums">{formData.preferredDate}</strong>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">{isAr ? 'الفترة:' : isEn ? 'Time:' : 'Créneau :'}</span>
                      <strong className="text-slate-900">{formData.preferredTime}</strong>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={submittedWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-white" />
                      <span>
                        {isAr
                          ? 'إرسال وتأكيد عبر واتساب الآن'
                          : isEn
                          ? 'Open WhatsApp & Send Request'
                          : 'Ouvrir WhatsApp et Envoyer'}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-85" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedWaUrl(null)}
                      className="px-4 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تعديل البيانات' : isEn ? 'Edit Details' : 'Modifier'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {errorMessage && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm font-medium flex items-center gap-2.5"
                    >
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="booking-fullname" className="block text-xs font-bold text-slate-700 mb-1.5">
                        {isAr ? 'الاسم الكامل *' : isEn ? 'Full Name *' : 'Nom et Prénom *'}
                      </label>
                      <div className="relative">
                        <User
                          className={`w-4 h-4 text-slate-400 absolute top-3 ${
                            isAr ? 'right-3.5' : 'left-3.5'
                          } pointer-events-none`}
                        />
                        <input
                          id="booking-fullname"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder={isAr ? 'مثال: كريم المنصوري' : isEn ? 'e.g. Karim Mansouri' : 'ex. Karim Mansouri'}
                          className={`w-full py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm text-slate-900 transition-colors outline-hidden ${
                            isAr ? 'pl-3 pr-10 text-right' : 'pr-3 pl-10 text-left'
                          }`}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="booking-phone" className="block text-xs font-bold text-slate-700 mb-1.5">
                        {isAr ? 'رقم الهاتف (للتأكيد والتواصل) *' : isEn ? 'Phone Number (for confirmation) *' : 'Numéro de Téléphone *'}
                      </label>
                      <div className="relative">
                        <Phone
                          className={`w-4 h-4 text-slate-400 absolute top-3 ${
                            isAr ? 'right-3.5' : 'left-3.5'
                          } pointer-events-none`}
                        />
                        <input
                          id="booking-phone"
                          type="tel"
                          required
                          dir="ltr"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="06 60 13 22 63"
                          className={`w-full py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm text-slate-900 transition-colors outline-hidden tabular-nums ${
                            isAr ? 'pl-3 pr-10 text-right' : 'pr-3 pl-10 text-left'
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="booking-service" className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isAr ? 'نوع العلاج أو الاستشارة المطلوبة *' : isEn ? 'Desired Treatment or Consultation *' : 'Traitement ou Consultation *'}
                    </label>
                    <select
                      id="booking-service"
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
                        {isAr ? 'طوارئ وألم حاد في الأسنان' : isEn ? 'Emergency Dental Care (Severe Toothache)' : 'Urgence dentaire (douleur aiguë)'}
                      </option>
                    </select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="booking-date" className="block text-xs font-bold text-slate-700 mb-1.5">
                        {isAr ? 'التاريخ المفضل للموعد *' : isEn ? 'Preferred Date *' : 'Date souhaitée *'}
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm text-slate-900 bg-white transition-colors outline-hidden tabular-nums"
                      />
                    </div>

                    <div>
                      <label htmlFor="booking-time" className="block text-xs font-bold text-slate-700 mb-1.5">
                        {isAr ? 'الفترة الزمنية المناسبة لكم *' : isEn ? 'Preferred Time Slot *' : 'Créneau horaire *'}
                      </label>
                      <select
                        id="booking-time"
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

                  <div>
                    <label htmlFor="booking-notes" className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isAr
                        ? 'ملاحظات إضافية أو وصف الحالة (اختياري)'
                        : isEn
                        ? 'Additional Notes or Symptoms (Optional)'
                        : 'Remarques ou détails sur vos symptômes (optionnel)'}
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder={
                        isAr
                          ? 'مثال: أرغب في تبييض قبل مناسبة، أو لدي ألم في الضرس العلوي...'
                          : isEn
                          ? 'e.g. Seeking smile makeover before an event, or pain in upper molar...'
                          : 'ex. Préférence pour un RDV en fin de journée...'
                      }
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm text-slate-900 transition-colors outline-hidden resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-4 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-base shadow-md transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
                    >
                      <WhatsAppIcon className="w-5 h-5 fill-white" />
                      <span>
                        {isAr
                          ? 'تأكيد طلب الموعد عبر الواتساب'
                          : isEn
                          ? 'Prepare Appointment Request via WhatsApp'
                          : 'Préparer la demande par WhatsApp'}
                      </span>
                    </button>
                  </div>

                  <p className="text-[11px] text-slate-500 text-center">
                    {isAr
                      ? 'نحترم خصوصية بياناتكم الطبية. لن يتم مشاركة معلوماتكم مع أي طرف ثالث.'
                      : isEn
                      ? 'Your medical details remain strictly confidential and are used solely to schedule your visit.'
                      : 'Vos coordonnées restent strictement confidentielles.'}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
