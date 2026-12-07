import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';
import { FAQ_DATA } from '../data/clinicData';
import { Language } from '../types/clinic';

interface FaqSectionProps {
  lang: Language;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const isEn = lang === 'en';
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-16 lg:py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 bg-teal-50 px-3 py-1 rounded-full mb-3 border border-teal-200/50">
            <HelpCircle className="w-3.5 h-3.5 text-teal-600" />
            <span>{isAr ? 'إجابات على استفساراتكم' : isEn ? 'Frequently Asked Questions' : 'Questions Fréquentes'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            {isAr
              ? 'الأسئلة الأكثر شيوعاً حول علاجات الأسنان'
              : isEn
              ? 'Answers to Common Patient Inquiries'
              : 'Tout Ce Que Vous Devez Savoir'}
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            {isAr
              ? 'نحرص على تزويدكم بكافة المعلومات الطبية الواضحة قبل وأثناء علاجكم في مركز ابتسامة الأفق.'
              : isEn
              ? 'Clear medical answers regarding teeth whitening, veneers, appointments, and insurance coverage.'
              : 'Retrouvez les réponses aux interrogations courantes de nos patients avant leur visite.'}
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {FAQ_DATA.map((item, idx) => {
            const isOpen = openIndex === idx;
            const question = isAr ? item.questionAr : isEn ? item.questionEn : item.questionFr;
            const answer = isAr ? item.answerAr : isEn ? item.answerEn : item.answerFr;

            return (
              <div
                key={idx}
                className="rounded-xl border border-slate-200/90 bg-slate-50/60 overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  className={`w-full p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-100/80 transition-colors ${
                    isAr ? 'text-right' : 'text-left'
                  }`}
                >
                  <span className={`text-sm sm:text-base font-bold transition-colors ${
                    isOpen ? 'text-teal-700' : 'text-slate-800'
                  }`}>
                    {question}
                  </span>

                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-teal-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className={`px-4 sm:px-5 pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-200/50 bg-white animate-in slide-in-from-top-1 duration-150 ${
                    isAr ? 'text-right' : 'text-left'
                  }`}>
                    {answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
