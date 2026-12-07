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

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [preSelectedServiceId, setPreSelectedServiceId] = useState<string>('whitening');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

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
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased font-sans selection:bg-teal-500 selection:text-white">
      {/* Top Navbar with 3-Language switcher (Arabic, French, English) */}
      <Navbar
        lang={lang}
        onChangeLang={(newLang) => setLang(newLang)}
        onBookClick={() => scrollToBooking()}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          lang={lang}
          onBookClick={() => scrollToBooking()}
        />

        {/* 2. Doctor & Practice Profile */}
        <DoctorProfile lang={lang} />

        {/* 3. Live Clinic Video Tour */}
        <VideoTour lang={lang} />

        {/* 4. Real Results Before & After Smile Showcase */}
        <BeforeAfterGallery
          lang={lang}
          onSelectCaseForBooking={(serviceId) => scrollToBooking(serviceId)}
        />

        {/* 5. Clinical Treatments & Capabilities */}
        <ServicesSection
          lang={lang}
          onSelectService={(serviceId) => scrollToBooking(serviceId)}
        />

        {/* 6. Online Booking & WhatsApp Direct Appointment */}
        <BookingSection
          lang={lang}
          preSelectedServiceId={preSelectedServiceId}
        />

        {/* 7. Exact Google Maps Location & Access */}
        <LocationSection lang={lang} />

        {/* 8. Verified Patient Reviews & Google Trust */}
        <TestimonialsSection lang={lang} />

        {/* 9. Interactive Medical FAQ */}
        <FaqSection lang={lang} />
      </main>

      {/* Footer */}
      <Footer lang={lang} />

      {/* Floating Fast WhatsApp & Phone Access */}
      <FloatingActions
        lang={lang}
        onBookClick={() => scrollToBooking()}
      />
    </div>
  );
}
