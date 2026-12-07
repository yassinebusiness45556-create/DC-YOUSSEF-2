import React from 'react';
import { Phone } from 'lucide-react';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { CLINIC_INFO } from '../data/clinicData';
import { Language } from '../types/clinic';

interface FloatingActionsProps {
  lang: Language;
  onBookClick: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const isEn = lang === 'en';

  return (
    <aside
      aria-label={isAr ? 'روابط التواصل السريع' : isEn ? 'Quick contact links' : 'Actions rapides'}
      className="fixed bottom-4 left-4 z-40 flex flex-col gap-2 items-start"
    >
      <a
        href={CLINIC_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white p-3 sm:px-4 sm:py-2.5 rounded-full shadow-lg shadow-emerald-950/20 transition-transform hover:scale-105 whitespace-nowrap"
        title={isAr ? 'راسلنا مباشرة على الواتساب' : isEn ? 'Chat on WhatsApp' : 'Discutez sur WhatsApp'}
      >
        <WhatsAppIcon className="w-5 h-5 fill-white" />
        <span className="hidden sm:inline text-xs font-bold">
          {isAr ? 'واتساب العيادة' : 'WhatsApp'}
        </span>
      </a>

      <a
        href={CLINIC_INFO.phoneTel}
        className="hidden sm:flex items-center gap-2 bg-[#006D77] hover:bg-[#005a63] active:bg-[#004e56] text-white px-4 py-2.5 rounded-full shadow-lg shadow-teal-950/25 border border-teal-400/30 transition-transform hover:scale-105 whitespace-nowrap"
        title={isAr ? 'اتصل بالعيادة الآن' : isEn ? 'Call the clinic' : 'Appeler le cabinet'}
      >
        <Phone className="w-4 h-4 text-cyan-200" />
        <span className="text-xs font-semibold tabular-nums" dir="ltr">
          {CLINIC_INFO.phone}
        </span>
      </a>
    </aside>
  );
};
