import React, { useState, useEffect } from 'react';
import { 
  Wind, 
  Flame, 
  Sparkles, 
  Droplet, 
  Thermometer, 
  Zap, 
  BatteryCharging, 
  ShieldAlert, 
  Phone, 
  Star, 
  ShieldCheck, 
  ArrowRight, 
  Smile, 
  Clock, 
  Lock, 
  ThumbsUp, 
  CheckCircle, 
  Users, 
  MapPin, 
  Smartphone, 
  Monitor, 
  Eye, 
  HelpCircle,
  Activity,
  Check
} from 'lucide-react';
import { NicheConfig, ActivePage, LeadSubmission } from '../types';
import { ANNOTATIONS } from '../data';

// Map string keys to Lucide standard icons
const IconMap: Record<string, React.ComponentType<any>> = {
  Wind,
  Flame,
  Sparkles,
  Droplet,
  Thermometer,
  Zap,
  BatteryCharging,
  ShieldAlert
};

interface NichePreviewProps {
  currentNiche: NicheConfig;
  activePage: ActivePage;
  onPageChange: (page: ActivePage) => void;
  visualMode: 'normal' | 'annotated' | 'heatmap';
  viewDevice: 'desktop' | 'mobile';
  onSubmitLead: (lead: Omit<LeadSubmission, 'id' | 'timestamp' | 'isSimulated' | 'score' | 'feedback'>) => void;
  preFilledLead: Partial<Omit<LeadSubmission, 'id' | 'timestamp'>> | null;
  onClearPreFillDone: () => void;
}

