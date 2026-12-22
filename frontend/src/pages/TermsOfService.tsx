import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { useSEO } from '../hooks/useSEO';

const TermsOfService: React.FC = () => {
  useSEO({
    title: "Conditions d'Utilisation",
    description:
      "Prenez connaissance des conditions générales d'utilisation de la plateforme immobilière Lqaly au Maroc.",
    url: 'https://www.lqaly.com/terms',
  });

  return (
    <div className="bg-[#FAF8F4] min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-6 py-24 w-full">
        <h1 className="font-fraunces text-4xl md:text-5xl font-bold text-[#1C1B1A] mb-8">
          Conditions d'Utilisation
        </h1>

        <div className="prose prose-lg text-[#5A5856] font-manrope">
          <p>Dernière mise à jour : 22 décembre 2026</p>

          <h2 className="text-2xl font-bold text-[#1C1B1A] mt-8 mb-4">1. Acceptation des conditions</h2>
          <p>
            En accédant et en utilisant la plateforme Lqaly (<strong>https://www.lqaly.com</strong>), vous acceptez
            d'être lié par les présentes Conditions d'Utilisation. Si vous n'acceptez pas ces conditions, veuillez ne
            pas utiliser notre site.
          </p>

          <h2 className="text-2xl font-bold text-[#1C1B1A] mt-8 mb-4">2. Description du service</h2>
          <p>
            Lqaly est une plateforme d'annonces immobilières et d'information sur le marché immobilier marocain
            permettant la mise en relation entre acheteurs, vendeurs, locataires et propriétaires. Sauf mention
            expresse contraire, Lqaly n'intervient pas en tant que partie aux transactions finales.
          </p>

          <h2 className="text-2xl font-bold text-[#1C1B1A] mt-8 mb-4">3. Compte utilisateur</h2>
          <p>
            Pour utiliser certaines fonctionnalités (publication et gestion d'annonces), vous devez créer un compte.
            Vous êtes responsable de la confidentialité de vos identifiants ainsi que de l'ensemble des activités
            effectuées depuis votre compte.
          </p>

          <h2 className="text-2xl font-bold text-[#1C1B1A] mt-8 mb-4">4. Contenu utilisateur</h2>
          <p>
            Vous êtes seul responsable du contenu que vous publiez sur Lqaly (annonces, photos, prix, descriptions).
            Vous garantissez que ce contenu est exact, véridique, libre de droits de tiers et conforme à la
            législation marocaine en vigueur.
          </p>

          <h2 className="text-2xl font-bold text-[#1C1B1A] mt-8 mb-4">5. Comportement interdit</h2>
          <p>Il est interdit d'utiliser Lqaly pour :</p>
          <ul className="list-disc pl-6 mb-4">
            <li>Publier des annonces fausses, trompeuses, dupliquées ou illicites</li>
            <li>Pratiquer du spam, du scraping abusif ou toute sollicitation non autorisée</li>
            <li>Tenter de compromettre la sécurité ou la disponibilité de la plateforme</li>
          </ul>

          <h2 className="text-2xl font-bold text-[#1C1B1A] mt-8 mb-4">6. Limitation de responsabilité</h2>
          <p>
            Bien que nous veillions à la qualité des contenus et des annonces publiés, Lqaly ne peut garantir
            l'exhaustivité ou l'exactitude permanente des informations fournies par des tiers. Les guides publiés sur
            le blog ont une vocation informative et ne remplacent pas le conseil d'un notaire ou d'un professionnel
            juridique.
          </p>

          <h2 className="text-2xl font-bold text-[#1C1B1A] mt-8 mb-4">7. Contact</h2>
          <p>
            Pour toute question concernant ces Conditions d'Utilisation, contactez-nous à :{' '}
            <strong>contact@lqaly.com</strong>.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TermsOfService;
