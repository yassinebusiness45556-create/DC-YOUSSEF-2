import React, { useEffect } from 'react';
import { CLINIC_INFO, FAQ_DATA, SERVICES_DATA } from '../data/clinicData';
import { Language } from '../types/clinic';

interface SeoManagerProps {
  lang: Language;
}

const SEO_COPY: Record<
  Language,
  {
    title: string;
    description: string;
    locale: string;
    inLanguage: string;
    clinicName: string;
    address: string;
  }
> = {
  ar: {
    title: 'مركز ابتسامة الأفق – طبيب أسنان بمراكش | د. يوسف أيت أوزدي',
    description:
      'عيادة ومركز طب وتجميل الأسنان ابتسامة الأفق بالمحاميد مراكش بإشراف د. يوسف أيت أوزدي. تبييض الأسنان، القشور الخزفية وزراعة الأسنان. احجز موعدك الآن.',
    locale: 'ar_MA',
    inLanguage: 'ar',
    clinicName: 'مركز ابتسامة الأفق لطب وتجميل الأسنان - د. يوسف أيت أوزدي',
    address: CLINIC_INFO.addressAr,
  },
  fr: {
    title: 'Dentiste Marrakech – Horizon Smile | Dr. Youssef Ait Ouzdi',
    description:
      'Cabinet et centre dentaire à Marrakech Mhamid (Dr. Youssef Ait Ouzdi). Soins dentaires, blanchiment médical, facettes et implants. Prenez rendez-vous.',
    locale: 'fr_MA',
    inLanguage: 'fr',
    clinicName: 'Centre Dentaire Horizon Smile – Dr. Youssef Ait Ouzdi',
    address: CLINIC_INFO.addressFr,
  },
  en: {
    title: 'Dental Clinic Marrakech – Horizon Smile | Dr. Youssef',
    description:
      'Horizon Smile dental clinic in Mhamid, Marrakech led by Dr. Youssef Ait Ouzdi. Teeth whitening, veneers, implants & gentle care. Book your visit today.',
    locale: 'en_US',
    inLanguage: 'en',
    clinicName: 'Horizon Smile Dental Clinic – Dr. Youssef Ait Ouzdi',
    address: CLINIC_INFO.addressEn,
  },
};

