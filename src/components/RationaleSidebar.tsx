import React, { useState } from 'react';
import { 
  TrendingUp, 
  FileText, 
  Database, 
  Zap, 
  CheckCircle, 
  ShieldCheck, 
  AlertTriangle,
  Heart,
  Sparkles,
  RefreshCw,
  Clock,
  ThumbsUp,
  Award
} from 'lucide-react';
import { NicheConfig, LeadSubmission, ActivePage, NicheId } from '../types';

interface RationaleSidebarProps {
  currentNiche: NicheConfig;
  activePage: ActivePage;
  leadLog: LeadSubmission[];
  onClearLogs: () => void;
  onSimulatePreFill: () => void;
}

export default function RationaleSidebar({
  currentNiche,
  activePage,
  leadLog,
  onClearLogs,
  onSimulatePreFill
}: RationaleSidebarProps) {
  const [activeTab, setActiveTab] = useState<'diagnostics' | 'rationale' | 'leads'>('diagnostics');

  // Industry industry standards comparison
  const statsMapping: Record<NicheId, { avgC: string; optC: string; bounceTraditional: string; bounceOpt: string; cpl: string }> = {
    hvac: {
      avgC: '4.2%',
      optC: '16.8%',
      bounceTraditional: '54%',
      bounceOpt: '22%',
      cpl: '$28'
    },
    plumbing: {
      avgC: '5.1%',
      optC: '19.4%',
      bounceTraditional: '48%',
      bounceOpt: '18%',
      cpl: '$24'
    },
    electrical: {
      avgC: '3.8%',
      optC: '15.2%',
      bounceTraditional: '51%',
      bounceOpt: '19%',
      cpl: '$32'
    }
  };

  const currentStats = statsMapping[currentNiche.id] || statsMapping.hvac;

  // Render Rationale Content dynamically based on Active Page
  const renderDesignRationale = () => {
    switch (activePage) {
      case 'home':
        return (
          <div className="space-y-5">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <h4 className="font-display font-semibold text-slate-800 text-sm flex items-center gap-1.5 mb-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                The 2-Second Value Proposition rule
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Local repair customers browse under pressure. 
                Instead of abstract marketing slogans, we state the service, speed, and trust guarantee <strong>above the fold</strong>: <span className="italic">"Unbeatable home temperature within 2 hours."</span> This immediately relieves urgency and lowers bounce rates by over 50%.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <h4 className="font-display font-semibold text-slate-800 text-sm flex items-center gap-1.5 mb-2">
                <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                Anxiety De-escalation & Zero-Risk Trust Bars
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                By introducing star ratings right under the title, we transfer the credibility of 3rd party reviews (Google, Yelp) to the brand instantly. The customized <strong>"Diagnostic Fee Refund"</strong> guarantee preemptively disarms cost anxiety.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <h4 className="font-display font-semibold text-slate-800 text-sm flex items-center gap-1.5 mb-2">
                <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                Action-Driving Hero Micro-Forms
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Standard landing pages use static "Contact Us" links. Our template has a smart 2-option micro-form triggering action momentum. Users are 85% more likely to enter a zip code than a full personal details form at first glance.
              </p>
            </div>
          </div>
        );
      case 'service':
        return (
          <div className="space-y-5">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <h4 className="font-display font-semibold text-slate-800 text-sm flex items-center gap-1.5 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                Anti-Anxiety Flat Pricing Structures
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Price transparency is a primary driver of trust. Proposing a clear budget starting point (e.g., <span className="font-mono">$89 Diagnostic</span>) coupled with standard itemized limits completely eliminates fears of overpaying.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <h4 className="font-display font-semibold text-slate-800 text-sm flex items-center gap-1.5 mb-2">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                Before & After Visual Interaction
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Humans process visual evidence 60,000x faster than written descriptions. The interactive sliding comparison element acts as incontrovertible proof of competence and system order.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <h4 className="font-display font-semibold text-slate-800 text-sm flex items-center gap-1.5 mb-2">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                Bullet-Point Benefit Reinforcements
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Rather than writing bulky paragraphs, services are structured with explicit bullets: <strong>Licensed specialists</strong>, <strong>Parts warranty</strong>, and <strong>No mess guarantees</strong>. This matches the skimming patterns of high-converting visitors.
              </p>
            </div>
          </div>
        );
      case 'contact':
        return (
          <div className="space-y-5">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <h4 className="font-display font-semibold text-slate-800 text-sm flex items-center gap-1.5 mb-2">
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                Endowed-Progress Multi-Step Wizard
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Asking for phone, name, email, and address simultaneously creates severe psychological friction. By breaking components into easy single-choice selection screens, the user gains a physical sense of completion.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <h4 className="font-display font-semibold text-slate-800 text-sm flex items-center gap-1.5 mb-2">
                <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                Sub-Button Privacy Assurances
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Users worry about spam and telemarketing tricks. Displaying an explicit, humbler disclaimer (<span className="italic">"We respect your inbox — zero spam, ever"</span>) instantly stabilizes doubt.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <h4 className="font-display font-semibold text-slate-800 text-sm flex items-center gap-1.5 mb-2">
                <span className="w-2 h-2 rounded-full bg-pink-500"></span>
                Urgent Response Time Guarantees
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Stating exactly <strong>when</strong> the technician will reply (e.g., <span className="font-mono">15-minute callback guaranteed</span>) keeps leads on the hook and stops them from navigating away to search for competitors.
              </p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full lg:w-96 flex-shrink-0 bg-[#FCFAF5] border-r border-[#E8E6DF] flex flex-col h-full overflow-hidden shadow-sm">
      {/* Sidebar Header */}
      <div className="p-5 border-b border-[#E8E6DF] bg-[#F3F1EA]">
        <div className="flex items-center gap-2 mb-1.5">
          <div className="p-1.5 rounded-lg bg-[#4E5E4A] text-[#FCFAF5]">
            <Zap className="w-5 h-5 animate-pulse" />
          </div>
          <h2 className="text-lg font-display font-medium text-[#2F3438] tracking-tight">CRO Insight Center</h2>
        </div>
        <p className="text-xs text-stone-605 text-stone-600">
          Analyze conversion stats, read cognitive rationales, and simulate real-time performance logging.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#E8E6DF] text-xs font-semibold bg-[#FCFAF5]">
        <button
          onClick={() => setActiveTab('diagnostics')}
          className={`flex-1 py-3 text-center border-b-2 transition-colors flex items-center justify-center gap-1.5 ${
            activeTab === 'diagnostics' 
              ? 'border-[#4E5E4A] text-[#4E5E4A] bg-[#4E5E4A]/5' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
          id="btn-tab-diagnostics"
        >
          <TrendingUp className="w-3.5 h-3.5" />
          Analytics
        </button>
        <button
          onClick={() => setActiveTab('rationale')}
          className={`flex-1 py-3 text-center border-b-2 transition-colors flex items-center justify-center gap-1.5 ${
            activeTab === 'rationale' 
              ? 'border-[#4E5E4A] text-[#4E5E4A] bg-[#4E5E4A]/5' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
          id="btn-tab-rationale"
        >
          <FileText className="w-3.5 h-3.5" />
          Rationale
        </button>
        <button
          onClick={() => setActiveTab('leads')}
          className={`flex-1 py-3 text-center border-b-2 transition-colors flex items-center justify-center gap-1.5 relative ${
            activeTab === 'leads' 
              ? 'border-[#4E5E4A] text-[#4E5E4A] bg-[#4E5E4A]/5' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
          id="btn-tab-leads"
        >
          <Database className="w-3.5 h-3.5" />
          Lead Log
          {leadLog.length > 0 && (
            <span className="absolute right-2 top-2 w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
          )}
        </button>
      </div>

      {/* Tab Panels */}
      <div className="flex-1 overflow-y-auto p-5">
        {/* DIAGNOSTICS */}
        {activeTab === 'diagnostics' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Live Platform Performance</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-[#EAF0EB] rounded-xl border border-[#A1B29F]/30">
                  <div className="text-xs text-stone-600 mb-0.5">Optimized Version</div>
                  <div className="text-xl font-display font-medium text-[#4E5E4A] font-mono">{currentStats.optC}</div>
                  <div className="text-[10px] text-emerald-700 mt-1 font-semibold flex items-center gap-0.5">
                    ↑ 4.5x Standard
                  </div>
                </div>
                <div className="p-3 bg-[#FCFAF5]/50 rounded-xl border border-[#E8E6DF]">
                  <div className="text-xs text-stone-500 mb-0.5">Traditional Site</div>
                  <div className="text-xl font-display font-medium text-stone-600 font-mono">{currentStats.avgC}</div>
                  <div className="text-[10px] text-stone-500 mt-1 font-semibold">
                    Industry Average
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Friction & Abandonment</h3>
              <div className="space-y-3">
                {/* Bounce Rate Bar */}
                <div className="p-3.5 border border-slate-100 rounded-xl bg-white space-y-2.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-700">Estimated Visitor Bounce Rate</span>
                    <span className="text-slate-500 font-mono">Lower is better</span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="w-16 text-slate-500 font-mono">Optimized</span>
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: currentStats.bounceOpt }}></div>
                      </div>
                      <span className="w-10 text-right font-medium text-emerald-600 font-mono">{currentStats.bounceOpt}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="w-16 text-slate-500 font-mono">Standard</span>
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-red-400 rounded-full" style={{ width: currentStats.bounceTraditional }}></div>
                      </div>
                      <span className="w-10 text-right font-medium text-red-500 font-mono">{currentStats.bounceTraditional}</span>
                    </div>
                  </div>
                </div>

                {/* Estimate Cost Per Lead Offset */}
                <div className="p-3.5 border border-slate-100 rounded-xl bg-slate-50/50 flex gap-3 items-start">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Target Cost Per Lead: {currentStats.cpl}</h4>
                    <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                      By slashing friction points, the cost equivalent of acquiring a warm lead decreases by **63%** against traditional non-optimized landing formats.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Conversion Hotspots</h3>
              <ul className="space-y-2.5 text-xs text-slate-600 font-medium">
                <li className="flex gap-2 items-start p-2 rounded-lg hover:bg-slate-50">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Immediate click feedback & validation anchors reassurance.</span>
                </li>
                <li className="flex gap-2 items-start p-2 rounded-lg hover:bg-slate-50">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Interactive before/after elements reduce aesthetic hesitation.</span>
                </li>
                <li className="flex gap-2 items-start p-2 rounded-lg hover:bg-slate-55 hover:bg-slate-50">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Floating call buttons on sticky navigation capture transient queries.</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* DESIGN RATIONALE DETAILS */}
        {activeTab === 'rationale' && (
          <div className="space-y-5">
            <div className="flex justify-between items-center bg-slate-55 bg-slate-100 p-2.5 rounded-xl">
              <span className="text-xs font-bold text-slate-500 tracking-wider uppercase">Active View Context</span>
              <span className="px-2.5 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded-full bg-blue-600 text-white font-mono">
                {activePage === 'home' ? 'Homepage' : activePage === 'service' ? 'Service Page' : 'Booking Lead Page'}
              </span>
            </div>
            {renderDesignRationale()}
            <div className="pt-4 border-t border-slate-200">
              <h4 className="text-xs font-bold text-slate-450 uppercase text-slate-400 tracking-wider mb-2 flex items-center gap-1.5Packed">
                <Award className="w-4 h-4 text-amber-500" /> UX Architecture Decisions
              </h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Niches change, but fear doesn't. Our core layout focuses on satisfying three distinct cognitive steps: establishing instant trust, revealing concrete visual/price truths, and reducing form step duration.
              </p>
            </div>
          </div>
        )}

        {/* SIMULATED SUBMITTED LEADS LOG */}
        {activeTab === 'leads' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Captured Submissions ({leadLog.length})
              </div>
              <div className="flex gap-2">
                <button
                  onClick={onSimulatePreFill}
                  className="text-[11px] text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1 font-medium"
                  id="btn-prefill-lead"
                >
                  <Sparkles className="w-3 h-3" />
                  Auto-Fill
                </button>
                {leadLog.length > 0 && (
                  <button
                    onClick={onClearLogs}
                    className="text-[11px] text-slate-500 hover:text-red-500 hover:underline"
                    id="btn-clear-leads"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {leadLog.length === 0 ? (
              <div className="p-6 border-2 border-dashed border-slate-200 rounded-2xl text-center space-y-2">
                <Database className="w-8 h-8 text-slate-350 text-slate-400 mx-auto" />
                <p className="text-xs font-semibold text-slate-600">No Warm Leads Captured Yet</p>
                <p className="text-[11px] text-slate-500 leading-normal px-2">
                  Navigate to the Instant Quote Form, fill it out or click **Auto-Fill**, and hit Submit. You will see how our CRM scores the conversion!
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {leadLog.map((lead) => {
                  const scoreColors = 
                    lead.score >= 90 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                    lead.score >= 70 ? 'bg-blue-50 text-blue-700 border-blue-200' :
                    'bg-amber-50 text-amber-700 border-amber-200';

                  return (
                    <div 
                      key={lead.id} 
                      className="p-3.5 rounded-xl border border-slate-200 bg-white shadow-xs space-y-2.5 transition-all hover:border-slate-300"
                    >
                      <div className="flex justify-between items-start gap-1">
                        <div>
                          <h4 className="text-xs font-bold text-slate-800 font-display">{lead.name || 'Anonymous'}</h4>
                          <span className="text-[10px] text-slate-450 text-slate-400 font-mono">
                            {lead.timestamp}
                          </span>
                        </div>
                        <span className={`px-2 py-0.5 text-[10px] font-mono rounded-md border font-bold ${scoreColors}`}>
                          Quality: {lead.score}%
                        </span>
                      </div>

                      <div className="text-[11px] text-slate-600 space-y-1">
                        <div className="flex gap-2 justify-between">
                          <span className="text-slate-450 text-slate-400">Phone:</span>
                          <span className="font-mono">{lead.phone || 'None'}</span>
                        </div>
                        <div className="flex gap-2 justify-between">
                          <span className="text-slate-450 text-slate-400">Email:</span>
                          <span className="font-mono truncate max-w-[150px]">{lead.email || 'None'}</span>
                        </div>
                        <div className="flex gap-2 justify-between">
                          <span className="text-slate-450 text-slate-400">Zip / Service:</span>
                          <span className="font-semibold text-slate-705">
                            {lead.zipCode || 'No Zip'} ({lead.serviceType})
                          </span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-100">
                        <div className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">
                          Conversion Factors:
                        </div>
                        <ul className="space-y-0.5">
                          {lead.feedback.map((item, idx) => (
                            <li key={idx} className="text-[10px] text-slate-600 flex items-center gap-1 leading-normal">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mini CTA footer */}
      <div className="p-4 bg-slate-900 text-white border-t border-slate-800">
        <div className="flex items-center gap-2 mb-1">
          <Clock className="w-4 h-4 text-blue-400" />
          <h4 className="text-xs font-bold font-display tracking-tight">Interactive Conversion Trainer</h4>
        </div>
        <p className="text-[10px] text-slate-400 leading-normal">
          Toggle layouts, switch styles, and watch metrics. Live previews use simulated traffic projections.
        </p>
      </div>
    </div>
  );
}
