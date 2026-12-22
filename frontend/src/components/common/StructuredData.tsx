import React from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://www.lqaly.com';

interface StructuredDataProps {
  type: 'website' | 'organization' | 'property' | 'localBusiness' | 'breadcrumb' | 'faqPage' | 'howTo' | 'speakable';
  data?: {
    // property listing
    title?: string;
    description?: string;
    location?: string;
    region?: string;
    price?: number;
    sqft?: number;
    beds?: number;
    baths?: number;
    createdAt?: string;
    image?: string;
    // breadcrumb
    breadcrumbs?: Array<{ name: string; url: string }>;
    // faqPage
    faqs?: Array<{ question: string; answer: string }>;
    // howTo
    howToName?: string;
    howToDescription?: string;
    steps?: Array<{ name: string; text: string }>;
    // speakable
    cssSelector?: string[];
  };
}

const AREA_SERVED = ['Casablanca', 'Rabat', 'Marrakech', 'Agadir', 'Tanger', 'Bouskoura', 'Oujda', 'Salé'];

const SOCIAL_PROFILES = [
  'https://www.facebook.com/profile.php?id=61572350921063',
  'https://www.instagram.com/lqalyimmobilier/',
  'https://www.tiktok.com/@lqalyimmobilier',
];

const StructuredData: React.FC<StructuredDataProps> = ({ type, data }) => {
  const location = useLocation();
  const currentUrl = `${SITE_URL}${location.pathname}`;

  const schemas: Record<string, object> = {
    website: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Lqaly',
      url: SITE_URL,
      inLanguage: 'fr-MA',
      description: 'Plateforme immobilière au Maroc pour trouver des appartements, villas, riads et guides pratiques du marché local.',
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_URL}/properties?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },

    organization: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Lqaly',
      url: SITE_URL,
      logo: `${SITE_URL}/Logo_new.png`,
      areaServed: AREA_SERVED,
      sameAs: SOCIAL_PROFILES,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+212-699-945264',
        email: 'contact@lqaly.com',
        contactType: 'customer service',
        availableLanguage: ['French', 'Arabic'],
      },
    },

    localBusiness: {
      '@context': 'https://schema.org',
      '@type': 'RealEstateAgent',
      '@id': `${SITE_URL}/#localbusiness`,
      name: 'Lqaly',
      description: 'Plateforme immobilière basée à Casablanca proposant des annonces de biens à vendre et à louer ainsi que des guides de quartiers au Maroc.',
      url: SITE_URL,
      logo: `${SITE_URL}/Logo_new.png`,
      image: `${SITE_URL}/Logo_new.png`,
      telephone: '+212-699-945264',
      email: 'contact@lqaly.com',
      areaServed: AREA_SERVED.map((city) => ({ '@type': 'City', name: city })),
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'GCW3+R35',
        addressLocality: 'Casablanca',
        postalCode: '20000',
        addressCountry: 'MA',
      },
      sameAs: SOCIAL_PROFILES,
    },

    property: {
      '@context': 'https://schema.org',
      '@type': 'RealEstateListing',
      name: data?.title || 'Annonce Immobilière',
      description: data?.description || 'Détails de la propriété sur Lqaly',
      url: currentUrl,
      datePosted: data?.createdAt || new Date().toISOString(),
      image: data?.image || `${SITE_URL}/Logo_new.png`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: data?.location || 'Casablanca',
        addressRegion: data?.region || 'Maroc',
        addressCountry: 'MA',
      },
      ...(data?.price && {
        offers: {
          '@type': 'Offer',
          price: data.price,
          priceCurrency: 'MAD',
          availability: 'https://schema.org/InStock',
        },
      }),
      ...(data?.sqft && {
        floorSize: { '@type': 'QuantitativeValue', unitCode: 'MTK', value: data.sqft },
      }),
      ...(data?.beds && { numberOfRooms: data.beds }),
      ...(data?.baths && { numberOfBathroomsTotal: data.baths }),
    },

    breadcrumb: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: (data?.breadcrumbs || []).map((crumb, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: crumb.name,
        item: crumb.url.startsWith('http') ? crumb.url : `${SITE_URL}${crumb.url}`,
      })),
    },

    faqPage: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: (data?.faqs || []).map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },

    speakable: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      url: currentUrl,
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: data?.cssSelector || ['h1', '[data-speakable]'],
      },
    },

    howTo: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: data?.howToName || 'Comment acheter une propriété avec Lqaly',
      description: data?.howToDescription || 'Étapes pour trouver et acheter votre bien immobilier au Maroc.',
      step: (data?.steps || []).map((step) => ({
        '@type': 'HowToStep',
        name: step.name,
        text: step.text,
      })),
    },
  };

  const schemaData = schemas[type] || schemas.website;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
};

export default StructuredData;
