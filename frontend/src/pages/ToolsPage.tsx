import React, { useState, useMemo, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import StructuredData from '../components/common/StructuredData';
import { useSEO } from '../hooks/useSEO';
import {
  Calculator,
  Landmark,
  Receipt,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Info,
} from 'lucide-react';

type ToolTab = 'notaire' | 'credit' | 'tpi';

const formatMAD = (value: number) =>
  new Intl.NumberFormat('fr-MA', {
    style: 'currency',
    currency: 'MAD',
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(value)));

// Official approximate DGI re-evaluation coefficients by purchase year (indicative)
const getReevalCoeff = (purchaseYear: number): number => {
  const currentYear = 2026;
  const years = Math.max(0, currentYear - purchaseYear);
  if (years === 0) return 1.0;
  // Approximate annual inflation indexation (~1.8% - 2.2% average in Morocco)
  return Number(Math.pow(1.02, years).toFixed(3));
};

const FAQ_ITEMS = [
  {
    question: 'À combien s’élèvent les frais de notaire au Maroc ?',
    answer:
      'Pour un bien résidentiel bâti (appartement ou villa), les frais d’acquisition globaux représentent généralement entre 6,5 % et 7,5 % du prix d’achat : 4 % de droits d’enregistrement, 1,5 % de conservation foncière (+ frais fixes), environ 1 % d’honoraires de notaire soumis à 20 % de TVA, ainsi que les frais d’hypothèque si vous financez par crédit bancaire.',
  },
  {
    question: 'Quel est le taux d’endettement maximum pour un crédit immobilier au Maroc ?',
    answer:
      'Les banques marocaines (classiques et participatives) retiennent en règle générale un plafond d’endettement compris entre 40 % et 45 % du revenu mensuel net, pouvant aller jusqu’à 50 % pour les hauts revenus. Le montant mensuel du crédit ne doit pas dépasser ce seuil.',
  },
  {
    question: 'Quand est-on exonéré de la Taxe sur les Profits Immobiliers (TPI) au Maroc ?',
    answer:
      'Selon l’article 63 du Code Général des Impôts (CGI), vous êtes totalement exonéré de TPI si le bien vendu a constitué votre résidence principale pendant au moins 6 années consécutives précédant la vente (4 ans pour un logement social), si le prix de cession annuel ne dépasse pas 140 000 MAD, ou en cas de cession familiale (ascendants/descendants).',
  },
  {
    question: 'Comment fonctionnent les frais de notaire avec le programme Daam Sakane ?',
    answer:
      'Dans le cadre de l’aide directe au logement Daam Sakane (biens neufs ≤ 700 000 DH TTC), les honoraires du notaire bénéficient d’un plafonnement conventionnel à 2 500 DH TTC (hors droits d’enregistrement, conservation foncière et débours administratifs).',
  },
];

const ToolsPage: React.FC = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<ToolTab>('notaire');

  useSEO({
    title: 'Simulateurs Immobiliers Maroc : Frais de Notaire, Crédit & TPI',
    description:
      'Calculez gratuitement vos frais de notaire au Maroc, vos mensualités de crédit immobilier ou Mourabaha, et votre Taxe sur les Profits Immobiliers (TPI) en dirhams (MAD).',
    url: 'https://www.lqaly.com/outils',
  });

  // Sync tab with URL hash (#notaire, #credit, #tpi)
  useEffect(() => {
    const hash = location.hash.replace('#', '') as ToolTab;
    if (hash === 'notaire' || hash === 'credit' || hash === 'tpi') {
      setActiveTab(hash);
    }
  }, [location.hash]);

  // ── 1. Frais de Notaire State ──────────────────────────────
  const [notairePrice, setNotairePrice] = useState<number>(1000000);
  const [propertyCategory, setPropertyCategory] = useState<'bati' | 'terrain' | 'daam'>('bati');
  const [withLoan, setWithLoan] = useState<boolean>(true);
  const [loanAmountNotaire, setLoanAmountNotaire] = useState<number>(700000);

  const notaireResult = useMemo(() => {
    const price = Math.max(0, notairePrice);
    // Droits d'enregistrement: 4% bâti/daam, 5% terrain nu
    const registrationRate = propertyCategory === 'terrain' ? 0.05 : 0.04;
    const registrationFee = price * registrationRate;

    // Conservation foncière (ANCFCC): 1.5% + 200 MAD fixe
    const conservationFee = price * 0.015 + 200;

    // Honoraires notaire HT + TVA 20%
    let notaryHT = 0;
    let notaryTVA = 0;
    let notaryTTC = 0;
    if (propertyCategory === 'daam' && price <= 700000) {
      notaryTTC = 2500; // Plafond conventionnel Daam Sakane
      notaryHT = notaryTTC / 1.2;
      notaryTVA = notaryTTC - notaryHT;
    } else {
      // Barème indicatif dégressif Maroc
      if (price <= 300000) notaryHT = Math.max(4000, price * 0.015);
      else if (price <= 1000000) notaryHT = price * 0.0125;
      else if (price <= 5000000) notaryHT = price * 0.01;
      else notaryHT = price * 0.0075;
      notaryTVA = notaryHT * 0.2;
      notaryTTC = notaryHT + notaryTVA;
    }

    // Frais d'hypothèque ANCFCC (si crédit): ~1% à 1.5% selon tranche + frais fixes
    const effectiveLoan = withLoan ? Math.min(Math.max(0, loanAmountNotaire), price) : 0;
    let mortgageFee = 0;
    if (effectiveLoan > 0) {
      if (effectiveLoan <= 250000) mortgageFee = effectiveLoan * 0.005 + 500;
      else if (effectiveLoan <= 5000000) mortgageFee = effectiveLoan * 0.01 + 1000;
      else mortgageFee = effectiveLoan * 0.015 + 1500;
    }

    // Timbres, certificats & débours administratifs
    const adminFees = 2000;

    const totalFees = registrationFee + conservationFee + notaryTTC + mortgageFee + adminFees;
    const percentage = price > 0 ? (totalFees / price) * 100 : 0;

    // Aide directe Daam Sakane potentielle
    let daamSubsidy = 0;
    if (propertyCategory === 'daam') {
      if (price > 0 && price <= 300000) daamSubsidy = 100000;
      else if (price > 300000 && price <= 700000) daamSubsidy = 70000;
    }

    return {
      registrationRate,
      registrationFee,
      conservationFee,
      notaryHT,
      notaryTVA,
      notaryTTC,
      mortgageFee,
      adminFees,
      totalFees,
      percentage,
      daamSubsidy,
      totalBudget: Math.max(0, price + totalFees - daamSubsidy),
    };
  }, [notairePrice, propertyCategory, withLoan, loanAmountNotaire]);

  // ── 2. Crédit Immobilier / Mourabaha State ─────────────────
  const [financingMode, setFinancingMode] = useState<'classique' | 'mourabaha'>('classique');
  const [creditPropertyPrice, setCreditPropertyPrice] = useState<number>(1200000);
  const [downPayment, setDownPayment] = useState<number>(240000);
  const [durationYears, setDurationYears] = useState<number>(20);
  const [annualRate, setAnnualRate] = useState<number>(4.75);
  const [monthlyIncome, setMonthlyIncome] = useState<number>(18000);

  const creditResult = useMemo(() => {
    const principal = Math.max(0, creditPropertyPrice - downPayment);
    const months = Math.max(12, durationYears * 12);
    const monthlyRate = annualRate / 100 / 12;

    let monthlyPayment = 0;
    if (principal > 0) {
      if (monthlyRate === 0) {
        monthlyPayment = principal / months;
      } else {
        const factor = Math.pow(1 + monthlyRate, months);
        monthlyPayment = (principal * monthlyRate * factor) / (factor - 1);
      }
    }

    // Assurance décès-invalidité / Takaful indicative (~0.45% / an sur capital initial)
    const monthlyInsurance = (principal * 0.0045) / 12;
    const totalMonthly = monthlyPayment + monthlyInsurance;
    const totalPaid = totalMonthly * months;
    const totalFinancingCost = Math.max(0, totalPaid - principal);
    const debtRatio = monthlyIncome > 0 ? (totalMonthly / monthlyIncome) * 100 : 0;

    return {
      principal,
      monthlyPayment,
      monthlyInsurance,
      totalMonthly,
      totalPaid,
      totalFinancingCost,
      debtRatio,
      principalShare: totalPaid > 0 ? (principal / totalPaid) * 100 : 100,
    };
  }, [creditPropertyPrice, downPayment, durationYears, annualRate, monthlyIncome]);

  // ── 3. TPI (Taxe sur les Profits Immobiliers) State ────────
  const [salePrice, setSalePrice] = useState<number>(1500000);
  const [purchasePrice, setPurchasePrice] = useState<number>(950000);
  const [purchaseYear, setPurchaseYear] = useState<number>(2018);
  const [worksCost, setWorksCost] = useState<number>(80000);
  const [tpiAssetType, setTpiAssetType] = useState<'bati' | 'terrain'>('bati');
  const [isPrimaryResidence6Years, setIsPrimaryResidence6Years] = useState<boolean>(false);

  const tpiResult = useMemo(() => {
    const coeff = getReevalCoeff(purchaseYear);
    // Forfait légal de 15 % des frais d'acquisition
    const acquisitionCosts = purchasePrice * 0.15;
    const adjustedPurchaseCost = (purchasePrice + acquisitionCosts + Math.max(0, worksCost)) * coeff;
    const netProfit = Math.max(0, salePrice - adjustedPurchaseCost);

    const taxRate = tpiAssetType === 'terrain' ? 0.3 : 0.2;
    const taxOnProfit = netProfit * taxRate;
    const minimumContribution = salePrice * 0.03;

    const isExempt = isPrimaryResidence6Years || salePrice <= 140000;
    const finalTax = isExempt ? 0 : Math.max(taxOnProfit, minimumContribution);
    const appliedRule = isExempt
      ? isPrimaryResidence6Years
        ? 'Exonération (Résidence principale ≥ 6 ans — Art. 63 CGI)'
        : 'Exonération (Cession ≤ 140 000 MAD)'
      : taxOnProfit >= minimumContribution
        ? `Barème normal (${taxRate * 100} % de la plus-value nette)`
        : 'Cotisation minimale (3 % du prix de vente)';

    return {
      coeff,
      acquisitionCosts,
      adjustedPurchaseCost,
      netProfit,
      taxRate,
      taxOnProfit,
      minimumContribution,
      isExempt,
      finalTax,
      appliedRule,
      netProceeds: Math.max(0, salePrice - finalTax),
    };
  }, [salePrice, purchasePrice, purchaseYear, worksCost, tpiAssetType, isPrimaryResidence6Years]);

  const tabs: Array<{ id: ToolTab; label: string; shortDesc: string; icon: React.FC<{ className?: string }> }> = [
    {
      id: 'notaire',
      label: 'Frais de Notaire',
      shortDesc: 'Enregistrement, ANCFCC, honoraires & Daam Sakane',
      icon: Receipt,
    },
    {
      id: 'credit',
      label: 'Crédit & Mourabaha',
      shortDesc: 'Mensualités, coût total & taux d’endettement',
      icon: Landmark,
    },
    {
      id: 'tpi',
      label: 'Calcul TPI (Plus-value)',
      shortDesc: 'Impôt 20 % / 30 %, cotisation minimale 3 % & exonérations',
      icon: Calculator,
    },
  ];

  return (
    <div className="bg-[#FAF8F4] min-h-screen flex flex-col">
      <StructuredData
        type="breadcrumb"
        data={{
          breadcrumbs: [
            { name: 'Accueil', url: '/' },
            { name: 'Outils & Simulateurs', url: '/outils' },
          ],
        }}
      />
      <StructuredData type="faqPage" data={{ faqs: FAQ_ITEMS }} />

      <Navbar />

      <main className="flex-1 w-full">
        {/* Hero Header */}
        <section className="bg-white border-b border-[#E6D5C3] py-16">
          <div className="max-w-[1200px] mx-auto px-6 text-center">
            <span className="inline-block font-space-mono text-xs uppercase tracking-[2.4px] text-[#FC0903] mb-4">
              Outils Gratuits — Immobilier Maroc
            </span>
            <h1 className="font-fraunces text-4xl md:text-5xl font-bold text-[#1C1B1A] mb-4">
              Simulateurs Immobiliers au Maroc
            </h1>
            <p className="font-manrope text-[#5A5856] text-lg max-w-3xl mx-auto leading-relaxed">
              Estimez instantanément vos <strong>frais de notaire</strong>, vos mensualités de{' '}
              <strong>crédit immobilier ou Mourabaha</strong> et votre{' '}
              <strong>Taxe sur les Profits Immobiliers (TPI)</strong> selon la réglementation marocaine en vigueur.
            </p>
          </div>
        </section>

        {/* Tab Selector */}
        <section className="max-w-[1200px] mx-auto px-6 pt-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    window.history.replaceState(null, '', `#${tab.id}`);
                  }}
                  className={`text-left p-5 rounded-2xl border transition-all flex items-start gap-4 ${
                    isSelected
                      ? 'bg-white border-[#FC0903] shadow-md ring-1 ring-[#FC0903]/20'
                      : 'bg-white/70 border-[#E6D5C3] hover:bg-white hover:border-[#FC0903]/40'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-[#FC0903] text-white' : 'bg-[#FC0903]/10 text-[#FC0903]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-syne font-bold text-base text-[#1C1B1A] mb-1">{tab.label}</div>
                    <div className="font-manrope text-xs text-[#6B7280] leading-snug">{tab.shortDesc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Calculator Panel */}
        <section className="max-w-[1200px] mx-auto px-6 py-10">
          {/* ── TAB 1: NOTAIRE ── */}
          {activeTab === 'notaire' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 bg-white border border-[#E6D5C3] rounded-2xl p-6 md:p-8 space-y-6">
                <div>
                  <h2 className="font-fraunces text-2xl font-bold text-[#1C1B1A] mb-1">
                    Calculateur de Frais de Notaire (Maroc)
                  </h2>
                  <p className="font-manrope text-sm text-[#6B7280]">
                    Ajustez le prix et le type de bien pour obtenir le détail complet des frais d’acquisition.
                  </p>
                </div>

                <div>
                  <label className="block font-manrope font-semibold text-sm text-[#221410] mb-2">
                    Type d’acquisition
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      { id: 'bati', label: 'Appartement / Villa (4 %)' },
                      { id: 'daam', label: 'Daam Sakane ≤ 700k' },
                      { id: 'terrain', label: 'Terrain nu (5 %)' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setPropertyCategory(opt.id as 'bati' | 'terrain' | 'daam');
                          if (opt.id === 'daam' && notairePrice > 700000) {
                            setNotairePrice(650000);
                            setLoanAmountNotaire(500000);
                          }
                        }}
                        className={`px-3 py-2.5 rounded-xl text-xs font-manrope font-bold border transition-all ${
                          propertyCategory === opt.id
                            ? 'bg-[#FC0903] text-white border-[#FC0903]'
                            : 'bg-[#FAF8F4] text-[#374151] border-[#E6D5C3] hover:border-[#FC0903]/50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label htmlFor="notaire-price" className="font-manrope font-semibold text-sm text-[#221410]">
                      Prix d’achat du bien (MAD)
                    </label>
                    <span className="font-space-mono text-sm font-bold text-[#FC0903]">
                      {formatMAD(notairePrice)}
                    </span>
                  </div>
                  <input
                    id="notaire-price"
                    type="number"
                    min={100000}
                    max={50000000}
                    step={50000}
                    value={notairePrice}
                    onChange={(e) => setNotairePrice(Number(e.target.value) || 0)}
                    className="w-full border border-[#E6D5C3] rounded-xl px-4 py-3 font-space-mono text-base text-[#1C1B1A] focus:outline-none focus:border-[#FC0903]"
                  />
                  <input
                    type="range"
                    min={200000}
                    max={propertyCategory === 'daam' ? 700000 : 10000000}
                    step={25000}
                    value={Math.min(notairePrice, propertyCategory === 'daam' ? 700000 : 10000000)}
                    onChange={(e) => setNotairePrice(Number(e.target.value))}
                    className="w-full mt-3 accent-[#FC0903]"
                  />
                </div>

                <div className="pt-2 border-t border-[#F3F0EC]">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={withLoan}
                      onChange={(e) => setWithLoan(e.target.checked)}
                      className="w-4 h-4 accent-[#FC0903]"
                    />
                    <span className="font-manrope font-semibold text-sm text-[#221410]">
                      Financement par crédit bancaire (frais d’hypothèque ANCFCC)
                    </span>
                  </label>

                  {withLoan && (
                    <div className="mt-4">
                      <div className="flex justify-between items-center mb-1.5">
                        <label htmlFor="notaire-loan" className="font-manrope text-xs text-[#6B7280]">
                          Montant du crédit garanti (MAD)
                        </label>
                        <span className="font-space-mono text-xs font-bold text-[#221410]">
                          {formatMAD(Math.min(loanAmountNotaire, notairePrice))}
                        </span>
                      </div>
                      <input
                        id="notaire-loan"
                        type="number"
                        min={0}
                        max={notairePrice}
                        step={25000}
                        value={loanAmountNotaire}
                        onChange={(e) => setLoanAmountNotaire(Number(e.target.value) || 0)}
                        className="w-full border border-[#E6D5C3] rounded-xl px-4 py-2.5 font-space-mono text-sm text-[#1C1B1A] focus:outline-none focus:border-[#FC0903]"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Notaire Results */}
              <div className="lg:col-span-6 bg-[#111827] text-white rounded-2xl p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="font-space-mono text-xs uppercase tracking-widest text-[#FC0903] mb-2">
                    Estimation des frais d’acquisition
                  </div>
                  <div className="flex items-baseline gap-3 mb-6">
                    <span className="font-fraunces text-4xl md:text-5xl font-bold">
                      {formatMAD(notaireResult.totalFees)}
                    </span>
                    <span className="font-space-mono text-sm text-[#9CA3AF]">
                      (~{notaireResult.percentage.toFixed(2)} % du prix)
                    </span>
                  </div>

                  <div className="space-y-3 border-t border-white/10 pt-5 font-manrope text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#D1D5DB]">
                        Droits d’enregistrement ({notaireResult.registrationRate * 100} %)
                      </span>
                      <span className="font-space-mono font-semibold">
                        {formatMAD(notaireResult.registrationFee)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#D1D5DB]">Conservation Foncière ANCFCC (1,5 % + fixe)</span>
                      <span className="font-space-mono font-semibold">
                        {formatMAD(notaireResult.conservationFee)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#D1D5DB]">
                        Honoraires notaire TTC {propertyCategory === 'daam' ? '(plafond Daam Sakane)' : '(+ TVA 20 %)'}
                      </span>
                      <span className="font-space-mono font-semibold">{formatMAD(notaireResult.notaryTTC)}</span>
                    </div>
                    {withLoan && (
                      <div className="flex justify-between">
                        <span className="text-[#D1D5DB]">Inscription d’hypothèque (crédit)</span>
                        <span className="font-space-mono font-semibold">
                          {formatMAD(notaireResult.mortgageFee)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-[#D1D5DB]">Timbres, certificats & débours</span>
                      <span className="font-space-mono font-semibold">{formatMAD(notaireResult.adminFees)}</span>
                    </div>
                    {notaireResult.daamSubsidy > 0 && (
                      <div className="flex justify-between text-emerald-400 font-semibold pt-2 border-t border-white/10">
                        <span>Aide Directe Daam Sakane déduite</span>
                        <span className="font-space-mono">- {formatMAD(notaireResult.daamSubsidy)}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/15">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-manrope text-sm text-[#9CA3AF]">Budget global net estimé</span>
                    <span className="font-space-mono text-xl font-bold text-white">
                      {formatMAD(notaireResult.totalBudget)}
                    </span>
                  </div>
                  <Link
                    to="/blog/frais-de-notaire-maroc-calcul-bareme-guide"
                    className="inline-flex items-center gap-2 text-xs font-manrope font-bold text-[#FC0903] hover:text-white transition-colors"
                  >
                    Lire notre guide complet sur les frais de notaire au Maroc
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* ── TAB 2: CRÉDIT / MOURABAHA ── */}
          {activeTab === 'credit' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 bg-white border border-[#E6D5C3] rounded-2xl p-6 md:p-8 space-y-5">
                <div>
                  <h2 className="font-fraunces text-2xl font-bold text-[#1C1B1A] mb-1">
                    Simulateur Crédit Immobilier & Mourabaha
                  </h2>
                  <p className="font-manrope text-sm text-[#6B7280]">
                    Comparez vos mensualités, le coût du financement et votre capacité d’endettement au Maroc.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'classique', label: 'Crédit Classique' },
                    { id: 'mourabaha', label: 'Mourabaha (Participative)' },
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        setFinancingMode(mode.id as 'classique' | 'mourabaha');
                        setAnnualRate(mode.id === 'mourabaha' ? 5.1 : 4.75);
                      }}
                      className={`px-4 py-2.5 rounded-xl text-xs font-manrope font-bold border transition-all ${
                        financingMode === mode.id
                          ? 'bg-[#FC0903] text-white border-[#FC0903]'
                          : 'bg-[#FAF8F4] text-[#374151] border-[#E6D5C3]'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="credit-price" className="block font-manrope font-semibold text-xs text-[#221410] mb-1.5">
                      Prix du bien (MAD)
                    </label>
                    <input
                      id="credit-price"
                      type="number"
                      min={150000}
                      step={50000}
                      value={creditPropertyPrice}
                      onChange={(e) => setCreditPropertyPrice(Number(e.target.value) || 0)}
                      className="w-full border border-[#E6D5C3] rounded-xl px-3.5 py-2.5 font-space-mono text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="credit-apport" className="block font-manrope font-semibold text-xs text-[#221410] mb-1.5">
                      Apport personnel (MAD)
                    </label>
                    <input
                      id="credit-apport"
                      type="number"
                      min={0}
                      max={creditPropertyPrice}
                      step={20000}
                      value={downPayment}
                      onChange={(e) => setDownPayment(Number(e.target.value) || 0)}
                      className="w-full border border-[#E6D5C3] rounded-xl px-3.5 py-2.5 font-space-mono text-sm"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-manrope mb-1.5">
                    <span className="font-semibold text-[#221410]">Durée de remboursement</span>
                    <span className="font-space-mono font-bold text-[#FC0903]">{durationYears} ans</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={25}
                    step={1}
                    value={durationYears}
                    onChange={(e) => setDurationYears(Number(e.target.value))}
                    className="w-full accent-[#FC0903]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="credit-rate" className="block font-manrope font-semibold text-xs text-[#221410] mb-1.5">
                      {financingMode === 'mourabaha' ? 'Taux de marge annuel (%)' : 'Taux d’intérêt annuel (%)'}
                    </label>
                    <input
                      id="credit-rate"
                      type="number"
                      min={1}
                      max={12}
                      step={0.05}
                      value={annualRate}
                      onChange={(e) => setAnnualRate(Number(e.target.value) || 0)}
                      className="w-full border border-[#E6D5C3] rounded-xl px-3.5 py-2.5 font-space-mono text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="credit-income" className="block font-manrope font-semibold text-xs text-[#221410] mb-1.5">
                      Revenu mensuel net (MAD)
                    </label>
                    <input
                      id="credit-income"
                      type="number"
                      min={0}
                      step={1000}
                      value={monthlyIncome}
                      onChange={(e) => setMonthlyIncome(Number(e.target.value) || 0)}
                      className="w-full border border-[#E6D5C3] rounded-xl px-3.5 py-2.5 font-space-mono text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Credit Results */}
              <div className="lg:col-span-6 bg-[#111827] text-white rounded-2xl p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="font-space-mono text-xs uppercase tracking-widest text-[#FC0903] mb-2">
                    Mensualité estimée ({financingMode === 'mourabaha' ? 'Mourabaha + Takaful' : 'Crédit + Assurance'})
                  </div>
                  <div className="font-fraunces text-4xl md:text-5xl font-bold mb-6">
                    {formatMAD(creditResult.totalMonthly)}
                    <span className="font-manrope text-base font-normal text-[#9CA3AF]"> / mois</span>
                  </div>

                  {/* Principal vs Interest Bar */}
                  <div className="mb-6">
                    <div className="h-3 w-full rounded-full bg-white/10 overflow-hidden flex">
                      <div
                        style={{ width: `${creditResult.principalShare}%` }}
                        className="bg-emerald-400 h-full"
                      />
                      <div
                        style={{ width: `${100 - creditResult.principalShare}%` }}
                        className="bg-[#FC0903] h-full"
                      />
                    </div>
                    <div className="flex justify-between text-xs font-manrope text-[#9CA3AF] mt-2">
                      <span>Capital ({creditResult.principalShare.toFixed(0)} %)</span>
                      <span>
                        {financingMode === 'mourabaha' ? 'Marge & Takaful' : 'Intérêts & assurance'} (
                        {(100 - creditResult.principalShare).toFixed(0)} %)
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-white/10 pt-5 font-manrope text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#D1D5DB]">Montant financé</span>
                      <span className="font-space-mono font-semibold">{formatMAD(creditResult.principal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#D1D5DB]">Mensualité hors assurance</span>
                      <span className="font-space-mono font-semibold">{formatMAD(creditResult.monthlyPayment)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#D1D5DB]">
                        {financingMode === 'mourabaha' ? 'Takaful estimé (~0,45 %/an)' : 'Assurance estimée (~0,45 %/an)'}
                      </span>
                      <span className="font-space-mono font-semibold">{formatMAD(creditResult.monthlyInsurance)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#D1D5DB]">Coût total du financement</span>
                      <span className="font-space-mono font-semibold">
                        {formatMAD(creditResult.totalFinancingCost)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Debt ratio indicator */}
                {monthlyIncome > 0 && (
                  <div
                    className={`mt-6 p-4 rounded-xl border flex items-start gap-3 ${
                      creditResult.debtRatio <= 40
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                        : creditResult.debtRatio <= 48
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                          : 'bg-red-500/10 border-red-500/30 text-red-200'
                    }`}
                  >
                    {creditResult.debtRatio <= 40 ? (
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                    )}
                    <div className="font-manrope text-xs leading-relaxed">
                      <strong>Taux d’endettement estimé : {creditResult.debtRatio.toFixed(1)} %</strong> —{' '}
                      {creditResult.debtRatio <= 40
                        ? 'Conforme au seuil standard de 40 % retenu par la majorité des banques marocaines.'
                        : creditResult.debtRatio <= 48
                          ? 'Proche de la limite bancaire (40–45 %). Un apport plus élevé ou une durée plus longue peut sécuriser votre dossier.'
                          : 'Au-dessus du plafond usuel au Maroc. Augmentez votre apport personnel ou réduisez le montant emprunté.'}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── TAB 3: TPI ── */}
          {activeTab === 'tpi' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 bg-white border border-[#E6D5C3] rounded-2xl p-6 md:p-8 space-y-5">
                <div>
                  <h2 className="font-fraunces text-2xl font-bold text-[#1C1B1A] mb-1">
                    Simulateur TPI — Taxe sur les Profits Immobiliers
                  </h2>
                  <p className="font-manrope text-sm text-[#6B7280]">
                    Calculez l’IR sur profits fonciers dû par le vendeur lors de la revente d’un bien au Maroc.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'bati', label: 'Bien bâti (20 %)' },
                    { id: 'terrain', label: 'Terrain nu (30 %)' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTpiAssetType(opt.id as 'bati' | 'terrain')}
                      className={`px-4 py-2.5 rounded-xl text-xs font-manrope font-bold border transition-all ${
                        tpiAssetType === opt.id
                          ? 'bg-[#FC0903] text-white border-[#FC0903]'
                          : 'bg-[#FAF8F4] text-[#374151] border-[#E6D5C3]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="tpi-sale" className="block font-manrope font-semibold text-xs text-[#221410] mb-1.5">
                      Prix de vente actuel (MAD)
                    </label>
                    <input
                      id="tpi-sale"
                      type="number"
                      min={50000}
                      step={50000}
                      value={salePrice}
                      onChange={(e) => setSalePrice(Number(e.target.value) || 0)}
                      className="w-full border border-[#E6D5C3] rounded-xl px-3.5 py-2.5 font-space-mono text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="tpi-buy" className="block font-manrope font-semibold text-xs text-[#221410] mb-1.5">
                      Prix d’achat initial (MAD)
                    </label>
                    <input
                      id="tpi-buy"
                      type="number"
                      min={50000}
                      step={50000}
                      value={purchasePrice}
                      onChange={(e) => setPurchasePrice(Number(e.target.value) || 0)}
                      className="w-full border border-[#E6D5C3] rounded-xl px-3.5 py-2.5 font-space-mono text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="tpi-year" className="block font-manrope font-semibold text-xs text-[#221410] mb-1.5">
                      Année d’acquisition
                    </label>
                    <input
                      id="tpi-year"
                      type="number"
                      min={1980}
                      max={2026}
                      value={purchaseYear}
                      onChange={(e) => setPurchaseYear(Math.min(2026, Math.max(1980, Number(e.target.value) || 2020)))}
                      className="w-full border border-[#E6D5C3] rounded-xl px-3.5 py-2.5 font-space-mono text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="tpi-works" className="block font-manrope font-semibold text-xs text-[#221410] mb-1.5">
                      Travaux justifiés (MAD)
                    </label>
                    <input
                      id="tpi-works"
                      type="number"
                      min={0}
                      step={10000}
                      value={worksCost}
                      onChange={(e) => setWorksCost(Number(e.target.value) || 0)}
                      className="w-full border border-[#E6D5C3] rounded-xl px-3.5 py-2.5 font-space-mono text-sm"
                    />
                  </div>
                </div>

                <label className="flex items-center gap-3 cursor-pointer pt-2 border-t border-[#F3F0EC]">
                  <input
                    type="checkbox"
                    checked={isPrimaryResidence6Years}
                    onChange={(e) => setIsPrimaryResidence6Years(e.target.checked)}
                    className="w-4 h-4 accent-[#FC0903]"
                  />
                  <span className="font-manrope font-semibold text-sm text-[#221410]">
                    Habitation principale occupée depuis au moins 6 ans (exonération totale)
                  </span>
                </label>
              </div>

              {/* TPI Results */}
              <div className="lg:col-span-6 bg-[#111827] text-white rounded-2xl p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="font-space-mono text-xs uppercase tracking-widest text-[#FC0903] mb-2">
                    TPI estimée à payer à la DGI
                  </div>
                  <div className="font-fraunces text-4xl md:text-5xl font-bold mb-2">
                    {formatMAD(tpiResult.finalTax)}
                  </div>
                  <p className="font-manrope text-xs text-emerald-300 mb-6">{tpiResult.appliedRule}</p>

                  <div className="space-y-3 border-t border-white/10 pt-5 font-manrope text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#D1D5DB]">Frais d’acquisition forfaitaires (15 %)</span>
                      <span className="font-space-mono font-semibold">{formatMAD(tpiResult.acquisitionCosts)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#D1D5DB]">Coefficient de réévaluation indicatif ({purchaseYear})</span>
                      <span className="font-space-mono font-semibold">× {tpiResult.coeff}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#D1D5DB]">Coût d’acquisition actualisé</span>
                      <span className="font-space-mono font-semibold">
                        {formatMAD(tpiResult.adjustedPurchaseCost)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#D1D5DB]">Plus-value nette imposable</span>
                      <span className="font-space-mono font-semibold">{formatMAD(tpiResult.netProfit)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#D1D5DB]">
                        Impôt théorique ({tpiResult.taxRate * 100} %) vs Cotisation min. (3 %)
                      </span>
                      <span className="font-space-mono font-semibold">
                        {formatMAD(tpiResult.taxOnProfit)} / {formatMAD(tpiResult.minimumContribution)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/15 flex justify-between items-center">
                  <span className="font-manrope text-sm text-[#9CA3AF]">Produit net vendeur estimé</span>
                  <span className="font-space-mono text-xl font-bold text-white">
                    {formatMAD(tpiResult.netProceeds)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Legal Disclaimer */}
          <div className="mt-6 bg-white border border-[#E6D5C3] rounded-xl p-4 flex items-start gap-3 text-xs font-manrope text-[#6B7280]">
            <Info className="w-4 h-4 text-[#FC0903] shrink-0 mt-0.5" />
            <p>
              <strong>Note informative :</strong> Ces simulations sont fournies à titre indicatif sur la base des taux
              usuels du Code Général des Impôts (CGI), de l’ANCFCC et des pratiques bancaires au Maroc. Seul le décompte
              établi par votre notaire, votre banque ou l’administration fiscale fait foi lors de la transaction.
            </p>
          </div>
        </section>

        {/* Related Pillar Guides */}
        <section className="max-w-[1200px] mx-auto px-6 py-12">
          <h2 className="font-fraunces text-3xl font-bold text-[#1C1B1A] mb-6">
            Guides pratiques pour sécuriser votre projet au Maroc
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Daam Sakane : Aide Directe au Logement',
                desc: 'Conditions d’éligibilité, plafonds 300 000 et 700 000 DH TTC et démarches notariales.',
                to: '/blog/daam-sakane-maroc-conditions-montants-guide',
              },
              {
                title: 'Frais de Notaire au Maroc',
                desc: 'Barème détaillé des droits d’enregistrement, conservation foncière et hypothèque.',
                to: '/blog/frais-de-notaire-maroc-calcul-bareme-guide',
              },
              {
                title: 'Loi 67-12 & Contrat de Bail',
                desc: 'Caution, préavis, révision de loyer de 8 % et droits des locataires et bailleurs.',
                to: '/blog/loi-67-12-contrat-bail-location-maroc-guide',
              },
              {
                title: 'Acheter au Maroc (MRE & Étrangers)',
                desc: 'Compte en dirhams convertibles, procuration consulaire, titre foncier et fiscalité.',
                to: '/blog/acheter-immobilier-maroc-mre-etranger-guide',
              },
            ].map((guide) => (
              <Link
                key={guide.to}
                to={guide.to}
                className="bg-white border border-[#E6D5C3] rounded-2xl p-5 hover:border-[#FC0903]/50 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-syne font-bold text-base text-[#1C1B1A] mb-2">{guide.title}</h3>
                  <p className="font-manrope text-xs text-[#5A5856] leading-relaxed mb-4">{guide.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-manrope font-bold text-[#FC0903]">
                  Lire le guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="max-w-[1200px] mx-auto px-6 pb-20">
          <div className="bg-white border border-[#E6D5C3] rounded-2xl p-8 md:p-10">
            <h2 className="font-fraunces text-3xl font-bold text-[#1C1B1A] mb-8">
              Questions fréquentes sur les calculs immobiliers au Maroc
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {FAQ_ITEMS.map((item) => (
                <div key={item.question}>
                  <h3 className="font-syne font-bold text-base text-[#1C1B1A] mb-2">{item.question}</h3>
                  <p className="font-manrope text-sm text-[#5A5856] leading-relaxed">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ToolsPage;
