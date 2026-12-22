import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { useSEO } from '../hooks/useSEO';

const CookiePolicy: React.FC = () => {
  useSEO({
    title: 'Politique des Cookies',
    description:
      'En savoir plus sur l’utilisation des cookies essentiels, analytiques et publicitaires (Google AdSense) sur Lqaly et sur la manière de gérer vos préférences.',
    url: 'https://www.lqaly.com/cookie-policy',
  });

  return (
    <div className="bg-[#FAF8F4] min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-6 py-24 w-full">
        <h1 className="font-fraunces text-4xl md:text-5xl font-bold text-[#1C1B1A] mb-8">
          Politique des Cookies
        </h1>

        <div className="prose prose-lg text-[#5A5856] font-manrope">
          <p>Dernière mise à jour : 22 décembre 2026</p>

          <h2 className="text-2xl font-bold text-[#1C1B1A] mt-8 mb-4">1. Qu'est-ce qu'un cookie ?</h2>
          <p>
            Un cookie est un petit fichier texte enregistré sur votre appareil (ordinateur, tablette ou smartphone)
            lors de votre visite sur un site web. Il permet de mémoriser certaines informations techniques ou
            préférences afin d'assurer le bon fonctionnement du site et d'améliorer votre expérience.
          </p>

          <h2 className="text-2xl font-bold text-[#1C1B1A] mt-8 mb-4">2. Types de cookies utilisés sur Lqaly</h2>

          <h3 className="text-xl font-bold text-[#1C1B1A] mt-6 mb-2">Cookies essentiels</h3>
          <p>
            Nécessaires au fonctionnement technique et à la sécurité du site (authentification, maintien de session,
            protection contre les abus). Ils ne peuvent pas être désactivés sans altérer le fonctionnement normal de
            la plateforme.
          </p>

          <h3 className="text-xl font-bold text-[#1C1B1A] mt-6 mb-2">Cookies analytiques et de performance</h3>
          <p>
            Ils nous permettent de mesurer la fréquentation de nos pages, de comprendre les contenus les plus utiles
            et d'optimiser la rapidité ainsi que l'ergonomie du site.
          </p>

          <h3 className="text-xl font-bold text-[#1C1B1A] mt-6 mb-2">Cookies publicitaires (Google AdSense)</h3>
          <p>
            Des prestataires tiers, dont <strong>Google AdSense</strong>, peuvent déposer et lire des cookies sur
            votre navigateur ou utiliser des balises web pour afficher des annonces adaptées à vos centres d'intérêt
            et mesurer leur performance. Vous pouvez désactiver la personnalisation des annonces dans les{' '}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FC0903] underline"
            >
              Paramètres des annonces Google
            </a>
            .
          </p>

          <h2 className="text-2xl font-bold text-[#1C1B1A] mt-8 mb-4">3. Gérer ou supprimer vos cookies</h2>
          <p>
            Vous pouvez configurer votre navigateur (Chrome, Safari, Firefox, Edge) à tout moment pour accepter,
            refuser ou supprimer les cookies. Le refus des cookies publicitaires n'empêche pas l'affichage
            d'annonces non personnalisées, tandis que le blocage des cookies essentiels peut limiter l'accès à
            certaines fonctionnalités (comme votre espace utilisateur).
          </p>

          <h2 className="text-2xl font-bold text-[#1C1B1A] mt-8 mb-4">4. Contact</h2>
          <p>
            Pour toute question concernant notre politique des cookies, écrivez-nous à :{' '}
            <strong>contact@lqaly.com</strong>.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CookiePolicy;
