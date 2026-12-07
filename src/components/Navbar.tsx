import React, { useState } from 'react';
import { Phone, Calendar, Menu, X, Globe, ChevronDown } from 'lucide-react';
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
    { href: '#location', label: isAr ? 'الموقع' : isEn ? 'Location' : 'Accès' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentLangLabel = isAr ? 'العربية' : isEn ? 'English' : 'Français';

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-16 sm:h-18">
          {/* Zone 1: Single element brand wordmark */}
          <a
            href="#"
            className="flex items-center shrink-0 hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            <img
              src={CLINIC_INFO.media.logo}
              alt={
                isAr
                  ? 'مركز ابتسامة الأفق لطب الأسنان مراكش - Horizon Smile'
                  : isEn
                  ? 'Horizon Smile Dental Clinic Marrakech'
                  : 'Horizon Smile Centre Dentaire Marrakech'
              }
              className="h-9 sm:h-11 w-auto object-contain"
              decoding="async"
              referrerPolicy="no-referrer"
            />
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="hover:text-teal-700 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-teal-600"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Switcher + Primary CTA */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 text-slate-700 hover:text-slate-900 px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer text-xs font-semibold whitespace-nowrap shrink-0"
                aria-label="Change language"
              >
                <Globe className="w-3.5 h-3.5 text-teal-600" />
                <span>{currentLangLabel}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {langDropdownOpen && (
                <div
                  className={`absolute top-full mt-1.5 ${
                    isAr ? 'left-0' : 'right-0'
                  } w-32 bg-white border border-slate-200 rounded-xl shadow-lg py-1 z-50 text-xs font-medium`}
                  onMouseLeave={() => setLangDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onChangeLang('ar');
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full px-3 py-2 text-right flex items-center justify-between hover:bg-slate-50 cursor-pointer ${
                      lang === 'ar' ? 'text-teal-700 font-bold bg-teal-50/70' : 'text-slate-700'
                    }`}
                  >
                    <span>العربية</span>
                    {lang === 'ar' && <span className="text-[10px]">✓</span>}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onChangeLang('fr');
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full px-3 py-2 text-left flex items-center justify-between hover:bg-slate-50 cursor-pointer ${
                      lang === 'fr' ? 'text-teal-700 font-bold bg-teal-50/70' : 'text-slate-700'
                    }`}
                  >
                    <span>Français</span>
                    {lang === 'fr' && <span className="text-[10px]">✓</span>}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onChangeLang('en');
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full px-3 py-2 text-left flex items-center justify-between hover:bg-slate-50 cursor-pointer ${
                      lang === 'en' ? 'text-teal-700 font-bold bg-teal-50/70' : 'text-slate-700'
                    }`}
                  >
                    <span>English</span>
                    {lang === 'en' && <span className="text-[10px]">✓</span>}
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onBookClick}
              className="px-4 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 active:bg-teal-800 rounded-lg shadow-xs transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{isAr ? 'حجز موعد فوري' : isEn ? 'Book Appointment' : 'Prendre Rendez-vous'}</span>
            </button>
          </div>

          {/* Mobile hamburger trigger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-teal-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 shadow-xl">
          <nav className="flex flex-col space-y-2.5">
            <div className="flex items-center justify-around py-1.5 bg-slate-100 rounded-lg mb-2">
              <button
                type="button"
                onClick={() => {
                  onChangeLang('ar');
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-bold cursor-pointer ${
                  lang === 'ar' ? 'bg-teal-600 text-white' : 'text-slate-700'
                }`}
              >
                العربية
              </button>
              <button
                type="button"
                onClick={() => {
                  onChangeLang('fr');
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-bold cursor-pointer ${
                  lang === 'fr' ? 'bg-teal-600 text-white' : 'text-slate-700'
                }`}
              >
                Français
              </button>
              <button
                type="button"
                onClick={() => {
                  onChangeLang('en');
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-bold cursor-pointer ${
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
                className="text-base font-medium text-slate-800 hover:text-teal-700 py-2 border-b border-slate-100"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-2 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookClick();
                }}
                className="w-full py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg shadow-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>{isAr ? 'حجز موعد فوري' : isEn ? 'Book Appointment' : 'Prendre Rendez-vous'}</span>
              </button>

              <a
                href={CLINIC_INFO.phoneTel}
                className="w-full py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg text-center flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-teal-600" />
                <span dir="ltr" className="tabular-nums">{CLINIC_INFO.phone}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
