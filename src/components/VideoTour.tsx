import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { Language } from '../types/clinic';

interface VideoTourProps {
  lang: Language;
}

export const VideoTour: React.FC<VideoTourProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const isEn = lang === 'en';
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleFullscreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  return (
    <section id="video-tour" className="py-16 lg:py-20 bg-[#00474F] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-xs font-bold text-cyan-300 tracking-wide mb-2">
            {isAr ? 'فيديو حقيقي من العيادة' : isEn ? 'Real Clinic Video Tour' : 'Vidéo Réelle du Cabinet'}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight text-balance">
            {isAr
              ? 'شاهد جلسة تبييض الأسنان داخل مركزنا'
              : isEn
              ? 'Experience a Live Teeth Whitening Session at Our Clinic'
              : 'Découvrez une Séance d’Éclaircissement en Direct'}
          </h2>
          <p className="mt-3 text-teal-100/90 text-sm sm:text-base max-w-2xl mx-auto">
            {isAr
              ? 'لقطات حقيقية توضح راحة المريض أثناء جلسة تبييض الأسنان في بيئة هادئة ومجهزة بأحدث التجهيزات بمراكش.'
              : isEn
              ? 'Authentic inside look at Horizon Smile Marrakech: relaxed patient comfort, clinical protective eyewear, and professional whitening.'
              : 'Immersion au sein de notre cabinet à Marrakech : confort absolu, lunettes de protection médicale et soins pour des dents éclatantes.'}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden bg-[#002B30] shadow-2xl border border-teal-800/50 group">
            <video
              ref={videoRef}
              src={CLINIC_INFO.media.clinicVideo}
              className="w-full h-[380px] sm:h-[490px] object-cover bg-black cursor-pointer"
              preload="metadata"
              playsInline
              loop
              muted={isMuted}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onClick={togglePlay}
            />

            {!isPlaying && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isAr ? 'تشغيل الفيديو' : isEn ? 'Play video' : 'Lire la vidéo'}
                className="absolute inset-0 bg-[#002B30]/40 flex items-center justify-center cursor-pointer transition-opacity"
              >
                <span className="w-20 h-20 rounded-full bg-teal-600 text-white flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform duration-200 border-2 border-white/80">
                  <Play className="w-9 h-9 fill-white translate-x-0.5" />
                </span>
              </button>
            )}

            <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="p-2.5 rounded-lg bg-white/20 hover:bg-white/30 text-white backdrop-blur-md transition-colors cursor-pointer"
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white" />}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="p-2.5 rounded-lg bg-white/20 hover:bg-white/30 text-white backdrop-blur-md transition-colors cursor-pointer"
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
                <span className="text-xs text-teal-100 font-medium hidden sm:inline">
                  {isAr ? 'جلسة تبييض مباشرة' : isEn ? 'Live Whitening Session' : 'Blanchiment en direct'}
                </span>
              </div>

              <button
                type="button"
                onClick={handleFullscreen}
                className="p-2.5 rounded-lg bg-white/20 hover:bg-white/30 text-white backdrop-blur-md transition-colors cursor-pointer"
                aria-label="Fullscreen"
              >
                <Maximize className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <div className="p-4 rounded-xl bg-[#005761]/80 border border-teal-600/40 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-white">
                  {isAr ? 'تبييض احترافي فعال' : isEn ? 'Effective Medical Whitening' : 'Éclaircissement Efficace'}
                </h3>
                <p className="text-xs text-teal-100/85 mt-1 leading-relaxed">
                  {isAr
                    ? 'تفتيح ناصع بفضل جل التبييض الطبي المركز وحماية المينا'
                    : isEn
                    ? 'Professional clinical formula that safely brightens your teeth'
                    : 'Formule médicale professionnelle pour un éclat maximal.'}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#005761]/80 border border-teal-600/40 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-white">
                  {isAr ? 'حماية فائقة للثة والمينا' : isEn ? 'Enamel & Gum Protection' : 'Protection de l’Émail'}
                </h3>
                <p className="text-xs text-teal-100/85 mt-1 leading-relaxed">
                  {isAr
                    ? 'عزل كامل للثة والشفاه ونظارات طبية لحماية العينين'
                    : isEn
                    ? 'Medical-grade gingival barrier and protective filtered eyewear'
                    : 'Barrière gingivale et lunettes filtrantes spécifiques.'}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#005761]/80 border border-teal-600/40 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-white">
                  {isAr ? 'بيئة مريحة وإطلالة مراكشية' : isEn ? 'Serene Clinic Atmosphere' : 'Cadre Paisible'}
                </h3>
                <p className="text-xs text-teal-100/85 mt-1 leading-relaxed">
                  {isAr
                    ? 'غرفة علاجية فسيحة وإضاءة طبيعية في حدائق الأبرار بالمحاميد'
                    : isEn
                    ? 'Luminous operatory with open Marrakech view at Jardins Al Abrar'
                    : 'Cabinet lumineux, vue dégagée et ambiance détendue.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
