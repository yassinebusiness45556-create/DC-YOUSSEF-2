import React from 'react';
import { Phone, MapPin, Clock, ArrowUp, ExternalLink } from 'lucide-react';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { CLINIC_INFO } from '../data/clinicData';
import { Language } from '../types/clinic';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const isEn = lang === 'en';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getAddress = () => {
    if (isAr) return CLINIC_INFO.addressAr;
    if (isEn) return CLINIC_INFO.addressEn;
    return CLINIC_INFO.addressFr;
  };

  const getWorkingHours = () => {
    if (isAr) return CLINIC_INFO.workingHoursAr;
    if (isEn) return CLINIC_INFO.workingHoursEn;
    return CLINIC_INFO.workingHoursFr;
  };

  return (
    <footer className="bg-[#022A30] text-teal-100/70 pt-14 pb-10 border-t border-teal-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-teal-900/60">
          {/* Brand & Doctor Col */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-block p-2.5 rounded-xl bg-white shadow-xs">
              <img
                src={CLINIC_INFO.media.logo}
                alt={
                  isAr
                    ? 'مركز ابتسامة الأفق لطب الأسنان بمراكش'
                    : isEn
                    ? 'Horizon Smile Dental Clinic Marrakech'
                    : 'Horizon Smile Centre Dentaire Marrakech'
                }
                className="h-10 sm:h-11 w-auto object-contain"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            </div>

            <p className="text-xs sm:text-sm text-teal-100/80 leading-relaxed max-w-sm">
              {isAr
                ? 'عيادة متخصصة في طب وجراحة وتجميل الأسنان بأحدث التقنيات الطبية والقشور التجميلية في مراكش المحاميد. راحتكم وسلامة ابتسامتكم أولويتنا.'
                : isEn
                ? 'Modern dental surgery and smile aesthetics practice in Mhamid, Marrakech. Specializing in professional teeth whitening, veneers, implants, and gentle dental care.'
                : 'Cabinet dentaire moderne spécialisé en esthétique, éclaircissement dentaire et soins bucco-dentaires d’excellence à Marrakech Mhamid.'}
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-emerald-950 text-emerald-400 hover:bg-emerald-900 border border-emerald-800/70 text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 fill-emerald-400" />
                <span>WhatsApp</span>
              </a>

              <a
                href={CLINIC_INFO.phoneTel}
                className="px-3.5 py-2 rounded-lg bg-[#006D77] text-teal-50 hover:bg-[#00575F] border border-teal-500/30 text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-3.5 h-3.5" />
                <span dir="ltr" className="tabular-nums">{CLINIC_INFO.phone}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold text-white tracking-wide">
              {isAr ? 'روابط سريعة' : 'Navigation'}
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-teal-400 transition-colors">
                  {isAr ? 'عن الدكتور يوسف أيت أوزدي' : isEn ? 'About Dr. Youssef' : 'À propos du Dr. Youssef'}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-teal-400 transition-colors">
                  {isAr ? 'العلاجات والخدمات' : isEn ? 'Treatments & Services' : 'Soins & Traitements'}
                </a>
              </li>
              <li>
                <a href="#cases" className="hover:text-teal-400 transition-colors">
                  {isAr ? 'حالات قبل وبعد' : isEn ? 'Before & After Gallery' : 'Résultats Avant-Après'}
                </a>
              </li>
              <li>
                <a href="#video-tour" className="hover:text-teal-400 transition-colors">
                  {isAr ? 'فيديو جولة بالعيادة' : isEn ? 'Clinic Video Tour' : 'Visite vidéo de la clinique'}
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-teal-400 transition-colors">
                  {isAr ? 'حجز موعد أونلاين' : isEn ? 'Book an Appointment' : 'Prendre un rendez-vous'}
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-teal-400 transition-colors">
                  {isAr ? 'العنوان والموقع' : isEn ? 'Location & Access' : 'Accès & Horaires'}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Location Details */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-bold text-white tracking-wide">
              {isAr ? 'بيانات الاتصال والعنوان' : isEn ? 'Contact & Address' : 'Contact & Adresse'}
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{getAddress()}</span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <a href={CLINIC_INFO.phoneTel} className="hover:text-white font-mono tabular-nums" dir="ltr">
                  {CLINIC_INFO.phone}
                </a>
                <span className="text-slate-600">·</span>
                <a href={CLINIC_INFO.landlineTel} className="hover:text-white font-mono tabular-nums" dir="ltr">
                  {CLINIC_INFO.landline}
                </a>
              </div>

              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{getWorkingHours()}</span>
              </div>

              <div className="pt-1">
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-teal-400 hover:text-teal-300 text-xs font-semibold"
                >
                  <span>Google Maps: Horizon Smile Marrakech</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()}{' '}
            {isAr ? 'مركز ابتسامة الأفق لطب الأسنان (Horizon Smile)' : 'Centre Dentaire Horizon Smile'} ·{' '}
            {CLINIC_INFO.city}.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-teal-400 transition-colors cursor-pointer text-xs whitespace-nowrap"
          >
            <span>{isAr ? 'العودة إلى الأعلى' : isEn ? 'Back to top' : 'Haut de page'}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
