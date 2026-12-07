import React from 'react';
import { Phone, Calendar, MessageCircle, MapPin, Award, CheckCircle2, Star, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { Language } from '../types/clinic';

interface HeroProps {
  lang: Language;
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onBookClick }) => {
  const isAr = lang === 'ar';
  const isEn = lang === 'en';

  const getTrustBadge = () => {
    if (isAr) return 'مركز طب وتجميل الأسنان المعتمد · مراكش - المحاميد';
    if (isEn) return 'Certified Modern Dental Clinic · Marrakech - Mhamid';
    return 'Centre Dentaire Certifié & Moderne · Marrakech - Mhamid';
  };

  const getDoctorName = () => {
    if (isAr) return CLINIC_INFO.doctorNameAr;
    if (isEn) return CLINIC_INFO.doctorNameEn;
    return CLINIC_INFO.doctorNameFr;
  };

  const getDoctorTitle = () => {
    if (isAr) return CLINIC_INFO.doctorTitleAr;
    if (isEn) return CLINIC_INFO.doctorTitleEn;
    return CLINIC_INFO.doctorTitleFr;
  };

  const getAddress = () => {
    if (isAr) return CLINIC_INFO.addressAr;
    if (isEn) return CLINIC_INFO.addressEn;
    return CLINIC_INFO.addressFr;
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:py-20 bg-linear-to-b from-teal-50/60 via-white to-slate-50">
      {/* Subtle background ambient decorations */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-cyan-200/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column (Text & CTAs) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Trust Kicker - clean unboxed metadata with separators */}
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-800 bg-teal-100/70 border border-teal-200/80 px-3.5 py-1.5 rounded-full">
              <Award className="w-4 h-4 text-teal-700" />
              <span>{getTrustBadge()}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.25] text-balance">
              {isAr ? (
                <>
                  ابتسامتكم المثالية تبدأ في <br className="hidden sm:inline" />
                  <span className="bg-linear-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                    مركز ابتسامة الأفق
                  </span> بمراكش
                </>
              ) : isEn ? (
                <>
                  Your Exceptional Smile Starts at <br className="hidden sm:inline" />
                  <span className="bg-linear-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                    Horizon Smile Clinic
                  </span> Marrakech
                </>
              ) : (
                <>
                  Votre Sourire d'Exception au <br className="hidden sm:inline" />
                  <span className="bg-linear-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                    Centre Horizon Smile
                  </span> Marrakech
                </>
              )}
            </h1>

            {/* Doctor title & description */}
            <div className="space-y-3">
              <p className="text-base sm:text-lg font-semibold text-teal-900 flex items-center gap-2">
                <span>
                  {isAr ? `بإشراف ${getDoctorName()}` : isEn ? `Led by ${getDoctorName()}` : `Sous la direction du ${getDoctorName()}`}
                </span>
                <span className="text-xs font-normal text-slate-500">
                  ({isAr ? 'طبيب وجراح الأسنان' : isEn ? 'Dental Surgeon' : 'Chirurgien-Dentiste'})
                </span>
              </p>
              
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {isAr
                  ? 'نوفر لكم رعاية فموية شاملة وتجميل أسنان بمستوى عالمي في قلب المحاميد مراكش. تبييض الأسنان الطبي، هوليوود سمايل، زراعة وعلاج العصب بأحدث المعدات الدقيقة وبدون أي ألم.'
                  : isEn
                  ? 'Comprehensive oral care and world-class aesthetic dentistry in the heart of Mhamid, Marrakech. Professional teeth whitening, Hollywood Smile veneers, implants, and painless root canal treatments with utmost comfort.'
                  : 'Une prise en charge globale et une dentisterie esthétique d’excellence au cœur de Mhamid, Marrakech. Éclaircissement dentaire professionnel, facettes Hollywood Smile, implants et soins dentaires avec un confort absolu et sans douleur.'}
              </p>
            </div>

            {/* Key Trust Points */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>{isAr ? 'أحدث التجهيزات الطبية' : isEn ? 'Modern Dental Tech' : 'Équipements Modernes'}</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>{isAr ? 'علاجات لطيفة وبدون ألم' : isEn ? 'Gentle & Painless' : 'Soins doux et indolores'}</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>{isAr ? 'تعقيم طبي صارم 100%' : isEn ? '100% Hospital Sterilization' : 'Stérilisation médicale stricte'}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                onClick={onBookClick}
                className="px-6 py-3.5 text-sm font-bold text-white bg-teal-600 hover:bg-teal-700 active:bg-teal-800 rounded-xl shadow-lg shadow-teal-600/25 transition-all hover:scale-[1.02] flex items-center gap-2.5 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>{isAr ? 'احجز موعدك الآن' : isEn ? 'Book Appointment' : 'Prendre Rendez-vous'}</span>
              </button>

              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 text-sm font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 rounded-xl transition-colors flex items-center gap-2 shadow-xs"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>{isAr ? 'واتساب مباشر' : isEn ? 'WhatsApp Direct' : 'WhatsApp Direct'}</span>
              </a>

              <a
                href={CLINIC_INFO.phoneTel}
                className="px-5 py-3.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors flex items-center gap-2 shadow-xs"
              >
                <Phone className="w-4 h-4 text-teal-600" />
                <span dir="ltr">{CLINIC_INFO.phone}</span>
              </a>
            </div>

            {/* Address micro-line */}
            <div className="pt-1 flex items-start gap-2 text-xs text-slate-500">
              <MapPin className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
              <span>{getAddress()}</span>
            </div>

          </div>

          {/* Right Column (Authentic Imagery Showcase) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Doctor Image with Horizon Smile illuminated logo */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 group">
                <img
                  src={CLINIC_INFO.media.doctorPortrait}
                  alt="Dr. Youssef Ait Ouzdi - Horizon Smile Marrakech"
                  className="w-full h-[430px] sm:h-[480px] object-cover object-top group-hover:scale-102 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Gradient overlay for bottom caption */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />

                {/* Bottom Card Overlay */}
                <div className="absolute bottom-4 inset-x-4 p-4 rounded-xl bg-white/95 backdrop-blur-md shadow-lg border border-slate-100 text-slate-900">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-bold text-base text-slate-900">
                        {getDoctorName()}
                      </h2>
                      <p className="text-xs text-teal-700 font-medium">
                        {getDoctorTitle()}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 bg-amber-50 border border-amber-200/80 px-2 py-1 rounded-md text-amber-800 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      <span>5.0</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Action Surgery Snapshot Card */}
              <div className="absolute -bottom-6 -left-6 sm:-left-8 max-w-[210px] sm:max-w-[230px] rounded-xl overflow-hidden shadow-xl border-2 border-white bg-white hidden sm:block">
                <img
                  src={CLINIC_INFO.media.surgeryAction}
                  alt="Soin dentaire en cabinet Horizon Smile Marrakech"
                  className="w-full h-28 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="p-2.5 bg-white">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-900">
                    <ShieldCheck className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>{isAr ? 'عناية متقدمة ودقيقة' : isEn ? 'Precision Care' : 'Précision & Confort'}</span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    {isAr ? 'أحدث كراسي ومعدات طب الأسنان' : isEn ? 'Latest dental technology' : 'Équipements dernière génération'}
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
