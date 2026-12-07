import React, { useState } from 'react';
import { Phone, Calendar, Menu, X, Globe, Sparkles, ChevronDown } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { Language } from '../types/clinic';

interface NavbarProps {
  lang: Language;
  onChangeLang: (newLang: Language) => void;
  onBookClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onChangeLang, onBookClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const isAr = lang === 'ar';
  const isEn = lang === 'en';

  const navLinks = [
    { href: '#about', label: isAr ? 'الدكتور' : isEn ? 'The Doctor' : 'Le Docteur' },
    { href: '#services', label: isAr ? 'العلاجات' : isEn ? 'Treatments' : 'Traitements' },
    { href: '#cases', label: isAr ? 'قبل وبعد' : isEn ? 'Before & After' : 'Avant-Après' },
    { href: '#video-tour', label: isAr ? 'جولة بالعيادة' : isEn ? 'Clinic Video' : 'Vidéo Clinique' },
    { href: '#location', label: isAr ? 'الموقع والمواعيد' : isEn ? 'Location & Hours' : 'Accès & Horaires' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getSubheaderTitle = () => {
    if (isAr) return 'مركز طب وتجميل الأسنان - مراكش';
    if (isEn) return 'Dental & Cosmetic Clinic - Marrakech';
    return 'Centre Dentaire & Esthétique - Marrakech';
  };

  const getSubheaderLocation = () => {
    if (isAr) return 'المحاميد، حدائق الأبرار';
    if (isEn) return 'Mhamid, Jardins Al Abrar';
    return 'Mhamid, Jardins Al Abrar';
  };

  const currentLangLabel = isAr ? 'العربية' : isEn ? 'English' : 'Français';

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-colors">
      {/* Top utility contact bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4 sm:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-teal-400 font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{getSubheaderTitle()}</span>
            </span>
            <span className="hidden sm:inline text-slate-500">·</span>
            <span className="hidden sm:inline text-slate-300">
              {getSubheaderLocation()}
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <a 
              href={CLINIC_INFO.phoneTel} 
              className="flex items-center gap-1.5 text-teal-300 hover:text-teal-200 font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span dir="ltr">{CLINIC_INFO.phone}</span>
            </a>

            {/* Language Switcher Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 text-slate-200 hover:text-white px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer text-xs font-semibold"
                aria-label="Change language"
              >
                <Globe className="w-3.5 h-3.5 text-teal-400" />
                <span>{currentLangLabel}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {langDropdownOpen && (
                <div 
                  className="absolute top-full mt-1.5 right-0 w-32 bg-slate-900 border border-slate-700 rounded-lg shadow-xl py-1 z-50 text-xs font-medium"
                  onMouseLeave={() => setLangDropdownOpen(false)}
                >
                  <button
                    onClick={() => {
                      onChangeLang('ar');
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full px-3 py-1.5 text-right flex items-center justify-between hover:bg-slate-800 cursor-pointer ${
                      lang === 'ar' ? 'text-teal-400 font-bold bg-slate-800/60' : 'text-slate-300'
                    }`}
                  >
                    <span>العربية</span>
                    {lang === 'ar' && <span className="text-[10px]">✓</span>}
                  </button>

                  <button
                    onClick={() => {
                      onChangeLang('fr');
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full px-3 py-1.5 text-left flex items-center justify-between hover:bg-slate-800 cursor-pointer ${
                      lang === 'fr' ? 'text-teal-400 font-bold bg-slate-800/60' : 'text-slate-300'
                    }`}
                  >
                    <span>Français</span>
                    {lang === 'fr' && <span className="text-[10px]">✓</span>}
                  </button>

                  <button
                    onClick={() => {
                      onChangeLang('en');
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full px-3 py-1.5 text-left flex items-center justify-between hover:bg-slate-800 cursor-pointer ${
                      lang === 'en' ? 'text-teal-400 font-bold bg-slate-800/60' : 'text-slate-300'
                    }`}
                  >
                    <span>English</span>
                    {lang === 'en' && <span className="text-[10px]">✓</span>}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Top Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-18">
          
          {/* Zone 1: Single element brand wordmark */}
          <a href="#" className="flex items-center gap-3 hover:opacity-95 transition-opacity shrink-0 group">
            <img
              src="/public/assets/aistudio/2bd1f0a9-d215-4e76-a832-612380381029_removalai_preview_024ab1eb.png"
              alt="Horizon Smile Centre Dentaire Marrakech"
              className="h-10 sm:h-12 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </a>

          {/* Zone 2: 4-5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="hover:text-teal-600 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-teal-600"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary CTA action */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors whitespace-nowrap shrink-0 border border-teal-200/60"
            >
              {isAr ? 'واتساب العيادة' : isEn ? 'WhatsApp' : 'WhatsApp Direct'}
            </a>
            <button
              onClick={onBookClick}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 active:bg-teal-800 rounded-lg shadow-sm shadow-teal-600/30 transition-all hover:shadow-md hover:shadow-teal-600/20 whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{isAr ? 'حجز موعد فوري' : isEn ? 'Book Appointment' : 'Prendre Rendez-vous'}</span>
            </button>
          </div>

          {/* Mobile hamburger trigger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-teal-600 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-3">
            {/* Language toggle inside mobile menu */}
            <div className="flex items-center justify-around py-2 bg-slate-100 rounded-lg mb-2">
              <button
                onClick={() => {
                  onChangeLang('ar');
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-1 rounded-md text-xs font-bold ${
                  lang === 'ar' ? 'bg-teal-600 text-white' : 'text-slate-700'
                }`}
              >
                العربية
              </button>
              <button
                onClick={() => {
                  onChangeLang('fr');
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-1 rounded-md text-xs font-bold ${
                  lang === 'fr' ? 'bg-teal-600 text-white' : 'text-slate-700'
                }`}
              >
                Français
              </button>
              <button
                onClick={() => {
                  onChangeLang('en');
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-1 rounded-md text-xs font-bold ${
                  lang === 'en' ? 'bg-teal-600 text-white' : 'text-slate-700'
                }`}
              >
                English
              </button>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-base font-medium text-slate-800 hover:text-teal-600 py-2 border-b border-slate-100"
              >
                {link.label}
              </a>
            ))}
            
            <div className="pt-2 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookClick();
                }}
                className="w-full py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg shadow-sm flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>{isAr ? 'حجز موعد فوري' : isEn ? 'Book Appointment' : 'Prendre Rendez-vous'}</span>
              </button>
              
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 text-sm font-medium text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg text-center border border-teal-200/80"
              >
                {isAr ? 'تواصل عبر واتساب العيادة' : isEn ? 'Contact via WhatsApp' : 'Contacter sur WhatsApp'}
              </a>

              <a
                href={CLINIC_INFO.phoneTel}
                className="w-full py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg text-center flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-teal-600" />
                <span dir="ltr">{CLINIC_INFO.phone}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