export default function NichePreview({
  currentNiche,
  activePage,
  onPageChange,
  visualMode,
  viewDevice,
  onSubmitLead,
  preFilledLead,
  onClearPreFillDone
}: NichePreviewProps) {
  // State for dynamic interactive parts
  const [sliderVal, setSliderVal] = useState<number>(50);
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);
  
  // States for dynamic Home interactive estimator calculator
  const [homeSize, setHomeSize] = useState<number>(1800);
  const [estimatorService, setEstimatorService] = useState<string>('');
  const [isEmergency, setIsEmergency] = useState<boolean>(false);
  const [estimatedCost, setEstimatedCost] = useState<number>(0);

  // States for Multi-Step Lead wizard page
  const [formStep, setFormStep] = useState<number>(1);
  const [formService, setFormService] = useState<string>('');
  const [formZip, setFormZip] = useState<string>('');
  const [formName, setFormName] = useState<string>('');
  const [formPhone, setFormPhone] = useState<string>('');
  const [formEmail, setFormEmail] = useState<string>('');
  const [formMessage, setFormMessage] = useState<string>('');
  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);

  // State for showing active optimization annotation tooltip
  const [activeAnnotationId, setActiveAnnotationId] = useState<string | null>(null);

  // Sync state if niche changes
  useEffect(() => {
    if (currentNiche.featuredServices && currentNiche.featuredServices.length > 0) {
      setEstimatorService(currentNiche.featuredServices[0].title);
      setFormService(currentNiche.featuredServices[0].title);
    }
    // Reset wizard
    setFormStep(1);
    setIsFormSubmitted(false);
  }, [currentNiche]);

  // Handle outside pre-fill commands from sidebar
  useEffect(() => {
    if (preFilledLead) {
      setFormName(preFilledLead.name || 'Jane Doe');
      setFormPhone(preFilledLead.phone || '(555) 321-9876');
      setFormEmail(preFilledLead.email || 'jane.doe@example.com');
      setFormZip(preFilledLead.zipCode || '90210');
      if (preFilledLead.serviceType) {
        setFormService(preFilledLead.serviceType);
      }
      setFormMessage(preFilledLead.message || 'Need emergency diagnosis of our primary climate cooling unit.');
      setFormStep(3); // jump to the submission phase
      onClearPreFillDone();
    }
  }, [preFilledLead]);

  // Live calculator algorithm - updates estimated cost
  useEffect(() => {
    let basePrice = 85; 
    let selectedService = currentNiche.featuredServices.find(s => s.title === estimatorService);
    
    if (selectedService) {
      basePrice = selectedService.priceStart;
    }

    // Adjust based on size
    let multiplier = 1;
    if (homeSize > 2500) multiplier = 1.35;
    else if (homeSize > 1500) multiplier = 1.15;
    else multiplier = 0.95;

    // Adjust for emergency
    let extra = isEmergency ? 95 : 0;

    setEstimatedCost(Math.round(basePrice * multiplier + extra));
  }, [homeSize, estimatorService, isEmergency, currentNiche]);

  // Color mappings - Natural Tones theme
  const getNicheColors = () => {
    switch (currentNiche.id) {
      case 'hvac':
        return {
          bg: 'bg-[#B15E3F]', // Terracotta
          hover: 'hover:bg-[#974E32]',
          text: 'text-[#B15E3F]',
          border: 'border-[#CCA695]',
          accent: 'bg-[#DCA661] hover:bg-[#D39446] border-none',
          accentText: 'text-[#DCA661]',
          bgLight: 'bg-[#FCF9F3]',
          banner: 'from-[#734A38] to-[#513123]'
        };
      case 'plumbing':
        return {
          bg: 'bg-[#4E5E4A]', // Sage / Olive
          hover: 'hover:bg-[#3D4C3A]',
          text: 'text-[#4E5E4A]',
          border: 'border-[#A1B29F]',
          accent: 'bg-[#7E8B7C] hover:bg-[#6D7A6B] border-none',
          accentText: 'text-[#4E5E4A]',
          bgLight: 'bg-[#F2F4F2]',
          banner: 'from-[#3A4737] to-[#252E23]'
        };
      case 'electrical':
        return {
          bg: 'bg-[#2F3438]', // Stone Charcoal
          hover: 'hover:bg-[#1E2124]',
          text: 'text-[#2F3438]',
          border: 'border-[#9CA3A8]',
          accent: 'bg-[#D1A153] hover:bg-[#B3873B] border-none',
          accentText: 'text-[#D1A153]',
          bgLight: 'bg-[#F6F6F4]',
          banner: 'from-[#1A1D1E] to-[#2B2D2F]'
        };
      default:
        return {
          bg: 'bg-[#4E5E4A]',
          hover: 'hover:bg-[#3D4C3A]',
          text: 'text-[#4E5E4A]',
          border: 'border-[#A1B29F]',
          accent: 'bg-[#7E8B7C] hover:bg-[#6D7A6B] border-none',
          accentText: 'text-[#4E5E4A]',
          bgLight: 'bg-[#F2F4F2]',
          banner: 'from-[#3A4737] to-[#252E23]'
        };
    }
  };

  const style = getNicheColors();

  // Handle lead submission
  const handleWizardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitLead({
      nicheId: currentNiche.id,
      name: formName || 'Prospect Client',
      phone: formPhone || '(555) 789-1025',
      email: formEmail || 'prospect@gmail.com',
      zipCode: formZip || '90210',
      serviceType: formService || currentNiche.featuredServices[0].title,
      message: formMessage
    });
    setIsFormSubmitted(true);
    setFormStep(4);
  };

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form pre-fill data & transition directly to contact step 3
    setFormZip(formZip || '90210');
    setFormService(formService || currentNiche.featuredServices[0].title);
    setFormStep(3);
    onPageChange('contact');
  };

  const resetWizardState = () => {
    setFormStep(1);
    setFormName('');
    setFormPhone('');
    setFormEmail('');
    setFormMessage('');
    setIsFormSubmitted(false);
  };

  // Helper component to render hotspots
  const renderHotspot = (selectorId: string) => {
    if (visualMode !== 'annotated') return null;

    const matchedAnn = ANNOTATIONS[activePage]?.find(a => a.selectorId === selectorId);
    if (!matchedAnn) return null;

    return (
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setActiveAnnotationId(activeAnnotationId === matchedAnn.id ? null : matchedAnn.id);
          }}
          className="w-7 h-7 rounded-full bg-red-500 flex items-center justify-center text-white font-bold text-xs shadow-lg ring-4 ring-white hover:bg-red-600 transition-transform hover:scale-110 hotspot-pulse"
          title={`UX Tip: ${matchedAnn.title}`}
          id={`btn-hotspot-${selectorId}`}
        >
          💡
        </button>
        {activeAnnotationId === matchedAnn.id && (
          <div className="absolute bottom-9 left-1/2 -translate-x-1/2 w-72 p-4 bg-slate-900 text-white rounded-xl shadow-2xl z-50 text-left border border-slate-700">
            <div className="flex justify-between items-start mb-1">
              <span className="font-display font-bold text-xs uppercase tracking-wider text-red-400">
                ⭐ {matchedAnn.type.replace('-', ' ')}
              </span>
              <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded">
                Impact: {matchedAnn.impactScore}
              </span>
            </div>
            <h5 className="font-display font-semibold text-sm mb-1">{matchedAnn.title}</h5>
            <p className="text-[11px] text-slate-300 leading-normal mb-3">{matchedAnn.description}</p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveAnnotationId(null);
              }}
              className="w-full py-1 text-center bg-slate-800 text-slate-200 text-[10px] rounded hover:bg-slate-700 transition-colors"
            >
              No-Anxiety Dismiss
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex-1 bg-[#EFEFE9] flex flex-col h-full overflow-hidden">
      {/* Top Bar Workspace Toolbar */}
      <div className="px-6 py-3 bg-[#FCFAF5] border-b border-[#E8E6DF] flex flex-wrap gap-4 items-center justify-between shadow-xs">
        {/* Active Page Selectors */}
        <div className="flex items-center gap-1.5 bg-[#E2E1D9] p-1 rounded-lg text-xs font-semibold">
          <button
            onClick={() => onPageChange('home')}
            className={`px-3.5 py-1.5 rounded-md transition-all ${
              activePage === 'home' 
                ? 'bg-[#FCFAF5] text-[#2F3438] shadow-xs' 
                : 'text-slate-600 hover:text-slate-900'
            }`}
            id="nav-btn-home"
          >
            Homepage
          </button>
          <button
            onClick={() => onPageChange('service')}
            className={`px-3.5 py-1.5 rounded-md transition-all ${
              activePage === 'service' 
                ? 'bg-[#FCFAF5] text-[#2F3438] shadow-xs' 
                : 'text-slate-600 hover:text-slate-900'
            }`}
            id="nav-btn-service"
          >
            Service Detail Page
          </button>
          <button
            onClick={() => onPageChange('contact')}
            className={`px-3.5 py-1.5 rounded-md transition-all ${
              activePage === 'contact' 
                ? 'bg-[#FCFAF5] text-[#2F3438] shadow-xs' 
                : 'text-slate-600 hover:text-slate-900'
            }`}
            id="nav-btn-contact"
          >
            Instant Quote/Lead Page
          </button>
        </div>

        {/* View mode indicator */}
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded bg-[#FCFAF5] border border-[#E8E6DF] text-[11px] text-slate-600 flex items-center gap-1.5 leading-none">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
            Mode: <span className="font-semibold capitalize text-[#2F3438]">{visualMode} View</span>
          </div>

          <div className="px-3 py-1 rounded bg-[#FCFAF5] border border-[#E8E6DF] text-[11px] text-slate-600 flex items-center gap-1.5 leading-none">
            <span className="font-semibold text-[#2F3438] capitalize">{viewDevice === 'desktop' ? 'Desktop Frame' : 'Mobile Frame'}</span>
          </div>
        </div>
      </div>

      {/* Embedded Live Viewer Area */}
      <div className="flex-1 p-6 flex justify-center items-center overflow-y-auto">
        {/* Device Frame Wrapper */}
        <div 
          className={`bg-slate-300 shadow-2xl rounded-3xl overflow-hidden transition-all duration-300 relative border-4 border-slate-800 flex flex-col ${
            viewDevice === 'mobile' 
              ? 'w-[375px] h-[750px] max-h-full' 
              : 'w-full max-w-5xl h-[780px] max-h-full'
          }`}
        >
          {/* Top Frame Notch/Cam */}
          {viewDevice === 'mobile' && (
            <div className="absolute top-0 inset-x-0 h-6 bg-slate-800 z-50 flex items-center justify-between px-6 text-white text-[10px] select-none font-sans font-medium">
              <span>9:41 AM</span>
              <div className="w-20 h-4 rounded-full bg-black mx-auto absolute left-1/2 -translate-x-1/2 top-1"></div>
              <div className="flex items-center gap-1">
                <span>SIM LTE</span>
                <span className="w-3.5 h-2.5 bg-white rounded-xs"></span>
              </div>
            </div>
          )}

          {/* Device content canvas */}
          <div className={`flex-1 overflow-y-auto relative bg-white ${viewDevice === 'mobile' ? 'pt-6' : ''}`}>
            {/* Heatmap overlay element */}
            {visualMode === 'heatmap' && (
              <div className="absolute inset-0 z-30 pointer-events-none heatmap-overlay animate-pulse duration-1000"></div>
            )}

            {/* Heatmap disclaimer banner */}
            {visualMode === 'heatmap' && (
              <div className="sticky top-0 z-40 bg-red-650 bg-red-600 text-white text-[10px] text-center font-bold py-1 px-4 shadow-sm flex items-center justify-center gap-1.5 pointer-events-auto">
                <Eye className="w-3.5 h-3.5" />
                UX EYE-TRACKING HEATMAP ACTIVE: Simulating user scan patterns. High redness matches standard conversion spots.
              </div>
            )}

            {/* Simulated Live Business Website */}
            <div className="font-sans text-[#2F3438] leading-normal min-h-full flex flex-col bg-[#FAF8F3]">
              
              {/* Site Alert/Guarantee Bar (Micro-copy trust helper) */}
              <div className={`py-2 px-4 ${style.banner} text-white text-center text-xs font-semibold tracking-wide flex items-center justify-center gap-2 overflow-hidden`}>
                <Clock className="w-4 h-4 text-white shrink-0 animate-pulse" />
                <span className="truncate max-w-full">
                  ⚡ NEED SERVICE NOW? {currentNiche.guaranteeText}
                </span>
              </div>

              {/* Company Main Header Navigation */}
              <header className="sticky top-0 bg-[#FAF8F3]/95 backdrop-blur-md shadow-xs border-b border-[#E8E6DF] z-10 px-4 py-3">
                <div className="max-w-6xl mx-auto flex items-center justify-between">
                  {/* Brand Logo and score indicators */}
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg ${style.bg} text-white`}>
                      {currentNiche.id === 'hvac' && <Wind className="w-5 h-5" />}
                      {currentNiche.id === 'plumbing' && <Droplet className="w-5 h-5" />}
                      {currentNiche.id === 'electrical' && <Zap className="w-5 h-5 animate-bounce" />}
                    </div>
                    <div>
                      <span className="font-display font-extrabold text-sm md:text-base text-slate-900 tracking-tight block">
                        {currentNiche.businessName}
                      </span>
                      <div className="text-[10px] text-slate-500 font-semibold flex items-center gap-0.5">
                        <Star className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                        {currentNiche.ratingScore} rated (Google Guarantee)
                      </div>
                    </div>
                  </div>

                  {/* Header action CTA phone link */}
                  <div className="relative">
                    <a 
                      href={`tel:${currentNiche.phoneNumber.replace(/[()-\s]/g, '')}`} 
                      className={`flex items-center gap-1.5 md:gap-2 px-3 py-1.5 rounded-full border-2 ${style.border} ${style.text} font-mono text-xs md:text-sm font-bold bg-white shadow-xs hover:bg-slate-50 transition-all`}
                    >
                      <Phone className="w-3.5 h-3.5 md:w-4 md:h-4 text-red-500 fill-red-500" />
                      <span className="hidden sm:inline">Call Instant:</span> {currentNiche.phoneNumber}
                    </a>
                    {renderHotspot('header-cta')}
                  </div>
                </div>
              </header>

              {/* -------------------------------------- */}
              {/* HOMEPAGE LAYOUT                        */}
              {/* -------------------------------------- */}
              {activePage === 'home' && (
                <div className="flex-1 flex flex-col">
                  
                  {/* Hero Split Layout section */}
                  <section className={`relative px-4 py-8 md:py-14 bg-gradient-to-b ${currentNiche.heroBgClass} overflow-hidden`}>
                    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                      
                      {/* Left Block - Value Prop Copy */}
                      <div className="md:col-span-7 space-y-4 text-left">
                        {/* Rating Star Proof inline elements */}
                        <div className="relative inline-flex items-center gap-1.5 px-3 py-1 bg-white/90 rounded-full border border-slate-200 text-xs text-slate-700 font-medium">
                          <div className="flex gap-0.5 text-amber-400">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star key={s} className="w-3.5 h-3.5 fill-amber-400" />
                            ))}
                          </div>
                          <span><strong>{currentNiche.ratingScore}/5 Stars</strong> from {currentNiche.reviewCount}+ Neighbors</span>
                          {renderHotspot('trust-hero-bar')}
                        </div>

                        <h1 className="text-2xl md:text-4.2xl lg:text-5xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
                          {currentNiche.tagline}
                        </h1>

                        <p className="text-xs md:text-sm text-slate-600 leading-relaxed max-w-lg">
                          {currentNiche.valueProp}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 font-semibold pt-2">
                          <div className="flex items-center gap-1.5">
                            <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>100% Upfront Transparent pricing</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>Emergency 24/7 same-day service</span>
                          </div>
                        </div>
                      </div>

                      {/* Right Block - Action Micro-form */}
                      <div className="md:col-span-5 relative">
                        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-lg relative">
                          <div className="mb-4">
                            <span className="inline-block px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-full bg-red-100 text-red-650 text-red-600 mb-1">
                              ⚡ Book Repair Online
                            </span>
                            <h3 className="font-display font-extrabold text-sm text-slate-900">
                              Secure Your Guaranteed Spot
                            </h3>
                            <p className="text-[10px] text-slate-500 mt-0.5">
                              Our licensed technicians are in your local neighborhood right now.
                            </p>
                          </div>

                          <form onSubmit={handleHeroSubmit} className="space-y-3">
                            <div>
                              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                                1. What Service Do You Need?
                              </label>
                              <select 
                                value={formService} 
                                onChange={(e) => setFormService(e.target.value)}
                                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-205 border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-medium"
                              >
                                {currentNiche.featuredServices.map((service) => (
                                  <option key={service.id} value={service.title}>{service.title}</option>
                                ))}
                              </select>
                            </div>

                            <div>
                              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                                2. Confirm Location Zip Code
                              </label>
                              <div className="relative">
                                <input 
                                  type="text" 
                                  placeholder="e.g. 90210" 
                                  value={formZip}
                                  onChange={(e) => setFormZip(e.target.value.replace(/\D/g, '').slice(0, 5))}
                                  required
                                  className="w-full text-xs p-2.5 pl-8 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-mono font-medium"
                                />
                                <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-3" />
                              </div>
                            </div>

                            <button 
                              type="submit" 
                              className={`w-full py-2.5 px-4 rounded-lg text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1 ${style.bg} ${style.hover} transition-all shadow-sm`}
                              id="hero-submit-cta"
                            >
                              Get Instant Quote Details
                              <ArrowRight className="w-4 h-4" />
                            </button>

                            <p className="text-[10px] text-slate-500 text-center flex items-center justify-center gap-1">
                              <Lock className="w-3 h-3 text-emerald-500" />
                              We respect your privacy. Safe & Secure encryption.
                            </p>
                          </form>
                          {renderHotspot('hero-ctr-form')}
                        </div>
                      </div>

                    </div>
                  </section>

                  {/* Trust Signals and Badges Hero Bar */}
                  <section className="bg-slate-900 text-white py-6 px-4">
                    <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-around items-center gap-4 text-center md:text-left">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-white/5 text-blue-400">
                          <ShieldCheck className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold font-display uppercase tracking-wider text-slate-400">Licensed & Insured</h4>
                          <p className="text-[10px] text-slate-300">100% compliant local specialists</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-white/5 text-blue-400">
                          <Smile className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold font-display uppercase tracking-wider text-slate-400">Clean Tech Promise</h4>
                          <p className="text-[10px] text-slate-300">We wear boot covers inside or it's free</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-white/5 text-blue-400">
                          <ThumbsUp className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold font-display uppercase tracking-wider text-slate-400">Double Guarantee</h4>
                          <p className="text-[10px] text-slate-300">2-Year warranty on parts & labor</p>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* -------------------------------------- */}
                  {/* FEATURED SERVICES                      */}
                  {/* -------------------------------------- */}
                  <section className="px-4 py-8 max-w-4xl mx-auto space-y-6">
                    <div className="text-center space-y-1">
                      <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                        Reliable Home Resolutions
                      </span>
                      <h2 className="text-xl md:text-2xl font-display font-extrabold text-slate-900">
                        Our Precision Services
                      </h2>
                      <p className="text-xs text-slate-500 max-w-md mx-auto">
                        Flat pricing starting points. No hidden repair fees or emergency premium surcharges.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      {currentNiche.featuredServices.map((service) => {
                        const IconComponent = IconMap[service.iconName] || Wind;
                        return (
                          <div 
                            key={service.id} 
                            className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs hover:border-slate-350 hover:shadow-md transition-all flex flex-col justify-between group"
                          >
                            <div className="space-y-3">
                              <div className={`p-2.5 rounded-lg w-fit ${style.bgLight} ${style.text}`}>
                                <IconComponent className="w-5 h-5" />
                              </div>
                              <h3 className="font-display font-bold text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                                {service.title}
                              </h3>
                              <p className="text-[11px] text-slate-500 leading-normal">
                                {service.description}
                              </p>
                              
                              <div className="border-t border-slate-100 pt-3">
                                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block mb-1.5">
                                  Includes:
                                </span>
                                <ul className="space-y-1 text-[10px] text-slate-650 text-slate-605">
                                  {service.benefits.map((benefit, idx) => (
                                    <li key={idx} className="flex items-start gap-1 leading-normal">
                                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1 shrink-0"></span>
                                      <span>{benefit}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                              <div>
                                <span className="text-[9px] text-slate-450 block uppercase tracking-wider font-bold">Starts From:</span>
                                <span className="text-sm font-bold text-slate-900 font-mono">
                                  ${service.priceStart}
                                </span>
                              </div>
                              <button 
                                onClick={() => {
                                  setFormService(service.title);
                                  setFormStep(2);
                                  onPageChange('contact');
                                }}
                                className={`px-3 py-1 rounded bg-slate-100 group-hover:${style.bg} group-hover:text-white text-[10px] font-bold text-slate-700 transition-all`}
                              >
                                Book Now
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  {/* -------------------------------------- */}
                  {/* HOMEPAGE VALUE CALCULATOR (CRO TOOL)   */}
                  {/* -------------------------------------- */}
                  <section className="px-4 py-8 bg-slate-900 text-white">
                    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                      
                      <div className="md:col-span-5 space-y-3 text-left">
                        <span className="px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-full bg-slate-800 text-blue-400 inline-block">
                          💸 Dynamic Price Estimator
                        </span>
                        <h3 className="font-display font-extrabold text-xl text-white tracking-tight">
                          Estimate Diagnostics Instantly
                        </h3>
                        <p className="text-xs text-slate-400 leading-normal">
                          We believe in full financial upfront honesty. Select your criteria to calculate a precise price baseline in 5 seconds.
                        </p>
                        <div className="bg-slate-800 p-3 rounded-lg border border-slate-700 text-[11px] text-slate-300">
                          <strong>Note:</strong> Final written estimates will be provided on-site from technicians prior to performing repairs.
                        </div>
                      </div>

                      <div className="md:col-span-7 bg-slate-800 border border-slate-700 rounded-2xl p-5 space-y-4 text-left">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                              Home Size (Sq Ft)
                            </label>
                            <input 
                              type="number" 
                              min="500" 
                              max="10000"
                              value={homeSize}
                              onChange={(e) => setHomeSize(Number(e.target.value))}
                              className="w-full text-xs p-2 bg-slate-700 border border-slate-600 rounded-lg text-white font-mono focus:outline-hidden"
                            />
                            <input 
                              type="range" 
                              min="800" 
                              max="4000" 
                              step="100"
                              value={homeSize}
                              onChange={(e) => setHomeSize(Number(e.target.value))}
                              className="w-full h-1 bg-slate-600 rounded-lg cursor-pointer accent-blue-500 mt-2"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                              Select Service Type
                            </label>
                            <select 
                              value={estimatorService}
                              onChange={(e) => setEstimatorService(e.target.value)}
                              className="w-full text-xs p-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-hidden"
                            >
                              {currentNiche.featuredServices.map(s => (
                                <option key={s.id} value={s.title}>{s.title}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/40">
                          <div className="flex items-center gap-1.5">
                            <input 
                              type="checkbox" 
                              id="isEmergencyInput"
                              checked={isEmergency}
                              onChange={(e) => setIsEmergency(e.target.checked)}
                              className="rounded border-slate-600 bg-slate-700 text-blue-500 focus:ring-0 w-3.5 h-3.5"
                            />
                            <label htmlFor="isEmergencyInput" className="text-xs text-slate-300 font-medium cursor-pointer">
                              ⚠️ Request Same-day Emergency dispatch (+$95 Fee)
                            </label>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-700 flex justify-between items-center bg-slate-905 p-3 rounded-xl">
                          <div>
                            <span className="text-[10px] uppercase font-bold text-slate-400 block">Baseline Fair Budget Check:</span>
                            <span className="text-2xl font-black text-emerald-400 font-mono">
                              ${estimatedCost}
                            </span>
                          </div>
                          <button
                            onClick={() => {
                              setFormZip('90210');
                              setFormService(estimatorService);
                              setFormStep(3);
                              onPageChange('contact');
                            }}
                            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-white ${style.bg} ${style.hover}`}
                          >
                            Lock Clean Price
                          </button>
                        </div>
                      </div>

                    </div>
                  </section>

                  {/* Trust FAQ section block */}
                  <section className="px-4 py-8 max-w-4xl mx-auto text-left space-y-4">
                    <h3 className="font-display font-extrabold text-lg text-slate-900 text-center">
                      Guaranteed Answers To Pre-service Doubts
                    </h3>
                    <div className="space-y-2.5">
                      {currentNiche.faqs.map((faq, idx) => (
                        <div 
                          key={idx} 
                          className="border border-slate-205 border-slate-200 rounded-lg bg-white overflow-hidden transition-all"
                        >
                          <button
                            onClick={() => setActiveFAQ(activeFAQ === idx ? null : idx)}
                            className="w-full text-left px-4 py-3 flex items-center justify-between text-xs md:text-sm font-semibold text-slate-800 bg-slate-55 bg-slate-50/50 hover:bg-slate-50"
                          >
                            <span>{faq.question}</span>
                            <span className="text-lg text-slate-400">{activeFAQ === idx ? '−' : '+'}</span>
                          </button>
                          {activeFAQ === idx && (
                            <div className="p-4 bg-white border-t border-slate-100 text-xs text-slate-600 leading-relaxed font-normal">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>

                </div>
              )}

              {/* -------------------------------------- */}
              {/* SERVICE DETAIL PAGE LAYOUT             */}
              {/* -------------------------------------- */}
              {activePage === 'service' && (
                <div className="flex-1 flex flex-col text-left">
                  
                  {/* Service Headers */}
                  <div className="px-4 py-8 bg-slate-900 text-white min-h-[160px] flex items-center justify-start text-left relative overflow-hidden">
                    <div className="max-w-4xl mx-auto w-full relative z-10 space-y-2">
                      <span className="px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded bg-white/10 text-blue-400 inline-block font-mono">
                        Elite Diagnostics & Craftsmanship
                      </span>
                      <h1 className="text-2xl md:text-3xl font-display font-black tracking-tight">
                        Precision Local Service Quality Specifications
                      </h1>
                      <p className="text-xs text-slate-350 text-slate-300 max-w-xl">
                        Unbeatable local domestic system engineers at your disposal. Upfront pricing matrices and verified neighbor reviews in your area.
                      </p>
                    </div>
                  </div>

                  {/* Inside Service Details */}
                  <div className="max-w-4xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                    
                    {/* Left Column Content - Specifications & Slider */}
                    <div className="md:col-span-7 space-y-6">
                      
                      {/* Interactive Before & After comparison tool */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-end">
                          <div>
                            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 font-mono">Interactive Proof</span>
                            <h3 className="font-display font-extrabold text-sm text-slate-900">Before & After Craft Showcase</h3>
                          </div>
                          <span className="text-[10px] text-slate-500 font-medium">Scrub with slider</span>
                        </div>

                        {/* Sliding Container element */}
                        <div className="relative h-64 rounded-2xl overflow-hidden shadow-md border border-slate-200 select-none bg-slate-800">
                          {/* After picture (Clean optimized installation) */}
                          <div className="absolute inset-0 bg-emerald-900 bg-linear-to-tr from-teal-950 to-emerald-900 flex flex-col items-center justify-center p-6 text-center text-white">
                            <CheckCircle className="w-12 h-12 text-emerald-400 mb-2 animate-pulse" />
                            <h4 className="font-display font-bold text-base">Apex Complete System Renewal</h4>
                            <p className="text-xs text-slate-300 max-w-xs mt-1 leading-normal">
                              Perfect insulation, tidy copper piping, complete debris removal, safe digital safety checks, energy efficiency boosted by 28%.
                            </p>
                            <span className="absolute bottom-3 right-3 px-2 py-0.5 text-[9px] font-bold bg-emerald-500 rounded text-slate-900 uppercase">
                              AFTER APEX
                            </span>
                          </div>

                          {/* Before picture (Corroded, unsafe) */}
                          <div 
                            className="absolute inset-y-0 left-0 bg-red-950 bg-linear-to-tr from-orange-950 to-red-950 flex flex-col items-center justify-center p-6 text-center text-white overflow-hidden border-r-2 border-white pointer-events-none"
                            style={{ width: `${sliderVal}%` }}
                          >
                            <div className="min-w-[280px] flex flex-col items-center justify-center">
                              <ShieldAlert className="w-12 h-12 text-red-400 mb-2" />
                              <h4 className="font-display font-bold text-base text-red-300">Outdated, Leaky & Damaged</h4>
                              <p className="text-xs text-slate-400 max-w-xs mt-1 leading-normal">
                                Damaged safety traps, dangerous minor gas/water leaks, energy overcharges, sudden freezing risks.
                              </p>
                              <span className="absolute bottom-3 left-3 px-2 py-0.5 text-[9px] font-bold bg-red-650 bg-red-600 rounded text-white uppercase">
                                TYPICAL BEFORE
                              </span>
                            </div>
                          </div>

                          {/* Invisible HTML range for scrub tracking */}
                          <input 
                            type="range" 
                            min="0" 
                            max="100" 
                            value={sliderVal}
                            onChange={(e) => setSliderVal(Number(e.target.value))}
                            className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-15"
                          />
                          {renderHotspot('slider-interactive')}
                        </div>
                        <div className="flex justify-between text-[11px] text-slate-400 font-semibold font-mono">
                          <span>← DRAG FOR BEFORE</span>
                          <span>DRAG FOR AFTER →</span>
                        </div>
                      </div>

                      {/* Explicit Quality Process list items */}
                      <div className="space-y-3">
                        <h3 className="font-display font-bold text-sm text-slate-900">
                          Why Local Customers Refuse Anyone Else:
                        </h3>
                        <div className="space-y-2">
                          <div className="p-3 bg-white border border-slate-205 border-slate-200 rounded-xl flex gap-3 text-left">
                            <span className="text-xl">🏆</span>
                            <div>
                              <h4 className="text-xs font-bold text-slate-800">Double Verified Safety Seals</h4>
                              <p className="text-[11px] text-slate-600">We don't leave until a dual senior technician examines pressure safety traps and combustion gas levels to ensure safe domestic function.</p>
                            </div>
                          </div>

                          <div className="p-3 bg-white border border-slate-205 border-slate-200 rounded-xl flex gap-3 text-left">
                            <span className="text-xl">🖨️</span>
                            <div>
                              <h4 className="text-xs font-bold text-slate-800">On-Spot Direct Energy Scoring</h4>
                              <p className="text-[11px] text-slate-605 text-slate-600">Every project diagnostic lists direct thermal readings to guide where your vents are losing thermal cash.</p>
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>

                    {/* Right Column Content - High conversion pricing & booking card */}
                    <div className="md:col-span-5 relative">
                      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-lg space-y-4">
                        <div className="border-b border-slate-100 pb-3" id="price-card">
                          <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full uppercase">
                            No Hidden Fees Matrix
                          </span>
                          <h3 className="font-display font-black text-slate-900 text-sm mt-1.5">
                            Standard Flat Diagnostic Fee
                          </h3>
                          <div className="flex items-baseline gap-1 mt-1">
                            <span className="text-3xl font-black font-mono text-slate-905 text-slate-900">$89</span>
                            <span className="text-xs text-slate-500 font-medium">Fully refundable upon repair</span>
                          </div>
                          {renderHotspot('price-card')}
                        </div>

                        <ul className="space-y-2.5 text-xs text-slate-605">
                          <li className="flex items-start gap-1.5 leading-normal">
                            <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>Full physical diagnostic inspection by licensed technician</span>
                          </li>
                          <li className="flex items-start gap-1.5 leading-normal">
                            <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>Printed report of itemized solutions & fixed rates before work</span>
                          </li>
                          <li className="flex items-start gap-1.5 leading-normal">
                            <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>If we do code repairs today, the $89 diagnostic fee is **FREE**</span>
                          </li>
                        </ul>

                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-[10px] text-slate-600 leading-normal flex items-start gap-2">
                          <Smile className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          <span><strong>Aesthetic Guarantee:</strong> If we track any grease onto your clean carpets, we cover a full external carpets wash coupon.</span>
                        </div>

                        <button
                          onClick={() => {
                            setFormStep(1);
                            onPageChange('contact');
                          }}
                          className={`w-full py-3 rounded-lg text-white font-extrabold text-xs uppercase tracking-wider ${style.bg} ${style.hover} transition-all shadow-sm block text-center`}
                        >
                          Book $89 Diagnostic Dispatch
                        </button>

                        <div className="text-center">
                          <span className="text-[10px] text-slate-400 font-mono flex items-center justify-center gap-1">
                            🔒 SSL Encrypted Lead Routing
                          </span>
                        </div>
                      </div>
                    </div>

                  </div>

                </div>
              )}

              {/* -------------------------------------- */}
              {/* CONTACT & MULTI-STEP LEAD PAGE LAYOUT */}
              {/* -------------------------------------- */}
              {activePage === 'contact' && (
                <div className="flex-1 flex flex-col items-center p-4 py-8 max-w-xl mx-auto w-full">
                  
                  {/* Lead Generation Progress Bar */}
                  <div className="w-full space-y-2 mb-6" id="multistep-form">
                    <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">
                      <span>Instant Dispatch Setup</span>
                      <span>Step {formStep} of 4</span>
                    </div>

                    <div className="w-full h-1.5 bg-slate-205 bg-slate-200 rounded-full overflow-hidden flex gap-1">
                      <div className={`h-full rounded-full transition-all duration-300 ${formStep >= 1 ? style.bg : 'bg-slate-200'}`} style={{ width: '25%' }}></div>
                      <div className={`h-full rounded-full transition-all duration-300 ${formStep >= 2 ? style.bg : 'bg-slate-200'}`} style={{ width: '25%' }}></div>
                      <div className={`h-full rounded-full transition-all duration-300 ${formStep >= 3 ? style.bg : 'bg-slate-200'}`} style={{ width: '25%' }}></div>
                      <div className={`h-full rounded-full transition-all duration-300 ${formStep >= 4 ? style.bg : 'bg-slate-200'}`} style={{ width: '25%' }}></div>
                    </div>
                    {renderHotspot('multistep-form')}
                  </div>

                  {/* Dynamic Form Content */}
                  <div className="w-full bg-white border border-slate-200 p-6 rounded-2xl shadow-xl text-left relative min-h-[300px] flex flex-col justify-between">
                    
                    {/* STEP 1: Select service and urgency */}
                    {formStep === 1 && (
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-display font-extrabold text-base text-slate-900">
                            What can we resolve for you today?
                          </h3>
                          <p className="text-xs text-slate-500 mt-1">
                            Choose your required service to calculate initial dispatch routes.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 gap-2">
                          {currentNiche.featuredServices.map((service) => (
                            <button
                              key={service.id}
                              onClick={() => {
                                setFormService(service.title);
                                setFormStep(2);
                              }}
                              className="w-full p-3.5 border border-slate-200 rounded-xl text-left hover:border-blue-500 hover:bg-blue-50/10 transition-all flex items-center justify-between group"
                            >
                              <div>
                                <span className="text-xs font-bold text-slate-800 tracking-tight block">
                                  {service.title}
                                </span>
                                <span className="text-[10px] text-slate-500 block">
                                  Price starts: ${service.priceStart} ( refundable )
                                </span>
                              </div>
                              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-transform group-hover:translate-x-1" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* STEP 2: Address zip eligibility */}
                    {formStep === 2 && (
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-display font-extrabold text-base text-slate-900">
                            Confirm ZIP eligibility code
                          </h3>
                          <p className="text-xs text-slate-500 mt-1">
                            We dispatch active repair emergency trucks in strict territories. Let's make sure we serve you.
                          </p>
                        </div>

                        <div className="space-y-4 pt-1">
                          <div className="relative">
                            <input 
                              type="text" 
                              placeholder="Enter 5-digit ZIP code (e.g. 90210)" 
                              value={formZip}
                              onChange={(e) => setFormZip(e.target.value.replace(/\D/g, '').slice(0, 5))}
                              className="w-full p-4 pl-11 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-mono font-medium text-sm text-slate-900"
                            />
                            <MapPin className="w-5 h-5 text-slate-400 absolute left-4 top-4.5" />
                          </div>

                          {formZip.length === 5 ? (
                            <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl flex items-start gap-2 text-emerald-800 text-xs">
                              <CheckCircle className="w-4 h-4 shrink-0 text-emerald-500 mt-0.5" />
                              <div>
                                <strong>✓ Coverage Eligible Zone!</strong> our nearest service standby unit is located just **4.8 miles away** in ZIP {formZip}.
                              </div>
                            </div>
                          ) : (
                            <div className="p-3 bg-slate-50 rounded-xl text-[11px] text-slate-500">
                              Please enter a 5-digit numeric postcode to match our physical route tracking.
                            </div>
                          )}
                        </div>

                        <div className="flex gap-2 pt-4">
                          <button
                            onClick={() => setFormStep(1)}
                            className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 rounded bg-slate-100 hover:bg-slate-200"
                          >
                            Back
                          </button>
                          <button
                            onClick={() => {
                              if (formZip.length === 5) setFormStep(3);
                            }}
                            disabled={formZip.length < 5}
                            className={`flex-1 py-2 px-4 rounded font-bold text-xs uppercase text-center text-white ${style.bg} ${style.hover} disabled:opacity-50`}
                          >
                            Next: Finalize Contact
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 3: Personal details form */}
                    {formStep === 3 && (
                      <form onSubmit={handleWizardSubmit} className="space-y-4">
                        <div>
                          <h3 className="font-display font-extrabold text-base text-slate-900">
                            Almost Done! Who should we contact?
                          </h3>
                          <p className="text-xs text-slate-500 mt-1">
                            Enter details. A certified supervisor will call back in **15 minutes** to confirm details.
                          </p>
                        </div>

                        <div className="space-y-3 pt-1">
                          <div className="grid grid-cols-2 gap-2.5">
                            <div>
                              <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Full Name</label>
                              <input 
                                type="text"
                                placeholder="Your Name"
                                required
                                value={formName}
                                onChange={(e) => setFormName(e.target.value)}
                                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-201 border-slate-205 border-slate-200 rounded-lg text-slate-900"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Direct Phone</label>
                              <input 
                                type="tel"
                                placeholder="(555) 000-0000"
                                required
                                value={formPhone}
                                onChange={(e) => setFormPhone(e.target.value)}
                                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-205 border-slate-200 rounded-lg text-slate-900 font-mono"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">E-mail Address</label>
                            <input 
                              type="email"
                              placeholder="name@gmail.com"
                              required
                              value={formEmail}
                              onChange={(e) => setFormEmail(e.target.value)}
                              className="w-full text-xs p-2.5 bg-slate-50 border border-slate-205 border-slate-200 rounded-lg text-slate-900"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Specific Issue/Notes (Optional)</label>
                            <textarea 
                              placeholder="e.g. Compressor unit has complete fan shutoff..."
                              value={formMessage}
                              onChange={(e) => setFormMessage(e.target.value)}
                              className="w-full text-xs p-2.5 bg-slate-50 border border-slate-205 border-slate-200 rounded-lg text-slate-900 h-16 resize-none"
                            />
                          </div>
                        </div>

                        <div className="pt-2 border-t border-slate-100 flex items-center gap-2 justify-between">
                          <button
                            type="button"
                            onClick={() => setFormStep(2)}
                            className="px-3.5 py-2 text-xs font-semibold text-slate-550 text-slate-500 hover:text-slate-850 rounded hover:bg-slate-50"
                          >
                            Back
                          </button>
                          
                          <div className="flex-1 text-right">
                            <button
                              type="submit"
                              className={`py-2.5 px-5 select-none rounded text-white font-bold text-xs uppercase tracking-wider ${style.bg} ${style.hover}`}
                              id="lead-submit-wizard"
                            >
                              Confirm Instant Booking Spot
                            </button>
                          </div>
                        </div>

                        <div className="pt-1.5 text-center flex items-center justify-center gap-1.5 text-[10px] text-slate-500 text-slate-450 border-t border-slate-55" id="privacy-seal-id">
                          <Lock className="w-3 h-3 text-emerald-500" />
                          <span>We protect your personal data with HIPAA-level encryptions. No spam, ever.</span>
                          {renderHotspot('privacy-seal-id')}
                        </div>
                      </form>
                    )}

                    {/* STEP 4: Success state */}
                    {formStep === 4 && (
                      <div className="space-y-4 py-4 text-center select-all">
                        <div className="w-16 h-16 bg-emerald-50 border border-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-sm">
                          <CheckCircle className="w-9 h-9" />
                        </div>
                        
                        <div className="space-y-1">
                          <h3 className="font-display font-extrabold text-base text-slate-900">
                            🎉 Diagnostic Slot Booked!
                          </h3>
                          <p className="text-xs text-slate-500 leading-normal px-2">
                            Thanks, <strong>{formName}</strong>. Our nearest agent in {formZip || 'your ZIP code'} is reviewing your diagnostics query for **{formService || 'Standard Repair'}**.
                          </p>
                        </div>

                        <div className="p-3 bg-slate-50 rounded-xl text-left border border-slate-100 space-y-1.5 max-w-sm mx-auto">
                          <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                            <Clock className="w-3.5 h-3.5 text-emerald-500" />
                            <span>Dispatch Log status:</span>
                          </div>
                          <p className="text-[11px] text-slate-650 leading-relaxed font-semibold">
                            ☎️ Standby Supervisor will dial **{formPhone}** within **15 minutes** to schedule a specific arrival window.
                          </p>
                        </div>

                        <button
                          onClick={resetWizardState}
                          className="px-4 py-1.5 text-[11px] font-semibold text-blue-600 hover:text-blue-800 hover:underline"
                        >
                          Book another service
                        </button>
                      </div>
                    )}

                  </div>

                  {/* Guaranteed Trust Element Column */}
                  <div className="w-full mt-6 grid grid-cols-2 gap-3 text-slate-600">
                    <div className="p-3 bg-white border border-slate-200 rounded-xl text-left space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                        <ShieldCheck className="w-4 h-4 text-emerald-500" />
                        <span>Security Verified</span>
                      </div>
                      <p className="text-[10px] text-slate-500">256-bit Secure Sockets Shield active.</p>
                    </div>

                    <div className="p-3 bg-white border border-slate-200 rounded-xl text-left space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                        <Clock className="w-4 h-4 text-blue-500" />
                        <span>Fast Response</span>
                      </div>
                      <p className="text-[10px] text-slate-500">Typical response is beneath 12 mins.</p>
                    </div>
                  </div>

                </div>
              )}

              {/* -------------------------------------- */}
              {/* FOOTER SECTION                         */}
              {/* -------------------------------------- */}
              <footer className="mt-auto py-6 px-4 bg-slate-900 border-t border-slate-800 text-slate-400 text-[11px] text-center space-y-3 select-none">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
                  <p>© 2026 {currentNiche.businessName}. All rights and guarantees fully reserved.</p>
                  <p className="font-mono text-[10px] text-slate-505 text-slate-500">
                    Emergency Call Line: <strong className="text-white">{currentNiche.phoneNumber}</strong>
                  </p>
                </div>
              </footer>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
