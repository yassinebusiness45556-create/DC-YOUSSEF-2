import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Sparkles, CheckCircle2, ShieldCheck, Eye } from 'lucide-react';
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
    <section id="video-tour" className="py-16 lg:py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300 bg-teal-950/80 border border-teal-800/80 px-3 py-1 rounded-full mb-3">
            <Eye className="w-3.5 h-3.5 text-teal-400" />
            <span>{isAr ? 'فيديو حقيقي من العيادة' : isEn ? 'Real Clinic Video Tour' : 'Vidéo Réelle du Cabinet'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            {isAr
              ? 'شاهد جلسة تبييض الأسنان داخل مركزنا'
              : isEn
              ? 'Experience a Live Teeth Whitening Session at Our Clinic'
              : 'Découvrez une Séance d’Éclaircissement en Direct'}
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            {isAr
              ? 'لقطات حقيقية توضح راحة المريض أثناء جلسة تبييض الأسنان في بيئة هادئة ومجهزة بأحدث التجهيزات بمراكش.'
              : isEn
              ? 'Authentic inside look at Horizon Smile Marrakech: relaxed patient comfort, clinical protective eyewear, and high-efficiency professional whitening.'
              : 'Immersion au sein de notre cabinet à Marrakech : confort absolu, lunettes de protection médicale et soins pour des dents éclatantes.'}
          </p>
        </div>

        {/* Video Player Card */}
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden bg-slate-950 shadow-2xl border border-slate-800 group">
            
            {/* The actual MP4 Video */}
            <video
              ref={videoRef}
              src={CLINIC_INFO.media.clinicVideo}
              className="w-full h-[400px] sm:h-[500px] object-cover bg-black cursor-pointer"
              playsInline
              loop
              muted={isMuted}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onClick={togglePlay}
            />

            {/* Big Center Play Button Overlay (when paused) */}
            {!isPlaying && (
              <div 
                onClick={togglePlay}
                className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center cursor-pointer transition-opacity"
              >
                <div className="w-20 h-20 rounded-full bg-teal-600/90 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300 border-2 border-white/80">
                  <Play className="w-9 h-9 fill-white translate-x-0.5" />
                </div>
              </div>
            )}

            {/* Bottom Controls Bar */}
            <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={togglePlay}
                  className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white backdrop-blur-md transition-colors"
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white" />}
                </button>
                <button
                  onClick={toggleMute}
                  className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white backdrop-blur-md transition-colors"
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
                <span className="text-xs text-slate-300 font-medium hidden sm:inline">
                  {isAr ? 'جلسة تبييض مباشرة' : isEn ? 'Live Whitening Session' : 'Blanchiment en direct'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleFullscreen}
                  className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white backdrop-blur-md transition-colors"
                  aria-label="Fullscreen"
                >
                  <Maximize className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* Video Highlights Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-white">
                  {isAr ? 'تبييض احترافي فعال' : isEn ? 'Effective Medical Whitening' : 'Éclaircissement Efficace'}
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  {isAr ? 'تفتيح ناصع بفضل جل التبييض الطبي المركز وحماية الميناء' : isEn ? 'Professional clinical formula that safely brightens your teeth' : 'Formule médicale professionnelle pour un éclat maximal.'}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-white">
                  {isAr ? 'حماية فائقة للثة والميناء' : isEn ? '100% Enamel & Gum Safe' : 'Protection Totale de l’Émail'}
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  {isAr ? 'عزل كامل للثة والشفاه ونظارات طبية لحماية العينين' : isEn ? 'Medical-grade gingival barrier and protective filtered eyewear' : 'Barrière gingivale et lunettes filtrantes spécifiques.'}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-white">
                  {isAr ? 'بيئة مريحة وإطلالة مراكشية' : isEn ? 'Serene Clinic Atmosphere' : 'Cadre Paisible & Confortable'}
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  {isAr ? 'غرفة علاجية فسيحة وإضاءة طبيعية في حدائق الأبرار بالمحاميد' : isEn ? 'Luminous operatory with open Marrakech view at Jardins Al Abrar' : 'Cabinet lumineux, vue dégagée et ambiance détendue.'}
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
