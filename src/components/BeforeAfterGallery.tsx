import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, ZoomIn, X, Calendar } from 'lucide-react';
import { BEFORE_AFTER_CASES, CLINIC_INFO } from '../data/clinicData';
import { BeforeAfterCase, Language, TreatmentCategory } from '../types/clinic';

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
  const [activeFilter, setActiveFilter] = useState<'all' | TreatmentCategory>('all');
  const [selectedCase, setSelectedCase] = useState<BeforeAfterCase | null>(null);

  const filterTabs: Array<{
    id: 'all' | TreatmentCategory;
    labelAr: string;
    labelFr: string;
    labelEn: string;
  }> = [
    { id: 'all', labelAr: 'جميع الحالات', labelFr: 'Tous les cas', labelEn: 'All Results' },
    { id: 'whitening', labelAr: 'تبييض الأسنان', labelFr: 'Blanchiment', labelEn: 'Teeth Whitening' },
    { id: 'veneers', labelAr: 'هوليوود سمايل', labelFr: 'Hollywood Smile', labelEn: 'Hollywood Smile' },
    { id: 'cleaning', labelAr: 'تنظيف وتلميع', labelFr: 'Détartrage & Soins', labelEn: 'Cleaning & Care' },
    { id: 'prothesis', labelAr: 'تعويضات وزراعة', labelFr: 'Prothèses', labelEn: 'Prosthetics' },
  ];

  const filteredCases =
    activeFilter === 'all'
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
        <div className="max-w-3xl mx-auto text-center mb-10">
          <p className="text-xs font-bold text-teal-700 tracking-wide mb-2">
            {isAr ? 'نتائج حقيقية لمرضانا' : isEn ? 'Real Patient Smile Makeovers' : 'Résultats Réels de nos Patients'}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
            {isAr
              ? 'معرض حالات قبل وبعد بإشراف د. يوسف أيت أوزدي'
              : isEn
              ? 'Before & After Smile Transformations · Dr. Youssef Ait Ouzdi'
              : 'Galerie Avant-Après · Signée Dr. Youssef Ait Ouzdi'}
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            {isAr
              ? 'حالات حقيقية تم علاجها داخل عيادة ابتسامة الأفق بالمحاميد مراكش. انقر على أي حالة لمعاينتها بالتفصيل.'
              : isEn
              ? 'Real clinical patient cases performed at Horizon Smile dental practice in Mhamid, Marrakech. Click any case to inspect details.'
              : 'Des transformations réelles réalisées au cabinet Horizon Smile à Mhamid, Marrakech. Cliquez sur un cas pour voir le détail.'}
          </p>
        </div>

        {/* Interactive Filter Segmented Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            const label = isAr ? tab.labelAr : isEn ? tab.labelEn : tab.labelFr;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-teal-600 text-white shadow-xs'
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
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col group"
            >
              <button
                type="button"
                className="relative cursor-pointer overflow-hidden bg-[#002B30] aspect-[3/4] text-left w-full"
                onClick={() => setSelectedCase(item)}
                aria-label={getCaseTitle(item)}
              >
                <img
                  src={item.imageSrc}
                  alt={getCaseTitle(item)}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />

                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow-xs">
                  <ZoomIn className="w-4 h-4" />
                </span>

                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-between px-3 pointer-events-none">
                  <span className="bg-[#00474F]/90 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                    {isAr ? 'قبل' : isEn ? 'Before' : 'Avant'}
                  </span>
                  <span className="bg-teal-600/90 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                    {isAr ? 'بعد' : isEn ? 'After' : 'Après'}
                  </span>
                </div>
              </button>

              <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                <div>
                  <p className="text-[11px] font-semibold text-teal-700 mb-1">
                    {getCaseCategory(item)}
                  </p>
                  <h3 className="font-bold text-slate-900 text-sm line-clamp-1">
                    {getCaseTitle(item)}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                    {getCaseDescription(item)}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCase(item)}
                    className="text-xs font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{isAr ? 'معاينة النتيجة' : isEn ? 'View Result' : 'Voir en grand'}</span>
                    {isAr ? <ArrowLeft className="w-3 h-3" /> : <ArrowRight className="w-3 h-3" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectCaseForBooking(item.treatmentType)}
                    className="px-2.5 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap shrink-0"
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

        {/* Detailed Inspection Modal */}
        {selectedCase && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedCase(null)}
          >
            <div
              className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-100"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 bg-[#006D77] text-white flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-base">{getCaseTitle(selectedCase)}</h3>
                  <p className="text-xs text-teal-200">
                    {getCaseCategory(selectedCase)} · Dr. Youssef Ait Ouzdi
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCase(null)}
                  aria-label="Close modal"
                  className="p-2 text-teal-100 hover:text-white rounded-lg hover:bg-[#00575F] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative bg-[#002B30] flex items-center justify-center max-h-[60vh] overflow-hidden">
                <img
                  src={selectedCase.imageSrc}
                  alt={getCaseTitle(selectedCase)}
                  className="w-full h-auto max-h-[60vh] object-contain"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-5 space-y-4">
                <p className="text-sm text-slate-700 leading-relaxed">
                  {getCaseDescription(selectedCase)}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  <div className="text-xs text-slate-500">
                    <span>{isAr ? 'الموقع:' : isEn ? 'Location:' : 'Lieu :'}</span>{' '}
                    <strong className="text-slate-800">
                      {CLINIC_INFO.districtEn} · {CLINIC_INFO.city}
                    </strong>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectCaseForBooking(selectedCase.treatmentType);
                      setSelectedCase(null);
                    }}
                    className="px-4 py-2 text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 rounded-lg shadow-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>
                      {isAr
                        ? 'احجز استشارة لهذه الحالة'
                        : isEn
                        ? 'Book consultation for this'
                        : 'Prendre RDV pour ce soin'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
