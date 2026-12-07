import React from 'react';
import { Star, MessageSquareQuote, CheckCircle, Sparkles, ExternalLink, ThumbsUp, CornerDownLeft, CornerDownRight } from 'lucide-react';
import { TESTIMONIALS_DATA, CLINIC_INFO } from '../data/clinicData';
import { Language } from '../types/clinic';

interface TestimonialsSectionProps {
  lang: Language;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const isEn = lang === 'en';

  const getComment = (item: typeof TESTIMONIALS_DATA[0]) => {
    if (isAr) return item.commentAr;
    if (isEn) return item.commentEn;
    return item.commentFr;
  };

  const getDate = (item: typeof TESTIMONIALS_DATA[0]) => {
    if (isAr) return item.dateAr;
    if (isEn) return item.dateEn;
    return item.dateFr;
  };

  const getOwnerReplyText = (reply: NonNullable<typeof TESTIMONIALS_DATA[0]['ownerReply']>) => {
    if (isAr) return reply.textAr;
    if (isEn) return reply.textEn;
    return reply.textFr;
  };

  return (
    <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 bg-teal-100/70 border border-teal-200/80 px-3 py-1 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5 text-teal-700" />
            <span>{isAr ? 'تقييمات حقيقية من Google' : isEn ? 'Verified Google Reviews' : 'Avis Vérifiés Google Maps'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            {isAr
              ? 'تجارب مرضانا الحقيقية على Google Reviews'
              : isEn
              ? 'Authentic Patient Experiences on Google'
              : 'Ce que nos patients disent sur Google'}
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            {isAr
              ? 'تقييمات حقيقية وموثقة من مرضى زاروا عيادة ابتسامة الأفق بإشراف الدكتور يوسف أيت أوزدي في مراكش.'
              : isEn
              ? 'Real, verified feedback from patients treated at Horizon Smile dental practice in Marrakech.'
              : 'Témoignages authentiques laissés par nos patients suite à leurs soins au cabinet Horizon Smile.'}
          </p>
        </div>

        {/* Google Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.map((item) => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Reviewer Header matching Google layout */}
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 shadow-xs ${item.avatarBg}`}>
                    {item.avatarLetter}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-900 text-sm truncate">
                      {item.name}
                    </h3>
                    <span className="text-[11px] text-slate-400 block -mt-0.5">
                      {item.reviewCount}
                    </span>
                  </div>
                </div>

                {/* Stars + Date + NEW badge */}
                <div className="flex items-center gap-2 pt-0.5">
                  <div className="flex items-center gap-0.5">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <span className="text-[11px] text-slate-400">
                    {getDate(item)}
                  </span>

                  {item.isNew && (
                    <span className="bg-slate-100 text-slate-700 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
                      NEW
                    </span>
                  )}
                </div>

                {/* Main Review Text */}
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                  {getComment(item)}
                </p>

                {/* Owner Reply Box (if available) */}
                {item.ownerReply && (
                  <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs space-y-1">
                    <div className="flex items-center justify-between text-slate-500 font-medium text-[11px]">
                      <span className="flex items-center gap-1 font-bold text-teal-800">
                        {isAr ? <CornerDownLeft className="w-3 h-3 text-teal-600" /> : <CornerDownRight className="w-3 h-3 text-teal-600" />}
                        <span>{isAr ? 'رد من صاحب العيادة' : isEn ? 'Response from the owner' : 'Réponse du propriétaire'}</span>
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {isAr ? item.ownerReply.dateAr : isEn ? item.ownerReply.dateEn : item.ownerReply.dateFr}
                      </span>
                    </div>
                    <p className="text-slate-600 text-xs italic pl-4">
                      {getOwnerReplyText(item.ownerReply)}
                    </p>
                  </div>
                )}
              </div>

              {/* Bottom Google Verified Trust Tag */}
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{isAr ? 'تقييم موثق على Google' : isEn ? 'Verified on Google' : 'Avis vérifié Google'}</span>
                </span>

                <a
                  href={CLINIC_INFO.googleMapsReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1"
                >
                  <span>Google</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
