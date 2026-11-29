import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HelpCircle,
  ChevronDown,
  CheckCircle2,
  Zap,
  ShieldCheck,
  PhoneCall,
  IndianRupee,
  Landmark,
  SunMedium,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { WhatsAppLogo } from './BrandLogos';

export default function FaqSection({ onOpenQuoteModal, onOpenExpertModal }) {
  // Store open items by id (default item 1 is open)
  const [openItems, setOpenItems] = useState([1]);

  const faqs = [
    {
      id: 1,
      icon: SunMedium,
      color: 'text-[#0866C6] bg-[#0866C6]/10 border-[#0866C6]/20',
      badge: 'Full Solar Portfolio',
      question: 'What solar energy solutions does Solar Arise provide?',
      intro:
        'We provide complete turnkey solar EPC solutions across Tamil Nadu, from engineering and DISCOM approvals to installation and maintenance:',
      points: [
        {
          title: 'Residential Rooftop (1–10 kW):',
          desc: 'On-grid net-metered systems with up to ₹1 Lakh PM Surya Ghar Central + State subsidies.',
        },
        {
          title: 'Commercial & Industrial (up to 1 MW):',
          desc: 'Custom-engineered arrays for factories and businesses with 60%–70% bill reduction and 3-year ROI.',
        },
        {
          title: 'Hybrid & Agricultural Solar:',
          desc: 'Battery backup systems (LiFePO4), solar water pumps, and energized perimeter security fencing.',
        },
      ],
      quickHighlight: 'Residential • Commercial • Agricultural EPC in Tamil Nadu',
    },
    {
      id: 2,
      icon: IndianRupee,
      color: 'text-[#239B35] bg-[#239B35]/10 border-[#239B35]/20',
      badge: 'Transparent Pricing',
      question: 'How much does a solar panel installation cost?',
      intro:
        'Residential systems typically range from ₹65,000 to ₹80,000 per kW before subsidy. With government incentives, your out-of-pocket investment drops substantially:',
      points: [
        {
          title: '3–4 Year Payback:',
          desc: 'Full capital recovery achieved rapidly through 80%–100% monthly electricity bill savings.',
        },
        {
          title: 'Commercial Tax Benefits:',
          desc: '100% accelerated tax depreciation within 3 years for businesses and industrial plants.',
        },
        {
          title: 'Zero Hidden Costs:',
          desc: 'Itemized transparent quotation, no surprise fees, and low-interest bank EMI assistance.',
        },
      ],
      quickHighlight: '3–4 Year Payback • Zero Hidden Costs • Low EMI Options',
    },
    {
      id: 3,
      icon: Landmark,
      color: 'text-[#FB8500] bg-[#FB8500]/10 border-[#FB8500]/20',
      badge: 'Up to ₹1,00,000 Subsidy',
      question: 'Can I get a government subsidy for solar installation?',
      intro:
        'Yes! Homeowners in Tamil Nadu are eligible for up to ₹1,00,000 in combined Central (PM Surya Ghar) and State subsidies:',
      points: [
        {
          title: 'Subsidy Slabs:',
          desc: '₹30,000 for 1 kW, ₹60,000 for 2 kW, and up to ₹78,000 – ₹1,00,000 for 3 kW and above.',
        },
        {
          title: 'Direct Bank Transfer (DBT):',
          desc: 'Subsidy amount is credited directly to your bank account after net-meter commissioning.',
        },
        {
          title: '100% Paperwork Managed:',
          desc: 'Solar Arise handles your National Portal registration and DISCOM approvals from start to finish.',
        },
      ],
      quickHighlight: 'Direct Bank Transfer (DBT) • Zero Middlemen • 100% Paperwork Managed',
    },
    {
      id: 4,
      icon: Zap,
      color: 'text-[#0866C6] bg-[#0866C6]/10 border-[#0866C6]/20',
      badge: 'High Yield Tech',
      question: 'How much electricity can a solar system generate?',
      intro:
        'With over 300 sunny days in Tamil Nadu, a 1 kW solar array generates approximately 4 to 5 units (kWh) of clean electricity every day:',
      points: [
        {
          title: '1 kW Capacity:',
          desc: 'Produces 120 – 150 units/month (~1,500 – 1,800 units annually).',
        },
        {
          title: '3 kW Capacity (Standard Home):',
          desc: 'Produces 360 – 450 units/month, easily eliminating bi-monthly TANGEDCO power bills.',
        },
        {
          title: 'Tier-1 Bifacial Tech:',
          desc: 'High-efficiency monocrystalline panels that generate up to 20% more power even in cloudy weather.',
        },
      ],
      quickHighlight: '4–5 Units/Day per kW • Up to 100% Bill Reduction • Tier-1 Bifacial',
    },
    {
      id: 5,
      icon: ShieldCheck,
      color: 'text-[#239B35] bg-[#239B35]/10 border-[#239B35]/20',
      badge: '25-Year Peace of Mind',
      question: 'What warranty and maintenance support do you provide?',
      intro:
        'Every installation is protected by top-tier manufacturer warranties and dedicated local Tamil Nadu engineering support:',
      points: [
        {
          title: '25-Year Panel Warranty:',
          desc: 'Guaranteed 84.8%+ power generation at year 25 with 10–12 year product warranty.',
        },
        {
          title: '5–10 Year Inverter Warranty:',
          desc: 'Dual MPPT smart inverters with IP65/IP66 weatherproofing and rapid replacement coverage.',
        },
        {
          title: 'Local On-Site Support:',
          desc: '24/7 mobile app tracking and swift service desk based in Gobichettipalayam & Erode.',
        },
      ],
      quickHighlight: '25-Year Panel Warranty • 10-Year Inverter Warranty • Local TN Support',
    },
    {
      id: 6,
      icon: PhoneCall,
      color: 'text-[#0866C6] bg-[#0866C6]/10 border-[#0866C6]/20',
      badge: '100% Free Consultation',
      question: 'How can I get a free solar consultation or quotation?',
      intro:
        'Getting a custom solar assessment from Solar Arise is quick, transparent, and 100% free with no obligation:',
      points: [
        {
          title: '1. Share Your EB Bill:',
          desc: 'Fill out our online form below or send a bill photo via WhatsApp to +91 96002 81759.',
        },
        {
          title: '2. Free 3D Roof Study:',
          desc: 'Our engineers assess your shadow profile, roof sizing, and exact subsidy eligibility.',
        },
        {
          title: '3. 24-Hour Itemized Quote:',
          desc: 'Receive an accurate quotation, projected annual savings, and installation plan within 24 hours.',
        },
      ],
      quickHighlight: 'Free Roof Feasibility • 24-Hour Proposal • WhatsApp +91 96002 81759',
    },
  ];

  const toggleItem = (id) => {
    setOpenItems((prev) => (prev.includes(id) ? [] : [id]));
  };

  // Close open FAQ when user clicks anywhere in empty space outside FAQ cards
  useEffect(() => {
    if (openItems.length === 0) return;

    const handlePointerDown = (event) => {
      // If the clicked target is NOT inside any FAQ card, close open answers
      if (!event.target.closest('[data-faq-card]')) {
        setOpenItems([]);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenItems([]);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openItems]);

  return (
    <section
      id="faq"
      className="relative w-full overflow-hidden bg-gradient-to-b from-white via-[#F4F9FD] to-white text-[#071B49] scroll-mt-24 sm:scroll-mt-28 py-12 sm:py-16 lg:py-24"
      aria-label="Solar Arise Frequently Asked Questions"
    >
      {/* Subtle ambient background glow & grid elements */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[320px] sm:w-[600px] lg:w-[800px] h-[300px] sm:h-[450px] pointer-events-none opacity-25"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(8, 102, 198, 0.22) 0%, rgba(35, 155, 53, 0.15) 50%, transparent 75%)',
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(#0866C6_1px,transparent_1px)] [background-size:24px_24px] sm:[background-size:32px_32px] opacity-[0.03] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-3.5 sm:px-6 lg:px-8">
        {/* ── Section Header ── */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1 rounded-full bg-white border border-[#239B35]/40 text-[#239B35] text-[10px] sm:text-xs font-black font-modular tracking-wider uppercase mb-2.5 sm:mb-3 shadow-sm backdrop-blur-md">
            <HelpCircle className="w-3.5 h-3.5 text-[#239B35] shrink-0" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>

          {/* Main Title */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#071B49] tracking-tight font-stylish mb-2 sm:mb-3 leading-tight">
            Frequently Asked{' '}
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#0866C6] via-[#239B35] to-[#0866C6]">
              Questions
            </span>
          </h2>

          <p className="text-xs sm:text-sm lg:text-base text-slate-700 font-semibold leading-relaxed">
            Clear, honest answers about rooftop solar installations, PM Surya Ghar subsidies, savings, and warranties.
          </p>

          <p className="text-[11px] sm:text-xs font-bold text-[#239B35] mt-1">
            சோலார் அமைப்பது பற்றிய உங்கள் சந்தேகங்களுக்கான சுருக்கமான விளக்கங்கள்
          </p>
        </div>

        {/* ── FAQ Accordion List (Compact, Clean & Responsive) ── */}
        <div className="space-y-2.5 sm:space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openItems.includes(faq.id);
            const Icon = faq.icon;

            return (
              <motion.div
                key={faq.id}
                data-faq-card="true"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: index * 0.03 }}
                className={`group rounded-xl sm:rounded-2xl transition-all duration-200 border-2 overflow-hidden ${
                  isOpen
                    ? 'bg-white border-[#0866C6]/40 shadow-lg shadow-[#0866C6]/5 ring-1 ring-[#0866C6]/20'
                    : 'bg-white/95 hover:bg-white border-slate-200/90 hover:border-slate-300 shadow-sm'
                }`}
              >
                {/* Accordion Header / Button */}
                <button
                  type="button"
                  onClick={() => toggleItem(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full p-3.5 sm:p-5 flex items-start sm:items-center justify-between gap-2.5 sm:gap-4 text-left cursor-pointer transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-2.5 sm:gap-3.5 flex-1 min-w-0">
                    {/* Themed Icon Badge */}
                    <div className="shrink-0 pt-0.5 sm:pt-0">
                      <div
                        className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center border transition-transform duration-200 group-hover:scale-105 shrink-0 ${faq.color}`}
                      >
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      </div>
                    </div>

                    {/* Question Title & Badge */}
                    <div className="flex-1 min-w-0 pr-1">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="inline-block text-[9px] sm:text-[10px] font-black tracking-wider uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600 group-hover:bg-sky-50 group-hover:text-[#0866C6] transition-colors truncate max-w-full">
                          {faq.badge}
                        </span>
                      </div>
                      <h3
                        className={`text-xs xs:text-sm sm:text-base font-bold sm:font-black font-stylish transition-colors leading-snug break-words ${
                          isOpen
                            ? 'text-[#0866C6]'
                            : 'text-[#071B49] group-hover:text-[#0866C6]'
                        }`}
                      >
                        {faq.question}
                      </h3>
                    </div>
                  </div>

                  {/* Toggle Indicator */}
                  <div
                    className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-200 mt-0.5 sm:mt-0 ${
                      isOpen
                        ? 'bg-[#0866C6] text-white border-[#0866C6] rotate-180 shadow-sm shadow-[#0866C6]/30'
                        : 'bg-slate-50 text-slate-500 border-slate-200 group-hover:bg-slate-100 group-hover:text-[#071B49]'
                    }`}
                  >
                    <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform" />
                  </div>
                </button>

                {/* Accordion Body with Smooth Expand Animation */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-3.5 sm:px-5 pb-4 sm:pb-5 pt-0 border-t border-slate-100">
                        {/* Concise Intro */}
                        <p className="text-xs sm:text-sm text-slate-700 font-semibold leading-relaxed mb-3 pt-2.5">
                          {faq.intro}
                        </p>

                        {/* 3 Compact Point Bullets */}
                        <div className="grid grid-cols-1 gap-2 mb-3">
                          {faq.points.map((pt, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-2 p-2 sm:p-2.5 rounded-lg bg-slate-50/90 border border-slate-100 hover:bg-white transition-colors"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#239B35] shrink-0 mt-0.5" />
                              <div className="text-[11px] sm:text-xs leading-relaxed min-w-0">
                                <strong className="font-extrabold text-[#071B49] mr-1 font-stylish">
                                  {pt.title}
                                </strong>
                                <span className="text-slate-600 font-medium">
                                  {pt.desc}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Bottom Highlight Bar & Quick Action */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 pt-2 border-t border-slate-100">
                          <div className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-[10px] sm:text-[11px] font-bold text-[#239B35] bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/60">
                            <Sparkles className="w-3 h-3 shrink-0" />
                            <span>{faq.quickHighlight}</span>
                          </div>

                          <button
                            type="button"
                            onClick={onOpenQuoteModal}
                            className="inline-flex items-center justify-center sm:justify-start gap-1 text-[11px] sm:text-xs font-black text-[#0866C6] hover:text-[#0756a8] hover:underline cursor-pointer py-1 sm:py-0"
                          >
                            <span>Inquire for Quote</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* ── Consultation Support Banner at Bottom of FAQ ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-8 sm:mt-12 relative rounded-2xl overflow-hidden shadow-lg border-2 border-slate-300 bg-gradient-to-r from-white via-sky-50/50 to-emerald-50/50 p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6"
        >
          <div className="text-left max-w-xl space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[#239B35] text-[10px] font-black tracking-widest uppercase font-modular">
              <Sparkles className="w-3 h-3" />
              <span>HAVE A QUESTION NOT LISTED HERE?</span>
            </div>
            <h3 className="text-base sm:text-xl font-black text-[#071B49] tracking-tight font-stylish leading-snug">
              Speak Directly with Our Solar Engineers
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-700 font-semibold leading-relaxed">
              We calculate your exact rooftop feasibility, daily unit generation, subsidy slab, and payback period free of charge.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 shrink-0 w-full lg:w-auto">
            <button
              type="button"
              onClick={onOpenQuoteModal}
              className="w-full sm:w-auto min-h-[42px] px-5 sm:px-6 py-2.5 rounded-full bg-[#0866C6] hover:bg-[#0756a8] active:scale-[0.98] text-white font-black text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Get Free Quotation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <a
              href="https://wa.me/919600281759?text=Hello%20Solar%20Arise!%20I%20have%20a%20question%20about%20rooftop%20solar%20installation%20and%20subsidies."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[42px] px-4 sm:px-5 py-2.5 rounded-full bg-white border-2 border-[#25D366]/40 text-[#071B49] hover:border-[#25D366] hover:text-[#25D366] active:scale-[0.98] font-black text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm"
            >
              <WhatsAppLogo className="w-4 h-4 shrink-0" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
