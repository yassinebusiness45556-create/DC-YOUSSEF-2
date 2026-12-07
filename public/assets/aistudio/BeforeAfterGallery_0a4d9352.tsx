import React, { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, ZoomIn, Check, X, Calendar } from 'lucide-react';
import { BEFORE_AFTER_CASES, CLINIC_INFO } from '../data/clinicData';
import { BeforeAfterCase, Language } from '../types/clinic';

interface BeforeAfterGalleryProps {
  lang: Language;
  onSelectCaseForBooking: (serviceId: string) => void;
}

export const BeforeAfterGallery: React.FC<BeforeAfterGalleryProps> = ({
  lang,
  onSelectCaseForBooking,
}) => {
  const isAr = lang === 'ar';
  const isEn = lang === 'en';
  const [activeFilter, setActiveFilter] = useState<'all' | 'whitening' | 'veneers' | 'cleaning' | 'prothesis'>('all');
  const [selectedCase, setSelectedCase] = useState<BeforeAfterCase | null>(null);

  const filterTabs = [
    { id: 'all', labelAr: 'جميع الحالات', labelFr: 'Tous les cas', labelEn: 'All Results' },
    { id: 'whitening', labelAr: 'تبييض الأسنان', labelFr: 'Blanchiment', labelEn: 'Teeth Whitening' },
    { id: 'veneers', labelAr: 'هوليوود سمايل', labelFr: 'Hollywood Smile', labelEn: 'Hollywood Smile' },
    { id: 'cleaning', labelAr: 'تنظيف وتلميع', labelFr: 'Détartrage & Soins', labelEn: 'Cleaning & Care' },
    { id: 'prothesis', labelAr: 'تعويضات وزراعة', labelFr: 'Prothèses', labelEn: 'Prosthetics' },
  ];

  const filteredCases = activeFilter === 'all'
    ? BEFORE_AFTER_CASES
    : BEFORE_AFTER_CASES.filter((c) => c.treatmentType === activeFilter);

  const getCaseTitle = (item: BeforeAfterCase) => {
    if (isAr) return item.titleAr;
    if (isEn) return item.titleEn;
    return item.titleFr;
  };

  const getCaseCategory = (item: BeforeAfterCase) => {
    if (isAr) return item.categoryAr;
    if (isEn) return item.categoryEn;
    return item.categoryFr;
  };

  const getCaseDescription = (item: BeforeAfterCase) => {
    if (isAr) return item.descriptionAr;
    if (isEn) return item.descriptionEn;
    return item.descriptionFr;
  };

  return (
    <section id="cases" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 bg-teal-100/70 border border-teal-200/80 px-3 py-1 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5 text-teal-700" />
            <span>{isAr ? 'نتائج حقيقية لمرضانا' : isEn ? 'Real Patient Smile Makeovers' : 'Résultats Réels de nos Patients'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            {isAr
              ? 'معرض حالات قبل وبعد بإشراف د. يوسف أيت أوزدي'
              : isEn
              ? 'Before & After Smile Transformations · Dr. Youssef Ait Ouzdi'
              : 'Galerie Avant-Après · Signée Dr. Youssef Ait Ouzdi'}
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            {isAr
              ? 'كل صورة تمثل قصة نجاح حقيقية تم علاجها داخل عيادة ابتسامة الأفق بالمحاميد مراكش. انقر على أي حالة لمعاينتها بالتفصيل.'
              : isEn
              ? 'Real clinical patient cases performed at Horizon Smile dental practice in Mhamid, Marrakech. Click on any case to zoom and inspect details.'
              : 'Des transformations réelles réalisées au cabinet Horizon Smile à Mhamid, Marrakech. Cliquez sur un cas pour observer le détail du travail.'}
          </p>
        </div>

        {/* Filter Tabs (Interactive buttons) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            const label = isAr ? tab.labelAr : isEn ? tab.labelEn : tab.labelFr;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as any)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200/80'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Cases Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCases.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col group"
            >
              {/* Image Preview Container */}
              <div 
                className="relative cursor-pointer overflow-hidden bg-slate-950 aspect-[3/4]"
                onClick={() => setSelectedCase(item)}
              >
                <img
                  src={item.imageSrc}
                  alt={getCaseTitle(item)}
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Pill Overlay */}
                <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
                  <span className="bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-md shadow-xs">
                    {getCaseCategory(item)}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-xs">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Split Guides (Avant / Après indicator) */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-between px-3 pointer-events-none opacity-90">
                  <span className="bg-amber-500/90 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-xs uppercase">
                    {isAr ? 'قبل (Avant)' : isEn ? 'Before' : 'Avant'}
                  </span>
                  <span className="bg-teal-600/90 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-xs uppercase">
                    {isAr ? 'بعد (Après)' : isEn ? 'After' : 'Après'}
                  </span>
                </div>

                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors" />
              </div>

              {/* Card Body */}
              <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm line-clamp-1">
                    {getCaseTitle(item)}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {getCaseDescription(item)}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedCase(item)}
                    className="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isAr ? 'معاينة النتيجة' : isEn ? 'View Result' : 'Voir en grand'}</span>
                    {isAr ? <ArrowLeft className="w-3 h-3" /> : <ArrowRight className="w-3 h-3" />}
                  </button>

                  <button
                    onClick={() => onSelectCaseForBooking(item.treatmentType)}
                    className="p-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-700 text-xs font-medium flex items-center gap-1 cursor-pointer transition-colors"
                    title={isAr ? 'احجز لهذا العلاج' : isEn ? 'Book for this result' : 'Réserver ce soin'}
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{isAr ? 'طلب موعد' : isEn ? 'Book' : 'RDV'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Zoomed Detailed View */}
        {selectedCase && (
          <div 
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedCase(null)}
          >
            <div 
              className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 border border-slate-100"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-base">
                    {getCaseTitle(selectedCase)}
                  </h3>
                  <p className="text-xs text-teal-400">
                    {getCaseCategory(selectedCase)} · Dr. Youssef Ait Ouzdi
                  </p>
                </div>
                <button
                  onClick={() => setSelectedCase(null)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* High-Res Image View */}
              <div className="relative bg-slate-950 flex items-center justify-center max-h-[60vh] overflow-hidden">
                <img
                  src={selectedCase.imageSrc}
                  alt={getCaseTitle(selectedCase)}
                  className="w-full h-auto max-h-[60vh] object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Modal Bottom Details & CTA */}
              <div className="p-5 space-y-4">
                <p className="text-sm text-slate-700 leading-relaxed">
                  {getCaseDescription(selectedCase)}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  <div className="text-xs text-slate-500">
                    <span>{isAr ? 'الموقع:' : isEn ? 'Location:' : 'Lieu :'}</span>{' '}
                    <strong className="text-slate-800">{CLINIC_INFO.districtEn} · {CLINIC_INFO.city}</strong>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        onSelectCaseForBooking(selectedCase.treatmentType);
                        setSelectedCase(null);
                      }}
                      className="px-4 py-2 text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 rounded-lg shadow-sm flex items-center gap-1.5 cursor-pointer"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{isAr ? 'احجز استشارة لهذه الحالة' : isEn ? 'Book consultation for this' : 'Prendre RDV pour ce soin'}</span>
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
