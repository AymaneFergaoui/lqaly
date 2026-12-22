import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Landmark, Receipt, ArrowRight, Calendar, Clock } from 'lucide-react';
import { getAllPosts } from '../../services/blogService';

const TOOLS = [
  {
    icon: Receipt,
    title: 'Simulateur Frais de Notaire',
    description:
      'Calculez vos droits d’enregistrement (4 % / 5 %), frais ANCFCC, honoraires notariaux, hypothèque et plafond Daam Sakane.',
    to: '/outils#notaire',
    cta: 'Calculer les frais',
  },
  {
    icon: Landmark,
    title: 'Simulateur Crédit & Mourabaha',
    description:
      'Estimez vos mensualités en crédit classique ou banque participative (Mourabaha) et vérifiez votre taux d’endettement.',
    to: '/outils#credit',
    cta: 'Simuler un financement',
  },
  {
    icon: Calculator,
    title: 'Calculateur TPI (Plus-value)',
    description:
      'Évaluez votre Taxe sur les Profits Immobiliers (20 % / 30 % vs cotisation minimale 3 %) et vérifiez vos exonérations.',
    to: '/outils#tpi',
    cta: 'Estimer la TPI',
  },
];

const ToolsAndGuidesSection: React.FC = () => {
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <section className="bg-white py-24 border-y border-[#E6D5C3]/60">
      <div className="max-w-[1280px] mx-auto px-8">
        {/* Tools Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="font-space-mono text-sm text-[#FC0903] uppercase tracking-widest mb-3">
              Outils Gratuits — Immobilier Maroc
            </div>
            <h2 className="font-fraunces text-4xl md:text-5xl text-[#111827]">
              Préparez votre budget avec nos simulateurs
            </h2>
          </div>
          <Link
            to="/outils"
            className="inline-flex items-center gap-2 font-manrope font-bold text-[#FC0903] hover:gap-3 transition-all"
          >
            Ouvrir tous les simulateurs <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.to}
                to={tool.to}
                className="group bg-[#FAF8F4] border border-[#E6D5C3] rounded-2xl p-7 hover:bg-white hover:border-[#FC0903]/40 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#FC0903]/10 text-[#FC0903] group-hover:bg-[#FC0903] group-hover:text-white transition-colors flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-syne font-bold text-xl text-[#111827] mb-3 group-hover:text-[#FC0903] transition-colors">
                    {tool.title}
                  </h3>
                  <p className="font-manrope text-sm text-[#4B5563] leading-relaxed mb-6">
                    {tool.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 font-manrope font-bold text-sm text-[#FC0903]">
                  {tool.cta} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Latest Guides Row */}
        {latestPosts.length > 0 && (
          <>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="font-space-mono text-sm text-[#FC0903] uppercase tracking-widest mb-3">
                  Guides & Analyses Locales
                </div>
                <h2 className="font-fraunces text-3xl md:text-4xl text-[#111827]">
                  Nos derniers dossiers immobiliers au Maroc
                </h2>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 font-manrope font-bold text-[#FC0903] hover:gap-3 transition-all"
              >
                Voir tous les guides <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestPosts.map((post) => (
                <Link
                  key={post.meta.slug}
                  to={`/blog/${post.meta.slug}`}
                  className="group bg-[#FAF8F4] border border-[#E6D5C3] rounded-2xl overflow-hidden hover:bg-white hover:border-[#FC0903]/40 hover:shadow-lg transition-all flex flex-col"
                >
                  <div className="aspect-[16/10] bg-[#E6D5C3]/30 overflow-hidden relative">
                    <img
                      src={post.meta.coverImage}
                      alt={post.meta.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-white/95 px-2.5 py-1 rounded-full text-[11px] font-bold text-[#FC0903] font-manrope">
                      {post.meta.category}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 text-xs font-manrope text-[#6B7280] mb-2">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {post.meta.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {post.meta.readTime}
                      </span>
                    </div>
                    <h3 className="font-syne font-bold text-lg text-[#111827] mb-2 group-hover:text-[#FC0903] transition-colors line-clamp-2">
                      {post.meta.title}
                    </h3>
                    <p className="font-manrope text-sm text-[#5A5856] line-clamp-3 mb-4 flex-1">
                      {post.meta.description}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-manrope font-bold text-[#FC0903]">
                      Lire le guide <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default ToolsAndGuidesSection;
