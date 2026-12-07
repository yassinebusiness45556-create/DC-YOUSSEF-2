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
  Calendar,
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

  const getIcon = (name: TreatmentService['iconName']) => {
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
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-xs font-bold text-teal-700 tracking-wide mb-2">
            {isAr ? 'الخدمات الطبية والتجميلية' : isEn ? 'Our Treatments & Specialities' : 'Nos Soins & Spécialités'}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
            {isAr
              ? 'رعاية متكاملة لصحة الفم والأسنان'
              : isEn
              ? 'Modern, Aesthetic & Comprehensive Dental Care'
              : 'Traitements Dentaires Modernes & Esthétiques'}
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            {isAr
              ? 'خدمات طبية وتجميلية متكاملة لصحة وجمال ابتسامتكم بأحدث التجهيزات الطبية.'
              : isEn
              ? 'Comprehensive dental care and smile aesthetics with modern clinical equipment.'
              : 'Des soins dentaires complets alliant confort, modernité et rigueur médicale.'}
          </p>
        </div>

        {/* Asymmetric prominence on featured treatments */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service, index) => (
            <div
              key={service.id}
              className={`p-6 rounded-2xl border transition-all duration-200 flex flex-col justify-between group ${
                service.featured
                  ? 'bg-teal-50/35 border-teal-200/90 hover:border-teal-400'
                  : 'bg-white border-slate-200/80 hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-teal-100/80 text-teal-700 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors">
                    {getIcon(service.iconName)}
                  </div>

                  {service.featured && (
                    <span className="text-[11px] font-semibold text-teal-700 bg-teal-50 border border-teal-200/80 px-2.5 py-1 rounded-md">
                      {isAr ? 'خدمة مميزة' : isEn ? 'Featured' : 'Soin Phare'}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                  {getServiceTitle(service)}
                </h3>

                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {getServiceDescription(service)}
                </p>
              </div>

              <div className="pt-5 mt-6 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onSelectService(service.id)}
                  className="w-full py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-xs font-bold text-teal-700 group-hover:text-teal-800 flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{isAr ? 'حجز موعد' : isEn ? 'Book Appointment' : 'Prendre Rendez-vous'}</span>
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