const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const upsertLink = (rel: string, href: string, hreflang?: string) => {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

export const SeoManager: React.FC<SeoManagerProps> = ({ lang }) => {
  useEffect(() => {
    const meta = SEO_COPY[lang];
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    const hasLangQuery = new URLSearchParams(window.location.search).has('lang');
    const canonicalUrl = hasLangQuery ? `${baseUrl}?lang=${lang}` : baseUrl;

    const toAbsoluteUrl = (assetUrl: string) => {
      try {
        return new URL(assetUrl, window.location.href).href;
      } catch {
        return assetUrl;
      }
    };

    const ogImageUrl = toAbsoluteUrl(CLINIC_INFO.media.doctorPortrait);
    const logoUrl = toAbsoluteUrl(CLINIC_INFO.media.logo);
    const videoUrl = toAbsoluteUrl(CLINIC_INFO.media.clinicVideo);

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:locale', meta.locale);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImageUrl);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', ogImageUrl);

    upsertLink('canonical', canonicalUrl);
    upsertLink('alternate', `${baseUrl}?lang=ar`, 'ar');
    upsertLink('alternate', `${baseUrl}?lang=fr`, 'fr');
    upsertLink('alternate', `${baseUrl}?lang=en`, 'en');
    upsertLink('alternate', baseUrl, 'x-default');

    const schemaGraph = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['Dentist', 'MedicalClinic'],
          '@id': `${baseUrl}#clinic`,
          name: meta.clinicName,
          alternateName: [
            'Horizon Smile - Centre Dentaire Dr. Youssef Ait Ouzdi',
            'مركز ابتسامة الأفق لطب وتجميل الأسنان',
          ],
          description: meta.description,
          url: baseUrl,
          logo: logoUrl,
          image: [ogImageUrl, toAbsoluteUrl(CLINIC_INFO.media.surgeryAction)],
          telephone: '+212660132263',
          contactPoint: [
            {
              '@type': 'ContactPoint',
              telephone: '+212660132263',
              contactType: 'appointments',
              availableLanguage: ['Arabic', 'French', 'English'],
            },
            {
              '@type': 'ContactPoint',
              telephone: '+212524208725',
              contactType: 'customer service',
              availableLanguage: ['Arabic', 'French', 'English'],
            },
          ],
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'GH1, N° 19, Immeuble 1, 3ème étage, Jardins Al Abrar, Mhamid',
            addressLocality: 'Marrakech',
            addressRegion: 'Marrakech-Safi',
            addressCountry: 'MA',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: CLINIC_INFO.coordinates.lat,
            longitude: CLINIC_INFO.coordinates.lng,
          },
          hasMap: CLINIC_INFO.googleMapsUrl,
          areaServed: {
            '@type': 'City',
            name: 'Marrakech',
          },
          medicalSpecialty: 'Dentistry',
          availableLanguage: ['Arabic', 'French', 'English'],
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
              opens: '09:30',
              closes: '13:30',
            },
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
              opens: '15:00',
              closes: '19:00',
            },
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Saturday'],
              opens: '09:30',
              closes: '13:30',
            },
          ],
          founder: {
            '@id': `${baseUrl}#doctor`,
          },
          sameAs: [CLINIC_INFO.whatsappUrl, CLINIC_INFO.googleMapsUrl],
          availableService: SERVICES_DATA.map((service) => ({
            '@type': 'MedicalProcedure',
            name:
              lang === 'ar'
                ? service.titleAr
                : lang === 'en'
                ? service.titleEn
                : service.titleFr,
            description:
              lang === 'ar'
                ? service.descriptionAr
                : lang === 'en'
                ? service.descriptionEn
                : service.descriptionFr,
          })),
        },
        {
          '@type': 'Person',
          '@id': `${baseUrl}#doctor`,
          name: 'Dr. Youssef Ait Ouzdi',
          alternateName: 'الدكتور يوسف أيت أوزدي',
          jobTitle:
            lang === 'ar'
              ? CLINIC_INFO.doctorTitleAr
              : lang === 'en'
              ? CLINIC_INFO.doctorTitleEn
              : CLINIC_INFO.doctorTitleFr,
          image: ogImageUrl,
          worksFor: {
            '@id': `${baseUrl}#clinic`,
          },
        },
        {
          '@type': 'WebSite',
          '@id': `${baseUrl}#website`,
          url: baseUrl,
          name: 'Horizon Smile – Centre Dentaire Dr. Youssef Ait Ouzdi',
          inLanguage: ['ar', 'fr', 'en'],
          publisher: {
            '@id': `${baseUrl}#clinic`,
          },
        },
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: meta.title,
          description: meta.description,
          inLanguage: meta.inLanguage,
          isPartOf: {
            '@id': `${baseUrl}#website`,
          },
          about: {
            '@id': `${baseUrl}#clinic`,
          },
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: ogImageUrl,
          },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: meta.clinicName,
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'VideoObject',
          '@id': `${baseUrl}#clinic-video`,
          name:
            lang === 'ar'
              ? 'جولة فيديو وجلسة تبييض الأسنان في مركز ابتسامة الأفق مراكش'
              : lang === 'en'
              ? 'Live Teeth Whitening Session at Horizon Smile Dental Clinic Marrakech'
              : 'Séance d’éclaircissement dentaire au Centre Dentaire Horizon Smile Marrakech',
          description:
            lang === 'ar'
              ? 'لقطات حقيقية من داخل مركز ابتسامة الأفق لطب وتجميل الأسنان بالمحاميد مراكش.'
              : lang === 'en'
              ? 'Inside look at a clinical teeth whitening session at Horizon Smile Marrakech.'
              : 'Immersion au sein du cabinet dentaire Horizon Smile à Marrakech.',
          thumbnailUrl: [toAbsoluteUrl(CLINIC_INFO.media.surgeryAction)],
          contentUrl: videoUrl,
          uploadDate: '2026-12-06',
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: FAQ_DATA.map((faq) => ({
            '@type': 'Question',
            name:
              lang === 'ar' ? faq.questionAr : lang === 'en' ? faq.questionEn : faq.questionFr,
            acceptedAnswer: {
              '@type': 'Answer',
              text:
                lang === 'ar' ? faq.answerAr : lang === 'en' ? faq.answerEn : faq.answerFr,
            },
          })),
        },
      ],
    };

    let script = document.getElementById('clinic-structured-data') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'clinic-structured-data';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schemaGraph);
  }, [lang]);

  return null;
};
