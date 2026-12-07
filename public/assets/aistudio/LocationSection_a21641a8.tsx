import React, { useState } from 'react';
import { MapPin, Phone, Clock, Navigation, Check, Copy, Car, Building2, ShieldAlert, ExternalLink } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { Language } from '../types/clinic';

interface LocationSectionProps {
  lang: Language;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const isEn = lang === 'en';
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    const textToCopy = isAr
      ? CLINIC_INFO.addressAr
      : isEn
      ? CLINIC_INFO.addressEn
      : CLINIC_INFO.addressFr;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const exactGoogleMapsUrl = CLINIC_INFO.googleMapsUrl;

  const embedMapUrl = `https://maps.google.com/maps?q=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}&hl=${lang}&z=17&output=embed`;

  const getAddress = () => {
    if (isAr) return CLINIC_INFO.addressAr;
    if (isEn) return CLINIC_INFO.addressEn;
    return CLINIC_INFO.addressFr;
  };

  return (
    <section id="location" className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 bg-teal-50 px-3 py-1 rounded-full mb-3 border border-teal-200/50">
            <MapPin className="w-3.5 h-3.5 text-teal-600" />
            <span>{isAr ? 'العنوان وساعات العمل' : isEn ? 'Location & Operating Hours' : 'Accès & Coordonnées'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            {isAr
              ? 'موقع العيادة في قلب المحاميد بمراكش'
              : isEn
              ? 'Our Clinic in the Heart of Mhamid, Marrakech'
              : 'Notre Cabinet à Mhamid, Marrakech'}
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            {isAr
              ? 'موقع دقيق يسهل الوصول إليه، عمارة حديثة مجهزة بمصعد، ومواقف سيارات متوفرة لراحتكم.'
              : isEn
              ? 'Conveniently accessible, modern building equipped with an elevator, and easy parking.'
              : 'Accès fluide, immeuble récent avec ascenseur et stationnement aisé.'}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Info Cards & Hours */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Address Card */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-xs space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5 text-teal-700">
                  <div className="w-9 h-9 rounded-lg bg-teal-100 flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">
                      {isAr ? 'العنوان الدقيق' : isEn ? 'Exact Address' : 'Adresse Complète'}
                    </h3>
                    <span className="text-xs text-slate-500">
                      {isAr ? 'مراكش - المحاميد' : 'Marrakech - Mhamid'}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCopyAddress}
                  className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 text-xs font-medium flex items-center gap-1 transition-colors cursor-pointer"
                  title={isAr ? 'نسخ العنوان' : isEn ? 'Copy address' : 'Copier l’adresse'}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">{isAr ? 'تم النسخ' : isEn ? 'Copied' : 'Copié'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isAr ? 'نسخ' : isEn ? 'Copy' : 'Copier'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Exact user text */}
              <div className="p-3.5 bg-white rounded-xl border border-slate-200 text-slate-800 text-sm font-semibold leading-relaxed">
                {getAddress()}
              </div>

              {/* Floor & building specs */}
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>
                    {isAr
                      ? 'عمارة 1 · الطابق 3 (مصعد)'
                      : isEn
                      ? 'Bldg 1 · 3rd Fl. (Elevator)'
                      : 'Imm 1 · 3ème ét. (Ascenseur)'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Car className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>{isAr ? 'موقف سيارات متاح' : isEn ? 'Free Street Parking' : 'Stationnement disponible'}</span>
                </div>
              </div>

              {/* Navigation Direct Button */}
              <a
                href={exactGoogleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? 'فتح الموقع مباشرة في Google Maps'
                    : isEn
                    ? 'Open Exact Location on Google Maps'
                    : 'Ouvrir sur Google Maps'}
                </span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>
            </div>

            {/* Hours & Phone Card */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 text-teal-700">
                <div className="w-9 h-9 rounded-lg bg-teal-100 flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">
                    {isAr ? 'أوقات العمل واستقبال المرضى' : isEn ? 'Consultation & Clinic Hours' : 'Horaires d’Ouverture'}
                  </h3>
                  <span className="text-xs text-slate-500">
                    {isAr ? 'طاقم العيادة في خدمتكم' : isEn ? 'At your service by appointment' : 'À votre écoute sur RDV'}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                {/* Mon - Fri */}
                <div className="p-2.5 rounded-lg bg-white border border-slate-200/80 space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-800">
                      {isAr ? 'الإثنين - الجمعة' : isEn ? 'Monday – Friday' : 'Lundi – Vendredi'}
                    </span>
                    <span className="text-[10px] font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                      {isAr ? 'فترتان يومياً' : isEn ? '2 Sessions' : '2 Séances'}
                    </span>
                  </div>
                  <div className="text-slate-600 flex flex-col gap-0.5 pt-0.5" dir="ltr">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-500">{isAr ? 'الصباح:' : isEn ? 'Morning:' : 'Matin :'}</span>
                      <strong className="text-slate-900">09:30 AM – 01:30 PM</strong>
                    </div>
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-500">{isAr ? 'المساء:' : isEn ? 'Evening:' : 'Après-midi :'}</span>
                      <strong className="text-slate-900">03:00 PM – 07:00 PM</strong>
                    </div>
                  </div>
                </div>

                {/* Saturday */}
                <div className="p-2.5 rounded-lg bg-white border border-slate-200/80 flex justify-between items-center">
                  <span className="font-bold text-slate-800">
                    {isAr ? 'السبت' : isEn ? 'Saturday' : 'Samedi'}
                  </span>
                  <strong className="text-slate-900" dir="ltr">09:30 AM – 01:30 PM</strong>
                </div>

                {/* Sunday */}
                <div className="p-2.5 rounded-lg bg-white border border-slate-200/80 flex justify-between items-center text-slate-500">
                  <span className="font-medium">
                    {isAr ? 'الأحد' : isEn ? 'Sunday' : 'Dimanche'}
                  </span>
                  <span className="text-rose-600 font-bold bg-rose-50 px-2 py-0.5 rounded text-[11px]">
                    {isAr ? 'مغلق' : isEn ? 'Closed' : 'Fermé'}
                  </span>
                </div>
              </div>

              {/* Phone quick call */}
              <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-500 block">
                    {isAr ? 'الهاتف المباشر للعيادة:' : isEn ? 'Direct clinic line:' : 'Téléphone direct :'}
                  </span>
                  <a 
                    href={CLINIC_INFO.phoneTel}
                    className="text-base font-extrabold text-teal-700 hover:text-teal-800 tracking-tight"
                    dir="ltr"
                  >
                    {CLINIC_INFO.phone}
                  </a>
                </div>

                <a
                  href={CLINIC_INFO.phoneTel}
                  className="px-3.5 py-2 rounded-lg bg-teal-100/80 hover:bg-teal-200 text-teal-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{isAr ? 'اتصال' : isEn ? 'Call' : 'Appeler'}</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Google Maps Interactive Embed with Exact Place Coordinates */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-slate-100 flex flex-col">
              
              {/* Map Title Bar */}
              <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-pulse" />
                  <span className="text-xs font-bold">
                    {isAr
                      ? 'موقع العيادة المعتمد على Google Maps'
                      : isEn
                      ? 'Centre Dentaire Horizon Smile · Marrakech'
                      : 'Centre dentaire Horizon Smile · Marrakech'}
                  </span>
                </div>
                <span className="text-[11px] text-slate-400">
                  {isAr ? 'حدائق الأبرار - المحاميد' : 'Jardins Al Abrar - Mhamid'}
                </span>
              </div>

              {/* Real Google Maps iframe embed pointing to exact latitude 31.588672 and longitude -8.0353184 */}
              <div className="relative w-full h-[400px] sm:h-[460px] bg-slate-200">
                <iframe
                  title="Google Maps Location - Horizon Smile Dr Youssef Ait Ouzdi"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src={embedMapUrl}
                />

                {/* Map Floating Location Pin Card */}
                <div className="absolute top-4 right-4 max-w-xs bg-white/95 backdrop-blur-md p-3.5 rounded-xl shadow-lg border border-slate-200 text-slate-900 text-xs space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-teal-700">
                    <MapPin className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>Horizon Smile · Dr. Youssef Ait Ouzdi</span>
                  </div>
                  <p className="text-[11px] text-slate-600">
                    {getAddress()}
                  </p>
                  <a
                    href={exactGoogleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold text-teal-600 hover:text-teal-700 hover:underline pt-0.5"
                  >
                    <span>{isAr ? 'فتح على تطبيق خرائط Google' : isEn ? 'Open in Google Maps App' : 'Ouvrir sur Google Maps'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Landmark notes */}
              <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
                <span>
                  {isAr
                    ? '📍 إحداثيات GPS: 31.588672, -8.0353184 (المحاميد، مراكش).'
                    : isEn
                    ? '📍 GPS: 31.588672, -8.0353184 (Mhamid, Marrakech).'
                    : '📍 Coordonnées GPS : 31.588672, -8.0353184 (Mhamid, Marrakech).'}
                </span>
                <a
                  href={exactGoogleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-teal-700 hover:underline inline-flex items-center gap-1"
                >
                  <span>{isAr ? 'عرض في Google' : isEn ? 'View on Google' : 'Voir sur Google'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
