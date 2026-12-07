import React from 'react';
import { 
  Sparkles, 
  Smile, 
  ShieldCheck, 
  HeartPulse, 
  Activity, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  Calendar
} from 'lucide-react';
import { SERVICES_DATA } from '../data/clinicData';
import { Language, TreatmentService } from '../types/clinic';

interface ServicesSectionProps {
  lang: Language;
  onSelectService: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ lang, onSelectService }) => {
  const isAr = lang === 'ar';
  const isEn = lang === 'en';

  const getIcon = (name: string) => {
    switch (name) {
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Smile':
        return <Smile className="w-5 h-5" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5" />;
      case 'HeartPulse':
        return <HeartPulse className="w-5 h-5" />;
      case 'Activity':
        return <Activity className="w-5 h-5" />;
      case 'CheckCircle2':
      default:
        return <CheckCircle2 className="w-5 h-5" />;
    }
  };

  const getServiceTitle = (s: TreatmentService) => {
    if (isAr) return s.titleAr;
    if (isEn) return s.titleEn;
    return s.titleFr;
  };

  const getServiceDescription = (s: TreatmentService) => {
    if (isAr) return s.descriptionAr;
    if (isEn) return s.descriptionEn;
    return s.descriptionFr;
  };

  return (
    <section id="services" className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 bg-teal-50 px-3 py-1 rounded-full mb-3 border border-teal-200/50">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>{isAr ? 'علاجات وخدمات العيادة' : isEn ? 'Our Treatments & Specialities' : 'Nos Soins & Spécialités'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            {isAr
              ? 'حلول شاملة لصحة وجمال أسنانكم بمراكش'
              : isEn
              ? 'Modern, Aesthetic & Comprehensive Dental Care'
              : 'Traitements Dentaires Modernes & Esthétiques'}
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            {isAr
              ? 'نستخدم أحدث الأجهزة الطبية والمواد المعتمدة لنضمن لكم نتائج تدوم طويلاً وتجربة علاجية مريحة وبدون ألم.'
              : isEn
              ? 'Utilizing advanced dental technology and certified materials for lasting dental health, natural beauty, and zero pain.'
              : 'Des technologies avancées et des matériaux certifiés pour un confort absolu et des résultats pérennes.'}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between group ${
                service.featured
                  ? 'bg-linear-to-b from-teal-50/40 via-white to-slate-50 border-teal-200/80 shadow-xs hover:shadow-md hover:border-teal-400'
                  : 'bg-white border-slate-200/80 hover:border-slate-300 shadow-xs hover:shadow-md'
              }`}
            >
              <div>
                {/* Icon & Featured Header */}
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-teal-100/80 text-teal-700 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors shadow-xs">
                    {getIcon(service.iconName)}
                  </div>

                  {service.featured && (
                    <span className="text-[11px] font-semibold text-teal-700 bg-teal-50 border border-teal-200/80 px-2.5 py-1 rounded-md">
                      {isAr ? 'علاج تجميلي رئيسي' : isEn ? 'Featured Care' : 'Soin Phare'}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                  {getServiceTitle(service)}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {getServiceDescription(service)}
                </p>
              </div>

              {/* Card Footer CTA */}
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => onSelectService(service.id)}
                  className="text-xs font-bold text-teal-600 group-hover:text-teal-700 flex items-center gap-1.5 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{isAr ? 'حجز موعد لهذا العلاج' : isEn ? 'Book this treatment' : 'Réserver ce traitement'}</span>
                  {isAr ? (
                    <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
