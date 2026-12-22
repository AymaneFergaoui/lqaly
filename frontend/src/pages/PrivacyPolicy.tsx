import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { useSEO } from '../hooks/useSEO';

const PrivacyPolicy: React.FC = () => {
  useSEO({
    title: 'Politique de Confidentialité',
    description:
      'Consultez la politique de confidentialité de Lqaly pour connaître la gestion de vos données personnelles, des cookies et des services publicitaires tiers.',
    url: 'https://www.lqaly.com/privacy-policy',
  });

  return (
    <div className="bg-[#FAF8F4] min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-6 py-24 w-full">
        <h1 className="font-fraunces text-4xl md:text-5xl font-bold text-[#1C1B1A] mb-8">
          Politique de Confidentialité
        </h1>

        <div className="prose prose-lg text-[#5A5856] font-manrope">
          <p>Dernière mise à jour : 22 décembre 2026</p>

          <h2 className="text-2xl font-bold text-[#1C1B1A] mt-8 mb-4">1. Introduction</h2>
          <p>
            Bienvenue sur Lqaly (<strong>https://www.lqaly.com</strong>). Nous accordons une importance
            primordiale à la protection de votre vie privée et de vos données personnelles. La présente politique
            explique quelles informations nous collectons, comment nous les utilisons et quels sont vos droits
            lorsque vous naviguez sur notre plateforme ou utilisez nos services.
          </p>

          <h2 className="text-2xl font-bold text-[#1C1B1A] mt-8 mb-4">2. Informations que nous recueillons</h2>
          <p>Selon votre utilisation du site, nous pouvons collecter les données suivantes :</p>
          <ul className="list-disc pl-6 mb-4">
            <li>Vos nom, prénom, adresse e-mail et numéro de téléphone lors de la création d'un compte, d'une demande de visite ou d'un message via notre formulaire de contact</li>
            <li>Les informations relatives aux biens que vous publiez sur la plateforme (descriptions, photos, localisation)</li>
            <li>Des données techniques et de navigation (adresse IP anonymisée, type de navigateur, pages consultées, cookies) à des fins de sécurité, de mesure d'audience et de personnalisation</li>
          </ul>

          <h2 className="text-2xl font-bold text-[#1C1B1A] mt-8 mb-4">3. Utilisation de vos informations</h2>
          <p>Nous utilisons les informations recueillies pour :</p>
          <ul className="list-disc pl-6 mb-4">
            <li>Fournir, exploiter et améliorer nos services immobiliers et éditoriaux</li>
            <li>Répondre à vos demandes de contact et organiser les prises de rendez-vous</li>
            <li>Prévenir la fraude, le spam et assurer la sécurité technique de la plateforme</li>
            <li>Analyser l'audience du site et mesurer la performance de nos contenus</li>
          </ul>

          <h2 className="text-2xl font-bold text-[#1C1B1A] mt-8 mb-4">4. Publicité et services tiers (Google AdSense)</h2>
          <p>
            Lqaly utilise des fournisseurs tiers, notamment <strong>Google (Google AdSense)</strong>, pour diffuser
            des annonces publicitaires sur le site. Google et ses partenaires utilisent des cookies (y compris le
            cookie publicitaire de Google) pour diffuser des annonces pertinentes en fonction de vos visites
            précédentes sur Lqaly ou sur d'autres sites web.
          </p>
          <p>
            Vous pouvez désactiver la publicité personnalisée à tout moment en vous rendant dans les{' '}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FC0903] underline"
            >
              Paramètres des annonces Google
            </a>
            , ou gérer les préférences des fournisseurs tiers sur{' '}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FC0903] underline"
            >
              www.aboutads.info
            </a>
            . Pour en savoir plus sur la manière dont Google traite les données issues des sites partenaires,
            consultez les{' '}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FC0903] underline"
            >
              règles de confidentialité de Google
            </a>
            .
          </p>

          <h2 className="text-2xl font-bold text-[#1C1B1A] mt-8 mb-4">5. Partage et conservation des données</h2>
          <p>
            Nous ne vendons jamais vos données personnelles. Elles ne sont partagées qu'avec nos prestataires
            techniques essentiels (hébergement, analytique, messagerie) dans le strict cadre du fonctionnement du
            service, ou lorsque la loi l'exige. Vos données sont conservées uniquement pendant la durée nécessaire
            aux finalités décrites ci-dessus.
          </p>

          <h2 className="text-2xl font-bold text-[#1C1B1A] mt-8 mb-4">6. Vos droits</h2>
          <p>
            Conformément à la loi marocaine n° 09-08 relative à la protection des personnes physiques à l'égard du
            traitement des données à caractère personnel (ainsi qu'au RGPD pour les résidents européens), vous
            disposez d'un droit d'accès, de rectification, d'opposition et de suppression de vos données.
          </p>

          <h2 className="text-2xl font-bold text-[#1C1B1A] mt-8 mb-4">7. Contact</h2>
          <p>
            Pour toute question ou demande relative à vos données personnelles, contactez-nous à :{' '}
            <strong>contact@lqaly.com</strong> ou par téléphone au <strong>+212 699-945264</strong> (Lqaly,
            Casablanca 20000, Maroc).
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
