import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { useSEO } from '../hooks/useSEO';
import { Link } from 'react-router-dom';
import { Briefcase, Building2, Code2, Mail, MapPin } from 'lucide-react';

const FOCUS_AREAS = [
  {
    icon: Building2,
    title: 'Conseil & Partenariats Immobiliers',
    description:
      'Accompagnement des agences, promoteurs et propriétaires à Casablanca, Rabat, Marrakech, Agadir et Tanger pour valoriser leurs biens et structurer des annonces fiables.',
  },
  {
    icon: Code2,
    title: 'Produit, Donnée & Ingénierie Web',
    description:
      'Développement d’outils de recherche, d’estimation et d’analyse locale afin de rendre le marché immobilier marocain plus transparent pour les acheteurs et locataires.',
  },
  {
    icon: Briefcase,
    title: 'Rédaction & Analyse de Marché',
    description:
      'Production de guides de quartiers vérifiés, d’études sur les prix au m² et de dossiers pratiques (financement, fiscalité, bail et acquisition au Maroc).',
  },
];

const CareersPage: React.FC = () => {
  useSEO({
    title: 'Carrières — Rejoindre Lqaly',
    description:
      'Découvrez notre culture, nos métiers et comment rejoindre ou collaborer avec l’équipe Lqaly au Maroc.',
    url: 'https://www.lqaly.com/careers',
  });

  return (
    <div className="bg-[#FAF8F4] min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto px-6 py-20 w-full">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-space-mono text-xs text-[#FC0903] uppercase tracking-[2.4px] mb-4">
            Carrières & Collaborations
          </p>
          <h1 className="font-fraunces text-4xl md:text-5xl font-bold text-[#1C1B1A] mb-6">
            Construire l’immobilier marocain de demain
          </h1>
          <p className="text-[#5A5856] font-manrope text-lg leading-relaxed">
            Basée à Casablanca, Lqaly réunit des profils passionnés par l’immobilier, le numérique et l’expérience client.
            Nous privilégions la clarté des données, la qualité éditoriale et l’accompagnement concret sur le terrain.
          </p>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {FOCUS_AREAS.map((area) => (
            <div
              key={area.title}
              className="bg-white border border-[#E6D5C3] rounded-2xl p-6 flex flex-col"
            >
              <div className="w-12 h-12 rounded-xl bg-[#FC0903]/10 flex items-center justify-center mb-4">
                <area.icon className="w-6 h-6 text-[#FC0903]" />
              </div>
              <h2 className="font-syne font-bold text-lg text-[#1C1B1A] mb-3">{area.title}</h2>
              <p className="font-manrope text-sm text-[#5A5856] leading-relaxed">{area.description}</p>
            </div>
          ))}
        </section>

        <section className="bg-white border border-[#E6D5C3] rounded-2xl p-8 md:p-10">
          <h2 className="font-fraunces text-2xl md:text-3xl font-bold text-[#1C1B1A] mb-4">
            Candidatures spontanées & partenariats
          </h2>
          <p className="font-manrope text-[#5A5856] leading-relaxed mb-6">
            Que vous soyez agent immobilier indépendant, rédacteur spécialisé sur le marché marocain, développeur
            full-stack ou photographe d’architecture, nous étudions avec attention toute candidature spontanée ou
            proposition de collaboration.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm font-manrope text-[#374151] mb-8">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#FC0903]" /> Casablanca & Télétravail (Maroc)
            </span>
            <span className="inline-flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#FC0903]" /> contact@lqaly.com
            </span>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="mailto:contact@lqaly.com?subject=Candidature%20Lqaly"
              className="bg-[#FC0903] text-white px-6 py-3 rounded-lg font-manrope font-bold hover:bg-[#C05621] transition-all"
            >
              Envoyer votre candidature
            </a>
            <Link
              to="/contact"
              className="border border-[#1C1B1A] text-[#1C1B1A] px-6 py-3 rounded-lg font-manrope font-bold hover:border-[#FC0903] hover:text-[#FC0903] transition-all"
            >
              Nous contacter
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CareersPage;
