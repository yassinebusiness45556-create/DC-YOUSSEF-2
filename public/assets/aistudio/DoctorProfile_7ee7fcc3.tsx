import React from 'react';
import { Award, ShieldCheck, Heart, Sparkles, CheckCircle, Clock, MapPin } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { Language } from '../types/clinic';

interface DoctorProfileProps {
  lang: Language;
}

export const DoctorProfile: React.FC<DoctorProfileProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const isEn = lang === 'en';

  const commitments = [
    {
      icon: Heart,
      titleAr: 'رعاية إنسانية وبدون ألم',
      titleFr: 'Soins Humains & Sans Douleur',
      titleEn: 'Gentle, Pain-Free & Patient-Centered',
      descAr: 'نعلم أن زيارة طبيب الأسنان قد تسبب القلق لبعض المرضى، لذلك نخصص وقتاً كافياً لكل مريض مع بروتوكولات تخدير متطورة تضمن الراحة التامة.',
      descFr: 'Nous mettons tout en œuvre pour lever l’anxiété dentaire grâce à des anesthésies locales douces et une écoute bienveillante.',
      descEn: 'We alleviate dental anxiety with patient listening, gentle local anesthesia techniques, and unhurried compassionate attention.'
    },
    {
      icon: Sparkles,
      titleAr: 'تجميل دقيق بمظهر طبيعي',
      titleFr: 'Esthétique Précise & Naturelle',
      titleEn: 'Natural & Flawless Aesthetic Finish',
      descAr: 'نركز في مركز ابتسامة الأفق على منحكم ابتسامة متناسقة مع ملامح الوجه، بدون تصنع وبألوان تضاهي بياض ولمعان الأسنان الطبيعية.',
      descFr: 'Des facettes et éclaircissements conçus sur-mesure pour sublimer votre visage tout en conservant une allure saine et naturelle.',
      descEn: 'Custom-designed veneers and whitening crafted to enhance facial balance with bright yet completely natural translucency.'
    },
    {
      icon: ShieldCheck,
      titleAr: 'أعلى معايير التعقيم والسلامة',
      titleFr: 'Stérilisation Médicale Rigoureuse',
      titleEn: 'Strict Hospital-Grade Sterilization',
      descAr: 'نتبع بروتوكولات تعقيم دولية صارمة لجميع الأدوات والأجهزة مع استخدام مستلزمات أحادية الاستعمال لضمان سلامتكم الكاملة.',
      descFr: 'Application stricte des normes d’hygiène et d’asepsie hospitalières avec traçabilité et matériel à usage unique.',
      descEn: 'Rigorous medical asepsis protocols with automated autoclaves and single-use protective consumables for absolute safety.'
    },
    {
      icon: Award,
      titleAr: 'تكنولوجيا طبية رقمية حديثة',
      titleFr: 'Haute Technologie Numérique',
      titleEn: 'High-Tech Digital Dental Equipment',
      descAr: 'أحدث كراسي طب الأسنان المريحة، تصوير إشعاعي رقمي دقيق، وتجهيزات حديثة معتمدة عالمياً.',
      descFr: 'Équipements de pointe, imagerie radio numérique haute définition et matériel dentaire de dernière génération.',
      descEn: 'State-of-the-art ergonomic dental chairs, digital diagnostic radiology, and clinically certified modern dental equipment.'
    }
  ];

  const getDoctorName = () => {
    if (isAr) return CLINIC_INFO.doctorNameAr;
    if (isEn) return CLINIC_INFO.doctorNameEn;
    return CLINIC_INFO.doctorNameFr;
  };

  return (
    <section id="about" className="py-16 lg:py-20 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 bg-teal-50 px-3 py-1 rounded-full mb-3 border border-teal-200/50">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>{isAr ? 'تعرف على طبيبكم' : isEn ? 'About the Practitioner' : 'À propos du praticien'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            {isAr
              ? 'الدكتور يوسف أيت أوزدي وعيادة ابتسامة الأفق'
              : isEn
              ? 'Dr. Youssef Ait Ouzdi & Horizon Smile Center'
              : 'Dr. Youssef Ait Ouzdi & Centre Horizon Smile'}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {isAr
              ? 'خبرة طبية متميزة في علاج وتجميل الأسنان تجمع بين الدقة العلمية والشغف بابتسامة مشرقة وصحية.'
              : isEn
              ? 'Distinguished medical expertise in restorative and aesthetic dentistry, combining clinical precision with passion for healthy radiant smiles.'
              : 'Une pratique dentaire moderne alliant rigueur médicale, technologies avancées et passion du sourire éclatant.'}
          </p>
        </div>

        {/* Doctor & Clinic Grid */}
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          
          {/* Left/Photo Column: surgery action & doctor */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-slate-100">
              <img
                src={CLINIC_INFO.media.surgeryAction}
                alt="Dr. Youssef Ait Ouzdi intervention dentaire Marrakech"
                className="w-full h-80 sm:h-96 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 inset-x-4 text-white">
                <span className="text-xs font-medium text-teal-300 block mb-0.5">
                  {isAr ? 'داخل قاعة العلاج' : isEn ? 'Modern Treatment Operatory' : 'Salle de soins moderne'}
                </span>
                <p className="text-sm font-bold">
                  {isAr ? 'عناية فائقة وتركيز كامل مع كل حالة' : isEn ? 'Meticulous intervention with top-tier equipment' : 'Intervention minutieuse avec équipement de pointe'}
                </p>
              </div>
            </div>

            {/* Quick Clinic Facts */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                <div className="flex items-center gap-2 text-teal-600 mb-1">
                  <MapPin className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {isAr ? 'الموقع' : isEn ? 'Location' : 'Localisation'}
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-800">
                  {isAr ? 'المحاميد - مراكش' : isEn ? 'Mhamid - Marrakech' : 'Mhamid - Marrakech'}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {isAr ? 'حدائق الأبرار، عمارة 1' : 'Jardins Al Abrar, Imm 1'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                <div className="flex items-center gap-2 text-teal-600 mb-1">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {isAr ? 'المواعيد' : isEn ? 'Schedule' : 'Disponibilité'}
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-800">
                  {isAr ? 'طيلة الأسبوع' : isEn ? 'Mon - Sat' : 'Du Lundi au Samedi'}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {isAr ? 'حجز مسبق واستعجالات' : isEn ? 'By appointment' : 'Sur rendez-vous'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Values & Commitments */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                {isAr
                  ? 'رؤيتنا: ابتسامة صحية تدوم وثقة حقيقية تتجدد'
                  : isEn
                  ? 'Our Philosophy: Lasting Oral Health & Renewed Confidence'
                  : 'Notre vision : un sourire éclatant pour une confiance retrouvée'}
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                {isAr
                  ? 'في مركز ابتسامة الأفق (Horizon Smile) بمراكش، نؤمن بأن طب الأسنان ليس فقط علاجاً للآلام، بل هو فن إعادة رسم الثقة بالذات. يحرص الدكتور يوسف أيت أوزدي على دراسة كل حالة على حدة، ومناقشة كافة الخيارات المتاحة بشفافية تامة لتحديد العلاج الأنسب لاحتياجاتكم وميزانيتكم.'
                  : isEn
                  ? 'At Horizon Smile in Marrakech, we believe dentistry goes beyond curing toothache—it is the art of restoring personal confidence. Dr. Youssef Ait Ouzdi personally analyzes each case, discussing all viable options with complete transparency to formulate the best individualized treatment plan.'
                  : 'Au centre dentaire Horizon Smile à Marrakech, chaque patient bénéficie d’une approche sur-mesure. Le Dr. Youssef Ait Ouzdi s’attache à expliquer chaque étape avec pédagogie et transparence afin de proposer la solution la plus adaptée à vos attentes esthétiques et fonctionnelles.'}
              </p>
            </div>

            {/* 4 Commitments Bento List */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {commitments.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div 
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 hover:bg-teal-50/40 border border-slate-200/80 transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center mb-3 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm mb-1.5">
                      {isAr ? item.titleAr : isEn ? item.titleEn : item.titleFr}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {isAr ? item.descAr : isEn ? item.descEn : item.descFr}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Quote banner */}
            <div className="p-4 rounded-xl bg-teal-900 text-white flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-teal-800 flex items-center justify-center text-teal-300 shrink-0 font-serif text-2xl font-bold">
                “
              </div>
              <p className="text-xs sm:text-sm text-teal-100 italic leading-relaxed">
                {isAr
                  ? '«ابتسامتكم هي أول ما يراه العالم فيكم، ونحن هنا في مراكش لنجعلها أجمل ذكرى تدوم معكم كل يوم.»'
                  : isEn
                  ? '“Your smile is your first and most enduring impression. We are committed to making it your most confident asset every day.”'
                  : '« Votre sourire est votre plus belle carte de visite. Nous mettons notre savoir-faire au service de votre éclat au quotidien. »'}
                <span className="block font-semibold not-italic text-white mt-1 text-xs">
                  — {getDoctorName()}
                </span>
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
