/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Language } from './types/clinic';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DoctorProfile } from './components/DoctorProfile';
import { VideoTour } from './components/VideoTour';
import { BeforeAfterGallery } from './components/BeforeAfterGallery';
import { ServicesSection } from './components/ServicesSection';
import { BookingSection } from './components/BookingSection';
import { LocationSection } from './components/LocationSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { SeoManager } from './components/SeoManager';

const getInitialLang = (): Language => {
  if (typeof window === 'undefined') return 'ar';
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'ar' || param === 'fr' || param === 'en') {
    return param;
  }
  return 'ar';
};

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [preSelectedServiceId, setPreSelectedServiceId] = useState<string>('whitening');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const handleChangeLang = (newLang: Language) => {
    setLang(newLang);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', newLang);
      window.history.replaceState({}, '', url.toString());
    }
  };

  const scrollToBooking = (serviceId?: string) => {
    if (serviceId) {
      setPreSelectedServiceId(serviceId);
    }
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased selection:bg-teal-500 selection:text-white">
      <SeoManager lang={lang} />
      <Navbar
        lang={lang}
        onChangeLang={handleChangeLang}
        onBookClick={() => scrollToBooking()}
      />

      <main className="flex-1">
        <Hero lang={lang} onBookClick={() => scrollToBooking()} />

        <DoctorProfile lang={lang} />

        <VideoTour lang={lang} />

        <BeforeAfterGallery
          lang={lang}
          onSelectCaseForBooking={(serviceId) => scrollToBooking(serviceId)}
        />

        <ServicesSection
          lang={lang}
          onSelectService={(serviceId) => scrollToBooking(serviceId)}
        />

        <BookingSection
          lang={lang}
          preSelectedServiceId={preSelectedServiceId}
        />

        <LocationSection lang={lang} />

        <TestimonialsSection lang={lang} />

        <FaqSection lang={lang} />
      </main>

      <Footer lang={lang} />

      <FloatingActions
        lang={lang}
        onBookClick={() => scrollToBooking()}
      />
    </div>
  );
}
