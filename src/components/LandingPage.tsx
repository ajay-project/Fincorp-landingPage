import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, ShieldCheck, Calculator, ArrowRight, CheckCircle2, Phone, Mail, MapPin, 
  ChevronRight, Award, Clock, Coins, FileText, Lock, Users, HelpCircle, X, ExternalLink,
  ChevronDown, Star, MessageSquare, Sparkles, Check, ChevronLeft, Menu
} from 'lucide-react';
import { ApplicationHelpRequest } from '../types';

interface LandingPageProps {
  onApplyForHelp: (request: ApplicationHelpRequest) => void;
}

export default function LandingPage({ onApplyForHelp }: LandingPageProps) {
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);

  // Loan Calculator State
  const [calcAmount, setCalcAmount] = useState<number>(200000);
  const [calcRate, setCalcRate] = useState<number>(10.0);
  const [calcTenure, setCalcTenure] = useState<number>(12);

  // Apply Form State
  const [applicantName, setApplicantName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [collateralType, setCollateralType] = useState('Gold Jewellery');
  const [loanAmount, setLoanAmount] = useState('200000');
  const [message, setMessage] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Customer Testimonials Dataset
  const reviewsData = [
    { name: 'Rahul Sharma', role: 'Electronics Store Owner', text: 'I received ₹2,50,000 against my 22K gold ornaments within 40 minutes to purchase inventory for festival season. Excellent service!', rating: 5, date: '2 weeks ago' },
    { name: 'Vikram Singh', role: 'Logistics Business Owner', text: 'Secured a loan against our commercial vehicle papers. Transparent EMI interest rate and instant bank transfer directly to my account.', rating: 5, date: '1 month ago' },
    { name: 'Ananya Gupta', role: 'Boutique Proprietor', text: 'Smooth process! The appraisal officer weighed my gold ornaments in front of me and explained the LTV calculation clearly.', rating: 5, date: '3 weeks ago' },
    { name: 'Suresh Kumar', role: 'Trader & Wholesale Business', text: 'High security vault storage and hassle-free early foreclosure options. Highly recommended for business capital!', rating: 5, date: '1 month ago' }
  ];

  // Carousel Navigation
  const nextReview = () => {
    setCurrentReviewIndex((prev) => (prev + 1) % reviewsData.length);
  };
  const prevReview = () => {
    setCurrentReviewIndex((prev) => (prev - 1 + reviewsData.length) % reviewsData.length);
  };

  // Smooth scroll handler (Home scrolls all the way to top of window)
  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    if (id === 'portal') {
      window.location.href = window.location.port === '5173' ? 'http://localhost:5174' : '/portal';
      return;
    }
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Lock background scroll when Apply Modal OR Mobile Sidebar Drawer is open
  useEffect(() => {
    if (showApplyModal || mobileMenuOpen) {
      document.documentElement.classList.add('overflow-hidden');
      document.body.classList.add('overflow-hidden');
    } else {
      document.documentElement.classList.remove('overflow-hidden');
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.documentElement.classList.remove('overflow-hidden');
      document.body.classList.remove('overflow-hidden');
    };
  }, [showApplyModal, mobileMenuOpen]);

  // EMI Calculator Calculation
  const monthlyRate = calcRate / 100 / 12;
  const calculatedEMI = monthlyRate > 0 
    ? Math.round((calcAmount * monthlyRate * Math.pow(1 + monthlyRate, calcTenure)) / (Math.pow(1 + monthlyRate, calcTenure) - 1))
    : Math.round(calcAmount / calcTenure);

  const totalPayment = calculatedEMI * calcTenure;
  const totalInterest = Math.max(0, totalPayment - calcAmount);

  const saveInquiryToStorage = (req: ApplicationHelpRequest) => {
    try {
      const existing = JSON.parse(localStorage.getItem('fincorp_inquiries') || '[]');
      existing.unshift(req); // newest first
      localStorage.setItem('fincorp_inquiries', JSON.stringify(existing));
    } catch {
      // silently ignore storage errors
    }
  };

  // Close modal — only wipe data after a successful submit, never on accidental dismiss
  const closeModal = () => {
    setShowApplyModal(false);
    setSubmitSuccess(false);
  };

  const handleApplySubmit = (e: React.FormEvent, source: 'apply-modal' | 'contact-form' = 'apply-modal') => {
    e.preventDefault();
    if (!applicantName || !phone) return;

    const newReq: ApplicationHelpRequest = {
      id: `REQ-${Math.floor(1000 + Math.random() * 9000)}`,
      applicantName,
      phone,
      email,
      collateralType,
      estimatedLoanAmount: Number(loanAmount),
      message,
      requestDate: new Date().toISOString().split('T')[0],
      status: 'New',
      source,
    };

    saveInquiryToStorage(newReq);
    onApplyForHelp(newReq);
    setSubmitSuccess(true);
    // After showing success, close and wipe the form
    setTimeout(() => {
      setSubmitSuccess(false);
      setShowApplyModal(false);
      setApplicantName('');
      setPhone('');
      setEmail('');
      setLoanAmount('200000');
      setCollateralType('Gold Jewellery');
      setMessage('');
    }, 3500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-500 selection:text-white flex flex-col">
      
      {/* TOP BRAND NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          
          {/* Brand Header */}
          <div className="flex items-center gap-2.5 sm:gap-3 cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-display font-bold text-lg sm:text-xl shadow-md">
              वी
            </div>
            <div>
              <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-slate-950">
                Vikas <span className="text-emerald-600 font-medium text-xs px-1.5 sm:px-2 py-0.5 bg-emerald-50 rounded border border-emerald-200">Finance</span>
              </span>
              <p className="hidden sm:block text-[10px] font-semibold text-slate-400 tracking-wider uppercase">Secured Loan Enterprise</p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-slate-600">
            {[
              { id: 'home', label: 'Home' },
              { id: 'process', label: 'Loan Process' },
              { id: 'collaterals', label: 'Collateral Types' },
              { id: 'calculator', label: 'EMI Calculator' },
              { id: 'features', label: 'Why Us' },
              { id: 'reviews', label: 'Reviews' },
              { id: 'faq', label: 'FAQ' },
              { id: 'contact', label: 'Contact' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => handleNavClick(tab.id)}
                className="hover:text-emerald-600 transition-colors cursor-pointer"
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Right Side: Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowApplyModal(true)}
              className="hidden md:flex px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-emerald-600/15 transition-all cursor-pointer items-center"
            >
              Apply for Loan
            </button>

            {/* Mobile hamburger — only visible on small screens */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-xl transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* ============================================================
          MOBILE SIDEBAR DRAWER — rendered at page root level (outside
          <header>) so fixed positioning is relative to the viewport.
          ============================================================ */}

      {/* Backdrop overlay — dims the page content behind the drawer */}
      <div
        className={`md:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        style={{ backdropFilter: mobileMenuOpen ? 'blur(4px)' : 'none', WebkitBackdropFilter: mobileMenuOpen ? 'blur(4px)' : 'none', backgroundColor: mobileMenuOpen ? 'rgba(0,0,0,0.5)' : 'transparent' }}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer panel — slides in from the right */}
      <div
        id="mobile-landing-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`md:hidden fixed top-0 right-0 h-full w-72 max-w-[85vw] bg-white z-[60] shadow-2xl flex flex-col transition-transform duration-300 ease-in-out select-none ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } ${!mobileMenuOpen ? 'pointer-events-none' : ''}`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold text-sm shadow-xs">
              वी
            </div>
            <div>
              <span className="font-display font-bold text-sm tracking-tight text-slate-950 block leading-tight">
                Vikas Finance
              </span>
              <span className="text-[9px] font-mono text-emerald-600 font-semibold uppercase tracking-wider block">Enterprise Credit</span>
            </div>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Close navigation menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items — scrollable if content overflows */}
        <nav className="flex-1 overflow-y-auto px-4 py-3 space-y-0.5">
          {[
            { id: 'home', label: 'Home' },
            { id: 'process', label: 'Loan Process' },
            { id: 'collaterals', label: 'Collateral Types' },
            { id: 'calculator', label: 'EMI Calculator' },
            { id: 'features', label: 'Why Us' },
            { id: 'reviews', label: 'Reviews' },
            { id: 'faq', label: 'FAQ' },
            { id: 'contact', label: 'Contact' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => handleNavClick(tab.id)}
              className="w-full text-left px-3.5 py-3 rounded-xl transition-colors min-h-[44px] flex items-center text-sm font-semibold hover:bg-emerald-50 text-slate-700 hover:text-emerald-700"
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Drawer Bottom CTA */}
        <div className="px-5 py-5 border-t border-slate-100">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              setTimeout(() => setShowApplyModal(true), 300);
            }}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold shadow-md shadow-emerald-600/20 transition-all cursor-pointer flex items-center justify-center gap-2 min-h-[44px]"
          >
            Apply for Instant Loan <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* MAIN SINGLE-PAGE SCROLLING CONTENT IN EXACT REQUESTED SEQUENCE */}
      <main className="flex-1 space-y-12 sm:space-y-16 lg:space-y-24 pb-12 sm:pb-16 lg:pb-20">
        
        {/* SECTION 1: HOME (HERO) */}
        <section id="home" className="relative pt-8 sm:pt-12 pb-10 sm:pb-16 lg:pb-20 bg-gradient-to-b from-white via-slate-50 to-slate-100/60 border-b border-slate-200/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

              {/* Left: Text Content */}
              <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-full text-emerald-700 text-xs font-bold">
                  <Award className="w-3.5 h-3.5" /> Licensed Collateral Lending Enterprise
                </div>

                <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-950 tracking-tight leading-tight">
                  Instant Credit Secured Against Physical <span className="text-emerald-600">Assets</span>
                </h1>

                <p className="text-slate-600 text-sm font-normal leading-relaxed max-w-2xl">
                  Vikas Finance provides immediate credit facilities secured against Gold Jewellery, Commercial &amp; Personal Vehicles, House Deeds, Land Papers, and Business Assets with transparent EMI interest rates.
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <button
                    onClick={() => setShowApplyModal(true)}
                    className="w-full sm:w-auto px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    Apply for Instant Loan <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleNavClick('calculator')}
                    className="w-full sm:w-auto px-6 py-3.5 bg-white text-slate-800 border border-slate-200 hover:bg-slate-50 rounded-xl font-semibold text-sm transition-all cursor-pointer flex items-center justify-center gap-2 shadow-xs"
                  >
                    <Calculator className="w-4 h-4 text-emerald-600" /> Calculate EMI
                  </button>
                </div>

                {/* Trust Highlights */}
                <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-5 border-t border-slate-200/80">
                  <div>
                    <span className="font-display font-extrabold text-xl sm:text-2xl text-slate-950 block">₹50 Cr+</span>
                    <span className="text-slate-500 font-medium text-xs sm:text-xs">Disbursed Capital</span>
                  </div>
                  <div>
                    <span className="font-display font-extrabold text-xl sm:text-2xl text-slate-950 block">100%</span>
                    <span className="text-slate-500 font-medium text-xs">Vault Insurance</span>
                  </div>
                  <div>
                    <span className="font-display font-extrabold text-xl sm:text-2xl text-slate-950 block">30 Min</span>
                    <span className="text-slate-500 font-medium text-xs">Appraisal</span>
                  </div>
                </div>
              </div>

              {/* Right: Premium Visual Panel — hidden on very small, shown on md+ */}
              <div className="lg:col-span-5 hidden sm:block">
                <div
                  className="relative rounded-3xl overflow-hidden shadow-lg border border-emerald-100"
                  style={{ background: 'linear-gradient(145deg, #f0fdf4 0%, #ecfdf5 50%, #d1fae5 100%)', minHeight: '360px' }}
                >
                  {/* Decorative dot-grid overlay */}
                  <div
                    className="absolute inset-0 opacity-[0.35]"
                    style={{
                      backgroundImage: 'radial-gradient(circle, #a7f3d0 1px, transparent 1px)',
                      backgroundSize: '22px 22px'
                    }}
                  />

                  {/* Decorative soft circle accents */}
                  <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-30" style={{ background: 'radial-gradient(circle, #6ee7b7, transparent 70%)' }} />
                  <div className="absolute -bottom-12 -left-10 w-48 h-48 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, #34d399, transparent 70%)' }} />

                  {/* Content */}
                  <div className="relative z-10 flex flex-col items-center justify-center h-full py-10 px-6 gap-7">

                    {/* Central Emblem */}
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-24 h-24 rounded-full flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.10)', border: '1.5px solid rgba(16,185,129,0.25)', boxShadow: '0 0 40px rgba(52,211,153,0.20)' }}>
                        <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.12)', border: '1.5px solid rgba(16,185,129,0.30)' }}>
                          <ShieldCheck className="w-8 h-8 text-emerald-600" strokeWidth={1.5} />
                        </div>
                      </div>
                      <div className="text-center">
                        <p className="text-emerald-600 text-[10px] font-bold uppercase tracking-[0.2em]">Licensed & Insured</p>
                        <h3 className="text-slate-800 font-display font-bold text-xl leading-snug mt-0.5">Secured Lending<br/>You Can Trust</h3>
                      </div>
                    </div>

                    {/* Three compact trust badges */}
                    <div className="w-full space-y-2.5">
                      {[
                        { icon: ShieldCheck, text: 'Your collateral stays safe — always' },
                        { icon: Clock,       text: 'Loans disbursed in under 30 minutes' },
                        { icon: FileText,    text: 'Fully documented & transparent process' },
                      ].map((b) => {
                        const BIcon = b.icon;
                        return (
                          <div key={b.text} className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/70 border border-emerald-100 shadow-xs">
                            <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                              <BIcon className="w-3.5 h-3.5 text-emerald-600" />
                            </div>
                            <span className="text-slate-700 text-xs font-medium">{b.text}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Bottom label */}
                    <p className="text-emerald-500/80 text-[10px] font-semibold uppercase tracking-widest">Vikas Finance Enterprise</p>

                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 2: LOAN PROCESS */}
        <section id="process" className="bg-white py-10 sm:py-14 lg:py-16 border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Simple 4-Step Process</span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-950">How Your Loan Is Disbursed</h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8">
              {[
                { step: '01', title: 'Submit Inquiry', desc: 'Fill online callback form or visit nearest branch with collateral asset.' },
                { step: '02', title: 'Asset Appraisal', desc: 'Certified valuation officer inspects your collateral on-site.' },
                { step: '03', title: 'Admin Approval', desc: 'Loan agreement generated with locked interest rate.' },
                { step: '04', title: 'Instant Disbursal', desc: 'Capital sent directly to your bank account or cash voucher.' }
              ].map((s, idx) => (
                <div key={idx} className="space-y-2 sm:space-y-3">
                  <span className="font-display font-extrabold text-3xl sm:text-4xl text-emerald-600/30">{s.step}</span>
                  <h4 className="font-display font-bold text-sm sm:text-base text-slate-950">{s.title}</h4>
                  <p className="text-xs text-slate-500 font-light leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: COLLATERAL TYPES */}
        <section id="collaterals" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Collateral Asset Vault</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-950">Accepted Physical Collateral Assets</h2>
            <p className="text-xs text-slate-500">We accept a wide spectrum of physical collateral evaluated by certified appraisers.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { title: 'Gold Jewellery', desc: '22K/24K hallmarked gold ornaments, bangles & coins.', LTV: 'Up to 75% LTV', icon: Coins },
              { title: 'Vehicles', desc: 'Commercial bikes, scooters, cars & light commercial vehicles.', LTV: 'Up to 70% LTV', icon: Building2 },
              { title: 'Property Deeds', desc: 'Registered residential house papers, plots & shop deeds.', LTV: 'Up to 65% LTV', icon: FileText },
              { title: 'Silver & Metals', desc: 'Pure silver bars, utensils & certified bullion.', LTV: 'Up to 70% LTV', icon: Award }
            ].map((item, idx) => {
              const ItemIcon = item.icon;
              return (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-3 hover:border-emerald-300 transition-all">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <ItemIcon className="w-5 h-5" />
                  </div>
                  <h4 className="font-display font-bold text-base text-slate-950">{item.title}</h4>
                  <p className="text-xs text-slate-500 font-light leading-relaxed">{item.desc}</p>
                  <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700 uppercase">{item.LTV}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 4: EMI CALCULATOR */}
        <section id="calculator" className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Repayment Estimator</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-950">EMI Loan Calculator</h2>
            <p className="text-xs text-slate-500">Calculate monthly repayments based on loan amount, tenure, and interest rate.</p>
          </div>

          <div className="bg-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-lg grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">

            <div className="space-y-5 sm:space-y-6 text-xs">
              <div>
                <div className="flex justify-between font-bold mb-2">
                  <span className="text-slate-600">Loan Amount:</span>
                  <span className="text-slate-950 font-mono text-sm">₹{calcAmount.toLocaleString('en-IN')}</span>
                </div>
                <input type="range" min="10000" max="2000000" step="10000" value={calcAmount}
                  onChange={e => setCalcAmount(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-5" />
              </div>

              <div>
                <div className="flex justify-between font-bold mb-2">
                  <span className="text-slate-600">Interest Rate (% p.a.):</span>
                  <span className="text-slate-950 font-mono text-sm">{calcRate}%</span>
                </div>
                <input type="range" min="5" max="24" step="0.5" value={calcRate}
                  onChange={e => setCalcRate(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-5" />
              </div>

              <div>
                <div className="flex justify-between font-bold mb-2">
                  <span className="text-slate-600">Loan Tenure:</span>
                  <span className="text-slate-950 font-mono text-sm">{calcTenure} Months</span>
                </div>
                <input type="range" min="3" max="60" step="3" value={calcTenure}
                  onChange={e => setCalcTenure(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-5" />
              </div>
            </div>

            {/* EMI Result Card */}
            <div className="bg-slate-50 p-5 sm:p-6 rounded-2xl border border-slate-200/80 space-y-4 text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Monthly EMI</span>
              <div className="font-display font-extrabold text-3xl sm:text-4xl text-emerald-600">₹{calculatedEMI.toLocaleString('en-IN')}</div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200/80 text-left text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase">Total Interest</span>
                  <span className="font-bold text-slate-900">₹{totalInterest.toLocaleString('en-IN')}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase">Total Repayment</span>
                  <span className="font-bold text-slate-900">₹{totalPayment.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button
                onClick={() => setShowApplyModal(true)}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-md cursor-pointer transition-all min-h-[44px]"
              >
                Apply for This Facility
              </button>
            </div>

          </div>
        </section>

        {/* SECTION 5: WHY US (ENTERPRISE ASSURANCE) */}
        <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Enterprise Assurance</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-950">Why Borrowers Trust Vikas Finance</h2>
            <p className="text-xs text-slate-500 font-light">Industry-leading security, fast disbursal, and transparent loan terms.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {[
              { title: 'Certified Asset Valuation', desc: 'Government-approved gold appraisers and vehicle evaluators inspect your collateral on-site within 30 minutes.', icon: ShieldCheck },
              { title: 'High-Security Insured Vaults', desc: 'All pledged gold ornaments and property deeds are kept in 24/7 monitored bank-grade safety vaults insured by national carriers.', icon: Lock },
              { title: 'Transparent EMI Schedule', desc: 'Zero hidden fees. Interest rates are locked upon disbursal with flexible monthly repayment terms.', icon: Calculator }
            ].map((f, idx) => {
              const FIcon = f.icon;
              return (
                <div key={idx} className="bg-white p-7 rounded-2xl border border-slate-200/90 shadow-xs space-y-4 hover:border-emerald-300 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <FIcon className="w-6 h-6" />
                  </div>
                  <h4 className="font-display font-bold text-lg text-slate-950">{f.title}</h4>
                  <p className="text-xs text-slate-500 font-light leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 6: INTERACTIVE CUSTOMER REVIEWS CAROUSEL */}
        <section id="reviews" className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Customer Experience</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-950">What Our Borrowers Say</h2>
            <p className="text-xs text-slate-500">Real feedback from business owners and individuals who secured capital with us.</p>
          </div>

          {/* CAROUSEL SLIDER CARD */}
          <div className="bg-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-lg space-y-5 sm:space-y-6 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentReviewIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="space-y-4 text-center sm:text-left"
              >
                <div className="flex items-center justify-center sm:justify-start gap-1 text-amber-500">
                  {[...Array(reviewsData[currentReviewIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-500" />
                  ))}
                </div>

                <p className="text-base text-slate-700 italic leading-relaxed font-light">
                  "{reviewsData[currentReviewIndex].text}"
                </p>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <h5 className="font-bold text-sm text-slate-950">{reviewsData[currentReviewIndex].name}</h5>
                    <span className="text-xs text-slate-400 font-medium">{reviewsData[currentReviewIndex].role}</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">{reviewsData[currentReviewIndex].date}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* CAROUSEL CONTROLS & DOTS */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <div className="flex items-center gap-1.5">
                {reviewsData.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentReviewIndex(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                      currentReviewIndex === idx ? 'bg-emerald-600 w-6' : 'bg-slate-300'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prevReview}
                  className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextReview}
                  className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: EXPANDED ACCORDION FAQs */}
        <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Got Questions?</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-950">Frequently Asked Questions</h2>
            <p className="text-xs text-slate-500">Everything you need to know about our collateral appraisal, interest rates, and safety.</p>
          </div>

          <div className="space-y-3 sm:space-y-4 text-sm sm:text-xs">
            {[
              { q: 'How is my gold or collateral valued?', a: 'Gold ornaments are evaluated using certified karat meters and electronic scales by government-approved appraisers right in front of you. Vehicles and property deeds are evaluated based on current market valuation and legal title verification.' },
              { q: 'Are my pledged ornaments safe in your vault?', a: 'Yes. All collateral assets are sealed in tamper-proof bags in your presence and stored inside bank-grade safety vaults insured by national carriers against fire, theft, or natural calamity.' },
              { q: 'Can I foreclose or close my loan before the tenure finishes?', a: 'Yes! You can foreclose your loan early at any point of time. Interest is calculated strictly for the elapsed months, and the net settlement payoff balance is settled with zero foreclosure penalties.' },
              { q: 'Can interest rates change during the loan duration?', a: 'No. Once a loan agreement is generated and approved, the annual interest rate is locked for the entire tenure, binding your monthly EMI fixed.' },
              { q: 'How fast is the loan capital disbursed?', a: 'For gold loans, capital is disbursed in cash or bank transfer within 30 minutes of appraisal. Vehicle and property paper loans are disbursed within 24 hours after title verification.' },
              { q: 'What documents are required to apply for a collateral loan?', a: 'You only need valid Government ID proof (Aadhaar Card or PAN Card), residence proof, and original ownership documents for the collateral asset being pledged.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-4 sm:p-5 text-left font-bold text-slate-950 flex items-start sm:items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors gap-3 min-h-[52px]"
                >
                  <span className="text-sm sm:text-xs">{item.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform shrink-0 mt-0.5 sm:mt-0 ${openFaq === idx ? 'rotate-180 text-emerald-600' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-slate-600 leading-relaxed font-light border-t border-slate-100 bg-slate-50/50 pt-3 text-sm sm:text-xs">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 8: CONTACT US & INQUIRY FORM */}
        <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Get In Touch</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-950">Contact Our Branch &amp; Submit Inquiry</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

            {/* Contact Details */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-6">
              <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 text-xs sm:text-sm">
                <h4 className="font-bold text-slate-950 text-sm">Branch Office Location</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900 block">Main Commercial Hub</span>
                      <span className="text-slate-500 text-xs">Sector 18, City Centre, Commercial Market</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900 block">Helpdesk Helpline</span>
                      <span className="text-slate-500 font-mono text-xs">+91 98765 43210 / 011-289900</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900 block">Official Support Email</span>
                      <span className="text-slate-500 text-xs">support@vikasfinance.com</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-emerald-50 p-5 sm:p-6 rounded-2xl border border-emerald-200 text-emerald-950 space-y-2 text-xs sm:text-sm">
                <h5 className="font-bold text-sm">Working Hours</h5>
                <p>Monday – Saturday: 9:30 AM – 6:30 PM</p>
                <p className="text-emerald-700">Sunday: Closed (Vault Security Active)</p>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-white p-5 sm:p-7 rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-xl space-y-4 sm:space-y-5">
                <div className="border-b border-slate-100 pb-3 sm:pb-4">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-slate-950">Apply for Collateral Loan</h3>
                  <p className="text-xs text-slate-500">Enter your contact and collateral details — our Loan Officer will call you back</p>
                </div>

                <form onSubmit={(e) => handleApplySubmit(e, 'contact-form')} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-600 uppercase mb-1">Your Full Name *</label>
                    <input type="text" required value={applicantName}
                      onChange={e => setApplicantName(e.target.value)}
                      className="w-full px-3.5 py-3 sm:py-2.5 border border-slate-200 rounded-xl bg-slate-50 text-slate-900 focus:outline-none min-h-[44px]"
                      placeholder="e.g. Rahul Sharma" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-600 uppercase mb-1">Mobile Phone *</label>
                      <input type="tel" required value={phone}
                        onChange={e => setPhone(e.target.value)}
                        className="w-full px-3.5 py-3 sm:py-2.5 border border-slate-200 rounded-xl bg-slate-50 text-slate-900 font-mono focus:outline-none min-h-[44px]"
                        placeholder="+91 98765 43210" />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-600 uppercase mb-1">Collateral Category</label>
                      <select value={collateralType} onChange={e => setCollateralType(e.target.value)}
                        className="w-full px-3 py-3 sm:py-2.5 border border-slate-200 rounded-xl bg-slate-50 text-slate-900 font-semibold focus:outline-none min-h-[44px]">
                        <option value="Gold Jewellery">Gold Jewellery</option>
                        <option value="Vehicle">Vehicle (Bike/Car)</option>
                        <option value="Property Papers">House/Land Papers</option>
                        <option value="Electronics">Electronics</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-600 uppercase mb-1">Required Loan Amount (₹)</label>
                    <input type="number" value={loanAmount}
                      onChange={e => setLoanAmount(e.target.value)}
                      className="w-full px-3.5 py-3 sm:py-2.5 border border-slate-200 rounded-xl bg-slate-50 text-slate-950 font-mono font-bold focus:outline-none min-h-[44px]"
                      placeholder="200000" />
                  </div>

                  <button type="submit"
                    className="w-full py-4 sm:py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-md cursor-pointer transition-all min-h-[48px] text-sm">
                    Submit Callback Inquiry
                  </button>
                </form>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* POPUP MODAL: APPLY FOR LOAN */}
      <AnimatePresence>
        {showApplyModal && (
          <div
            className="fixed inset-0 z-[70] bg-black/60 flex items-end sm:items-center justify-center p-0 sm:p-4"
            style={{ backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}
            onClick={closeModal}
          >
            <div
              className="bg-white border border-slate-200 rounded-t-3xl sm:rounded-3xl p-5 sm:p-7 w-full sm:max-w-lg space-y-5 shadow-2xl relative max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h4 className="font-display font-bold text-lg text-slate-950">Apply for Collateral Loan</h4>
                  <p className="text-xs text-slate-500">Enter your contact and collateral details — our Loan Officer will call you back</p>
                </div>
                <button
                  onClick={closeModal}
                  className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl cursor-pointer transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {submitSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="flex flex-col items-center text-center py-10 px-4 gap-5"
                >
                  {/* Animated ring + icon */}
                  <div className="relative flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.15, type: 'spring', stiffness: 260, damping: 18 }}
                      >
                        <CheckCircle2 className="w-10 h-10 text-emerald-600" strokeWidth={1.5} />
                      </motion.div>
                    </div>
                    {/* Pulse ring */}
                    <motion.div
                      className="absolute w-20 h-20 rounded-full border-2 border-emerald-400"
                      initial={{ scale: 1, opacity: 0.6 }}
                      animate={{ scale: 1.6, opacity: 0 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'easeOut' }}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <h5 className="font-display font-bold text-xl text-slate-950">Thank you, {applicantName}!</h5>
                    <p className="text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
                      Your application has been received. Our Loan Officer will reach out to you shortly.
                    </p>
                  </div>

                  {/* Auto-close progress bar */}
                  <div className="w-full max-w-[180px] h-1 rounded-full bg-slate-100 overflow-hidden">
                    <motion.div
                      className="h-full bg-emerald-500 rounded-full"
                      initial={{ width: '100%' }}
                      animate={{ width: '0%' }}
                      transition={{ duration: 3.5, ease: 'linear' }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 font-medium">Closing automatically…</p>
                </motion.div>
              ) : (
                <form onSubmit={(e) => handleApplySubmit(e, 'apply-modal')} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-600 uppercase mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={e => setApplicantName(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-900 focus:outline-none"
                      placeholder="e.g. Rahul Sharma"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-600 uppercase mb-1">Mobile Phone *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        className="w-full px-3 py-3 sm:py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-900 font-mono focus:outline-none min-h-[44px]"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-600 uppercase mb-1">Email Address</label>
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="w-full px-3 py-3 sm:py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-900 focus:outline-none min-h-[44px]"
                        placeholder="rahul@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-600 uppercase mb-1">Collateral Category</label>
                      <select
                        value={collateralType}
                        onChange={e => setCollateralType(e.target.value)}
                        className="w-full px-3 py-3 sm:py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-900 font-semibold focus:outline-none min-h-[44px]"
                      >
                        <option value="Gold Jewellery">Gold Jewellery</option>
                        <option value="Vehicle">Vehicle (Car/Bike)</option>
                        <option value="Property Papers">House/Land Papers</option>
                        <option value="Electronics">Electronics</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-bold text-slate-600 uppercase mb-1">Required Loan (₹)</label>
                      <input
                        type="number"
                        value={loanAmount}
                        onChange={e => setLoanAmount(e.target.value)}
                        className="w-full px-3 py-3 sm:py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-900 font-mono font-bold focus:outline-none min-h-[44px]"
                        placeholder="200000"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col-reverse sm:flex-row gap-2 pt-2 justify-end">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="flex-1 sm:flex-none px-4 py-2.5 sm:py-2 border border-slate-200 rounded-lg font-semibold hover:bg-slate-100 cursor-pointer min-h-[44px] sm:min-h-0"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 sm:flex-none px-5 py-2.5 sm:py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold cursor-pointer shadow-sm min-h-[44px] sm:min-h-0"
                    >
                      Submit Application
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="bg-slate-100/90 text-slate-700 pt-10 sm:pt-14 lg:pt-16 pb-8 sm:pb-10 lg:pb-12 border-t border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10 lg:space-y-12">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-xs">

            {/* Col 1: Company Info — full width on mobile */}
            <div className="col-span-2 md:col-span-1 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-display font-bold text-base">
                  वी
                </div>
                <span className="font-display font-bold text-base text-slate-950">Vikas Finance</span>
              </div>
              <p className="leading-relaxed font-light text-slate-600">
                Licensed Loan & Collateral Management Enterprise delivering transparent secured credit facilities against physical assets.
              </p>
            </div>

            {/* Col 2: Quick Links */}
            <div className="space-y-3">
              <h5 className="font-bold text-slate-950 uppercase text-[10px] tracking-wider">Quick Navigation</h5>
              <ul className="space-y-2">
                <li><button onClick={() => handleNavClick('home')} className="hover:text-emerald-600 cursor-pointer">Home</button></li>
                <li><button onClick={() => handleNavClick('process')} className="hover:text-emerald-600 cursor-pointer">Loan Process</button></li>
                <li><button onClick={() => handleNavClick('collaterals')} className="hover:text-emerald-600 cursor-pointer">Collateral Types</button></li>
                <li><button onClick={() => handleNavClick('calculator')} className="hover:text-emerald-600 cursor-pointer">EMI Calculator</button></li>
                <li><button onClick={() => handleNavClick('features')} className="hover:text-emerald-600 cursor-pointer">Why Choose Us</button></li>
                <li><button onClick={() => handleNavClick('reviews')} className="hover:text-emerald-600 cursor-pointer">Reviews</button></li>
                <li><button onClick={() => handleNavClick('contact')} className="hover:text-emerald-600 cursor-pointer">Contact Us</button></li>
              </ul>
            </div>

            {/* Col 3: Contact Info */}
            <div className="space-y-3">
              <h5 className="font-bold text-slate-950 uppercase text-[10px] tracking-wider">Contact Information</h5>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Sector 18, City Centre, Commercial Hub</span>
              </p>
              <p className="flex items-center gap-2 font-mono">
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>+91 98765 43210</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>support@vikasfinance.com</span>
              </p>
            </div>

            {/* Col 4: Compliance & Legal */}
            <div className="space-y-3">
              <h5 className="font-bold text-slate-950 uppercase text-[10px] tracking-wider">Compliance & Legal</h5>
              <p className="leading-relaxed font-light text-slate-600">
                All physical collateral assets are stored in high-security insured vault facilities. Subject to loan terms & credit verification.
              </p>
              <div className="pt-1 flex gap-3 text-[11px] text-slate-500 font-medium">
                <a href="#privacy" className="hover:text-slate-800">Privacy Policy</a>
                <span>•</span>
                <a href="#terms" className="hover:text-slate-800">Terms of Service</a>
              </div>
            </div>

          </div>

          <div className="pt-6 sm:pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500 font-medium text-center sm:text-left">
            <p>© {new Date().getFullYear()} Vikas Finance Enterprise. All rights reserved.</p>
            <p className="text-slate-400">Secured Loan &amp; Collateral Management System</p>
          </div>

        </div>
      </footer>

    </div>
  );
}
