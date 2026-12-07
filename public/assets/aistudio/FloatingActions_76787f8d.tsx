import React from 'react';
import { MessageSquare, Phone } from 'lucide-react';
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
    <aside aria-label={isAr ? 'روابط التواصل السريع' : isEn ? 'Quick contact links' : 'Actions rapides'} className="fixed bottom-5 left-5 z-40 flex flex-col gap-2.5 items-start">
      {/* Quick WhatsApp trigger */}
      <a
        href={CLINIC_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white p-3 sm:px-4 sm:py-3 rounded-full shadow-xl shadow-emerald-900/25 transition-all hover:scale-105"
        title={isAr ? 'راسلنا مباشرة على الواتساب' : isEn ? 'Chat on WhatsApp' : 'Discutez sur WhatsApp'}
      >
        <MessageSquare className="w-5 h-5" />
        <span className="hidden sm:inline text-xs font-bold tracking-wide">
          {isAr ? 'واتساب العيادة' : 'WhatsApp'}
        </span>
      </a>

      {/* Quick Call trigger */}
      <a
        href={CLINIC_INFO.phoneTel}
        className="group flex items-center gap-2 bg-slate-900 hover:bg-slate-800 active:bg-black text-white p-3 sm:px-4 sm:py-2.5 rounded-full shadow-lg shadow-slate-900/30 transition-all hover:scale-105"
        title={isAr ? 'اتصل بالعيادة الآن' : isEn ? 'Call the clinic' : 'Appeler le cabinet'}
      >
        <Phone className="w-4 h-4 text-teal-400" />
        <span className="hidden sm:inline text-xs font-semibold" dir="ltr">
          {CLINIC_INFO.phone}
        </span>
      </a>
    </aside>
  );
};
