import React, { useState } from 'react';
import { 
  NicheId, 
  ActivePage, 
  LeadSubmission, 
  NicheConfig 
} from './types';
import { NICHES } from './data';
import RationaleSidebar from './components/RationaleSidebar';
import NichePreview from './components/NichePreview';
import { 
  Sparkles, 
  HelpCircle, 
  Eye, 
  Monitor, 
  Smartphone, 
  Layers, 
  Flame, 
  Wind, 
  Droplet, 
  Zap, 
  FileText,
  BadgeAlert,
  Terminal,
  Activity,
  Heart
} from 'lucide-react';

export default function App() {
  // Main states
  const [currentNicheId, setCurrentNicheId] = useState<NicheId>('hvac');
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [visualMode, setVisualMode] = useState<'normal' | 'annotated' | 'heatmap'>('annotated');
  const [viewDevice, setViewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [leadLog, setLeadLog] = useState<LeadSubmission[]>([]);
  const [preFilledLead, setPreFilledLead] = useState<Partial<Omit<LeadSubmission, 'id' | 'timestamp'>> | null>(null);

  const currentNiche = NICHES[currentNicheId];

  // Simulated Lead Quality scoring logic
  const handleCaptureLead = (leadDetails: Omit<LeadSubmission, 'id' | 'timestamp' | 'isSimulated' | 'score' | 'feedback'>) => {
    let score = 20; // baseline score for entry initiation
    const feedback: string[] = ['Basic lead details generated'];

    if (leadDetails.zipCode.trim().length === 5) {
      score += 25;
      feedback.push('✓ Valid local ZIP coverage verified (+25%)');
    } else {
      feedback.push('✗ No valid coverage zip detected');
    }

    // Phone validation
    const cleanPhone = leadDetails.phone.replace(/\D/g, '');
    if (cleanPhone.length >= 10) {
      score += 25;
      feedback.push('✓ Valid contact number matched (+25%)');
    } else {
      feedback.push('⚠️ Incomplete phone number pattern');
    }

    // Email validation
    if (leadDetails.email.includes('@') && leadDetails.email.includes('.')) {
      score += 15;
      feedback.push('✓ Authentic email structure cataloged (+15%)');
    }

    // High intent indicators
    if (leadDetails.message && leadDetails.message.trim().length > 15) {
      score += 15;
      feedback.push('✓ High intent explicit description supplied (+15%)');
    }

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    const newSubmission: LeadSubmission = {
      id: Math.random().toString(36).substring(4),
      timestamp,
      nicheId: currentNicheId,
      name: leadDetails.name,
      phone: leadDetails.phone,
      email: leadDetails.email,
      zipCode: leadDetails.zipCode,
      serviceType: leadDetails.serviceType,
      message: leadDetails.message,
      isSimulated: true,
      score,
      feedback
    };

    setLeadLog(prev => [newSubmission, ...prev]);
  };

  // Auto pre-fill tool
  const triggerAutoPrefill = () => {
    const isElectric = currentNicheId === 'electrical';
    const isPlumbing = currentNicheId === 'plumbing';

    setPreFilledLead({
      name: 'Samantha Jenkins',
      phone: '(555) 392-8811',
      email: 'samantha.j@gmail.com',
      zipCode: '90210',
      serviceType: isElectric ? '200-Amp Smart Panel Upgrade' : isPlumbing ? 'Water Heater Installation' : 'Emergency AC Restoration',
      message: 'Experiencing sudden unit failures. Desperately need immediate certified diagnostics.'
    });
  };

  const handleClearLogs = () => {
    setLeadLog([]);
  };

  return (
    <div className="w-full h-screen flex flex-col lg:flex-row bg-slate-100 overflow-hidden text-slate-800 font-sans">
      
      {/* Side Control Panel & Diagnostics Information */}
      <RationaleSidebar
        currentNiche={currentNiche}
        activePage={activePage}
        leadLog={leadLog}
        onClearLogs={handleClearLogs}
        onSimulatePreFill={triggerAutoPrefill}
      />

      {/* Main Preview Frame Workspace */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* Workspace Controls Header */}
        <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shrink-0 select-none">
          
          {/* Logo & Headline */}
          <div className="text-left space-y-0.5">
            <div className="flex items-center gap-1.5">
              <span className="text-base">🛠️</span>
              <h1 className="text-sm md:text-base font-display font-black text-white tracking-tight uppercase">
                LeadFlow CRO Sandbox
              </h1>
            </div>
            <p className="text-[11px] text-slate-400">
              Redesigning Local Service Architecture for Maximum Lead Quality
            </p>
          </div>

          {/* Interactive Core Toolbar Modifiers */}
          <div className="flex flex-wrap items-center gap-2.5">
            
            {/* Niche Choice Dropdown */}
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-slate-400 font-bold uppercase font-mono">Niche:</span>
              <div className="flex bg-slate-800 p-0.5 rounded-lg border border-slate-700 text-xs font-semibold">
                <button
                  onClick={() => setCurrentNicheId('hvac')}
                  className={`px-3 py-1.5 rounded-md flex items-center gap-1 transition-all ${
                    currentNicheId === 'hvac' 
                      ? 'bg-[#B15E3F] text-white font-semibold' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                  id="btn-niche-hvac"
                >
                  <Wind className="w-3.5 h-3.5" />
                  HVAC
                </button>
                <button
                  onClick={() => setCurrentNicheId('plumbing')}
                  className={`px-3 py-1.5 rounded-md flex items-center gap-1 transition-all ${
                    currentNicheId === 'plumbing' 
                      ? 'bg-[#4E5E4A] text-white font-semibold' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                  id="btn-niche-plumbing"
                >
                  <Droplet className="w-3.5 h-3.5" />
                  Plumb
                </button>
                <button
                  onClick={() => setCurrentNicheId('electrical')}
                  className={`px-3 py-1.5 rounded-md flex items-center gap-1 transition-all ${
                    currentNicheId === 'electrical' 
                      ? 'bg-[#D1A153] text-[#1E2124] font-bold' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                  id="btn-niche-electrical"
                >
                  <Zap className="w-3.5 h-3.5" />
                  Elec
                </button>
              </div>
            </div>

            {/* Visual Overlays Toggler */}
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-slate-400 font-bold uppercase font-mono">Overlay:</span>
              <div className="flex bg-slate-800 p-0.5 rounded-lg border border-slate-700 text-xs font-semibold">
                <button
                  onClick={() => {
                    setVisualMode('normal');
                    // close annotation tooltip if visible
                  }}
                  className={`px-2.5 py-1.5 rounded-md flex items-center gap-1 transition-all ${
                    visualMode === 'normal' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Clean interactive business site"
                  id="btn-mode-normal"
                >
                  Clean
                </button>
                <button
                  onClick={() => setVisualMode('annotated')}
                  className={`px-2.5 py-1.5 rounded-md flex items-center gap-1 transition-all ${
                    visualMode === 'annotated' ? 'bg-blue-500/30 text-blue-300 border border-blue-500/20' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Reveal interactive CRO tooltip markers explaining psychological layouts"
                  id="btn-mode-annotated"
                >
                  💡 Tips
                </button>
                <button
                  onClick={() => setVisualMode('heatmap')}
                  className={`px-2.5 py-1.5 rounded-md flex items-center gap-1 transition-all ${
                    visualMode === 'heatmap' ? 'bg-red-500/30 text-rose-300 border border-red-500/20' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Reveal visual user attention simulation map"
                  id="btn-mode-heatmap"
                >
                  🔥 Eye Map
                </button>
              </div>
            </div>

            {/* Device Viewport Toggle */}
            <div className="flex items-center bg-slate-800 p-0.5 rounded-lg border border-slate-700">
              <button
                onClick={() => setViewDevice('desktop')}
                className={`p-1.5 rounded ${viewDevice === 'desktop' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}
                title="Desktop Layout"
                id="btn-device-desktop"
              >
                <Monitor className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewDevice('mobile')}
                className={`p-1.5 rounded ${viewDevice === 'mobile' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}
                title="Mobile Stacked Layout"
                id="btn-device-mobile"
              >
                <Smartphone className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

        {/* Dynamic Client Canvas and device mockup Frame */}
        <NichePreview
          currentNiche={currentNiche}
          activePage={activePage}
          onPageChange={(page) => setActivePage(page)}
          visualMode={visualMode}
          viewDevice={viewDevice}
          onSubmitLead={handleCaptureLead}
          preFilledLead={preFilledLead}
          onClearPreFillDone={() => setPreFilledLead(null)}
        />

      </div>

    </div>
  );
}
