import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, ChevronRight, Phone, Sparkles, ArrowLeft, X, 
  FileSpreadsheet, ShieldCheck, Activity, Eye, 
  MessageSquare, Database, Target, Lock, Zap, HelpCircle, ChevronDown, CheckCircle2, 
  Download, MapPin, TrendingUp, Users, Calendar, 
  FileText, ArrowRight, Printer, BarChart3, 
  Globe, Info, Table2, Calculator, Settings, Code, FileSearch, Layers, Clock, FileType
} from 'lucide-react';
import { INDIAN_STATES, CONTACT_WHATSAPP } from './constants';
import { StateData, ViewState, AssemblyConstituency } from './types';
import { getPoliticalInsight } from './services/geminiService';

// --- Custom Hook for Dynamic SEO ---
const usePageSEO = (view: ViewState, state: StateData | null) => {
  useEffect(() => {
    let title = "VoterListExcel.in | Booth Wise Voter List Data Download 2026";
    let desc = "Download 2026-27 Voter List in Excel. Booth-wise data for Punjab, WB, UP. Perfect for Panna Pramukh & political campaign management. Instant WhatsApp Delivery.";
    let keywords = "voter list excel download, how to convert voter list to excel, pdf to excel voter list, electoral roll data entry, scanned pdf to excel converter, hindi voter list excel, election data cleaning, panna pramukh excel sheet, voter data extraction";

    if (view === 'STATE_VIEW' && state) {
      title = `${state.name} Voter List Excel Download 2026 | Verified Booth Data`;
      desc = `Download official ${state.name} 2026 Voter List in Excel. Accurate booth & ward wise data for ${state.name} elections. Format: CSV/Excel.`;
    } else if (view === 'SIR_2026') {
      title = "SIR 2026 Special Summary Revision | Latest Voter Roll 2026";
      desc = "Track the Special Summary Revision (SIR) 2026 progress across all Indian states.";
    } else if (view === 'FORM20') {
      title = "Form 20 Booth Wise Results Excel | Election Data Analysis";
      desc = "Download Form 20 booth-wise election results in Excel format for all constituencies.";
    } else if (view === 'DATA_CONVERSION') {
      title = "Convert PDF Voter List to Excel | High Precision Extraction";
      desc = "Professional service to convert scanned PDF voter lists into clean, sortable Excel sheets.";
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);
  }, [view, state]);
};

// --- Components ---

const Badge = ({ children, variant = 'blue', className = "" }: { children?: React.ReactNode, variant?: 'blue' | 'green' | 'amber' | 'slate' | 'whatsapp' | 'red' | 'purple' | 'orange', className?: string }) => {
  const styles = {
    blue: 'bg-blue-50 text-blue-700 border-blue-200',
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    whatsapp: 'bg-green-50 text-green-700 border-green-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    orange: 'bg-orange-50 text-orange-700 border-orange-200',
    slate: 'bg-slate-100 text-slate-600 border-slate-200',
    red: 'bg-red-50 text-red-700 border-red-200',
    purple: 'bg-purple-50 text-purple-700 border-purple-200',
  };
  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-widest ${styles[variant]} inline-flex items-center gap-1 ${className}`}>
      {children}
    </span>
  );
};

const PremiumLogo = () => (
  <div className="flex items-center gap-2 group cursor-pointer">
    <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white shadow-md group-hover:bg-orange-600 transition-colors">
      <Database className="w-4 h-4" />
    </div>
    <div className="flex flex-col">
      <h1 className="text-base font-black tracking-tighter text-slate-900 leading-none">
        VOTERLIST<span className="text-orange-500">EXCEL</span>
      </h1>
      <span className="text-[6px] font-bold text-slate-500 uppercase tracking-[0.2em]">Verified Data Hub</span>
    </div>
  </div>
);

const FloatingWhatsApp = () => (
  <div className="fixed bottom-6 right-6 z-[999] group flex items-center gap-3">
    <button 
      onClick={() => window.open(`https://wa.me/${CONTACT_WHATSAPP}?text=Hi, I want to inquire about Voter List/Form 20 Data services.`, '_blank')}
      className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_4px_15px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform active:scale-95 animate-pulse"
    >
      <MessageSquare className="w-7 h-7" />
    </button>
  </div>
);

const Form20View = ({ onStateClick }: { onStateClick: (s: StateData) => void }) => (
  <div className="max-w-7xl mx-auto px-4 pb-20 animate-fade-in">
    <div className="mb-12">
      <Badge variant="green" className="mb-4">Electoral Statistics</Badge>
      <h2 className="text-4xl font-black uppercase text-slate-900 mb-4">Form 20: Booth Wise Results</h2>
      <p className="text-slate-500 max-w-2xl font-medium">Download historical booth-wise results from previous Assembly and Lok Sabha elections in structured Excel format for deep analysis.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {INDIAN_STATES.map(state => (
        <div key={state.id} onClick={() => window.open(`https://wa.me/${CONTACT_WHATSAPP}?text=I want Form 20 Excel data for ${state.name}`, '_blank')} className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-emerald-400 hover:shadow-xl transition-all cursor-pointer group">
          <div className="flex justify-between items-center mb-4">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center font-black group-hover:bg-emerald-600 group-hover:text-white transition-colors">{state.code}</div>
            <Badge variant="slate">Verified</Badge>
          </div>
          <h3 className="text-xl font-black uppercase text-slate-900">{state.name}</h3>
          <p className="text-xs text-slate-400 font-bold mt-2 uppercase tracking-widest">Available for all {state.totalSeats} ACs</p>
          <div className="mt-6 flex items-center gap-2 text-[10px] font-black text-emerald-600 uppercase tracking-widest">
            Request Data <ArrowRight className="w-3 h-3" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ConvertPDFView = () => (
  <div className="max-w-7xl mx-auto px-4 pb-20 animate-fade-in">
    <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl mb-16">
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-[100px]"></div>
      <div className="relative z-10 max-w-3xl">
        <Badge variant="orange" className="mb-6">Precision Engineering</Badge>
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight mb-8">PDF to Excel <br/><span className="text-orange-500">Conversion Service</span></h2>
        <p className="text-slate-400 text-lg font-medium mb-12">We use advanced OCR and custom algorithms to convert any PDF Voter List (Scanned or Digital) into clean, ready-to-use Excel files with 99.9% accuracy.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <FileType className="w-8 h-8 text-orange-400 mb-4" />
            <h4 className="font-black uppercase text-sm mb-2">Any Format</h4>
            <p className="text-xs text-slate-500">Scanned PDFs, images, or legacy digital files - we handle it all.</p>
          </div>
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <ShieldCheck className="w-8 h-8 text-green-400 mb-4" />
            <h4 className="font-black uppercase text-sm mb-2">Data Privacy</h4>
            <p className="text-xs text-slate-500">Your data is processed on secure local nodes and deleted post-delivery.</p>
          </div>
        </div>
      </div>
    </div>
    
    <div className="text-center py-10">
      <button 
        onClick={() => window.open(`https://wa.me/${CONTACT_WHATSAPP}?text=Hi, I have a PDF Voter List that I want to convert to Excel.`, '_blank')}
        className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-6 rounded-2xl font-black uppercase tracking-widest shadow-2xl shadow-orange-500/20 transition-all transform hover:scale-105 active:scale-95 flex items-center gap-4 mx-auto"
      >
        Upload File via WhatsApp <MessageSquare className="w-6 h-6" />
      </button>
      <p className="text-slate-400 text-xs mt-6 font-bold uppercase tracking-widest">Delivery within 2-4 hours for standard lists</p>
    </div>
  </div>
);

const SIRHub = ({ onStateClick }: { onStateClick: (s: StateData) => void }) => {
  return (
    <div className="bg-slate-900 rounded-3xl p-8 mb-16 text-white relative overflow-hidden shadow-2xl border border-white/5">
      <div className="absolute -top-10 -right-10 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl"></div>
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_#ef4444]"></div>
          <Badge variant="orange">Live: Special Summary Revision 2026</Badge>
        </div>
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-4">SIR 2026 Intelligence Hub</h2>
        <p className="text-slate-400 max-w-2xl mb-10 font-medium">Tracking real-time progress of 2026 Voter List Revision across India. Download the latest finalized rolls instantly.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDIAN_STATES.slice(0, 3).map(state => (
            <div key={state.id} onClick={() => onStateClick(state)} className="bg-white/5 backdrop-blur-md p-5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all cursor-pointer group">
              <div className="flex justify-between items-center mb-4">
                <span className="font-bold uppercase tracking-widest text-xs">{state.name}</span>
                <span className="text-[10px] font-black text-orange-400">{state.sirProgress}% READY</span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mb-4">
                <div 
                  className="h-full bg-gradient-to-r from-orange-500 to-yellow-400 transition-all duration-1000" 
                  style={{ width: `${state.sirProgress}%` }}
                ></div>
              </div>
              <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-2">
                <Clock className="w-3 h-3" /> Final Roll expected Jan 2026
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const RevisionCalendar = () => (
  <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm mb-16">
    <h3 className="text-xl font-black uppercase text-slate-900 mb-8 flex items-center gap-3">
      <Calendar className="w-6 h-6 text-orange-500" /> SIR 2026 Revision Schedule
    </h3>
    <div className="space-y-6">
      {[
        { date: '29 Oct 2025', title: 'Draft Publication', desc: 'Publication of Draft Electoral Roll in all polling stations.', status: 'completed' },
        { date: '29 Oct - 28 Nov', title: 'Claims & Objections', desc: 'Period for filing forms for inclusion or deletion.', status: 'current' },
        { date: '24 Dec 2025', title: 'Disposal of Claims', desc: 'Final processing of all received forms by ERO.', status: 'pending' },
        { date: '06 Jan 2026', title: 'Final Publication', desc: 'Latest 2026 Voter List release for public use.', status: 'pending' },
      ].map((item, i) => (
        <div key={i} className="flex gap-6 relative">
          {i !== 3 && <div className="absolute left-6 top-10 bottom-0 w-0.5 bg-slate-100"></div>}
          <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center border-2 z-10 ${
            item.status === 'completed' ? 'bg-green-50 border-green-200 text-green-600' :
            item.status === 'current' ? 'bg-orange-50 border-orange-200 text-orange-600 animate-pulse' :
            'bg-slate-50 border-slate-100 text-slate-400'
          }`}>
            {item.status === 'completed' ? <CheckCircle2 className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
          </div>
          <div className="pb-8">
            <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.2em]">{item.date}</span>
            <h4 className="text-lg font-black text-slate-900 uppercase">{item.title}</h4>
            <p className="text-sm text-slate-500 mt-1">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const PurchaseModal = ({ isOpen, onClose, ac, stateName }: { isOpen: boolean, onClose: () => void, ac: AssemblyConstituency | null, stateName?: string }) => {
   if (!isOpen || !ac) return null;
   return (
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
         <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-slate-900 p-6 text-white flex justify-between items-start">
               <div>
                  <Badge variant="orange" className="mb-2">Instant Download</Badge>
                  <h3 className="text-xl font-black uppercase tracking-tight">{ac.name}</h3>
                  <p className="text-xs text-slate-400 mt-1">{stateName} • AC No. {ac.number}</p>
               </div>
               <button onClick={onClose} className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-6">
               <div className="flex justify-between items-center mb-6">
                  <div>
                     <p className="text-xs font-bold text-slate-500 uppercase">Data Year</p>
                     <p className="font-bold text-slate-900">{ac.dataYear}</p>
                  </div>
                  <div className="text-right">
                     <p className="text-xs font-bold text-slate-500 uppercase">Price</p>
                     <p className="text-2xl font-black text-green-600">₹{ac.price}</p>
                  </div>
               </div>
               
               <button 
                  onClick={() => window.open(`https://wa.me/${CONTACT_WHATSAPP}?text=I want to buy SIR 2026 Voter List Excel for *${ac.name} (${stateName})*.`, '_blank')}
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-4 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-green-200 transition-all active:scale-95"
               >
                  <MessageSquare className="w-5 h-5" /> Buy via WhatsApp
               </button>
            </div>
         </div>
      </div>
   );
};

const StateView = ({ state, onBack, onBuy }: { state: StateData, onBack: () => void, onBuy: (ac: AssemblyConstituency) => void }) => {
   const [searchTerm, setSearchTerm] = useState("");
   const filteredAcs = useMemo(() => {
      return state.acs.filter(ac => ac.name.toLowerCase().includes(searchTerm.toLowerCase()));
   }, [state.acs, searchTerm]);

   const [insight, setInsight] = useState("");

   useEffect(() => {
      getPoliticalInsight(state.name, 'STATE').then(setInsight);
   }, [state.name]);

   return (
      <div className="max-w-7xl mx-auto px-4 pb-12 animate-fade-in">
         <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-orange-500 text-[9px] font-black uppercase tracking-widest mb-8 group transition-all">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> BACK TO ALL STATES
         </button>

         <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-6">
            <div>
               <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-50 border border-orange-100 rounded-full mb-4">
                  <div className="w-2 h-2 bg-orange-500 rounded-full animate-ping"></div>
                  <span className="text-[10px] font-bold text-orange-700 uppercase tracking-widest">SIR 2026 Updated: {state.sirProgress}%</span>
               </div>
               <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-slate-900 mb-2">{state.name}</h1>
            </div>
            <div className="relative w-full md:w-96">
               <input 
                  type="text" 
                  placeholder="Search Constituency..." 
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 shadow-sm focus:border-orange-500 focus:ring-4 focus:ring-orange-100 outline-none transition-all font-bold text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
               />
               <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredAcs.map((ac) => (
               <div key={ac.id} className="bg-white p-5 rounded-xl border border-slate-200 hover:border-orange-300 hover:shadow-lg transition-all group relative">
                  <div className="flex justify-between items-start mb-4">
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">AC No. {ac.number}</span>
                     {ac.sirReady && <Badge variant="orange" className="animate-pulse">⚡ SIR 2026 READY</Badge>}
                  </div>
                  <h3 className="text-lg font-black uppercase text-slate-900 mb-1 truncate">{ac.name}</h3>
                  <p className="text-xs text-slate-500 font-bold mb-6">{ac.partsCount} Booths • {ac.dataYear}</p>
                  <button onClick={() => onBuy(ac)} className="w-full bg-slate-900 hover:bg-orange-500 text-white px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-2">
                     Download Excel <Download className="w-4 h-4" />
                  </button>
               </div>
            ))}
         </div>
      </div>
   );
};

const App = () => {
  const [view, setView] = useState<ViewState>('HOME');
  const [selectedState, setSelectedState] = useState<StateData | null>(null);
  const [selectedAc, setSelectedAc] = useState<AssemblyConstituency | null>(null);
  const [isPurchaseModalOpen, setIsPurchaseModalOpen] = useState(false);

  usePageSEO(view, selectedState);

  const renderContent = () => {
    switch (view) {
      case 'SIR_2026':
        return (
          <div className="max-w-7xl mx-auto px-4 pb-20 animate-fade-in">
            <button onClick={() => setView('HOME')} className="mb-10 text-[9px] font-black uppercase tracking-widest text-slate-500 hover:text-orange-500 flex items-center gap-2 transition-all">
              <ArrowLeft className="w-4 h-4" /> BACK TO DASHBOARD
            </button>
            <SIRHub onStateClick={(s) => { setSelectedState(s); setView('STATE_VIEW'); }} />
            <RevisionCalendar />
          </div>
        );
      case 'FORM20':
        return (
          <div className="max-w-7xl mx-auto px-4 pt-10 animate-fade-in">
            <button onClick={() => setView('HOME')} className="mb-10 text-[9px] font-black uppercase tracking-widest text-slate-500 hover:text-orange-500 flex items-center gap-2 transition-all">
              <ArrowLeft className="w-4 h-4" /> BACK TO DASHBOARD
            </button>
            <Form20View onStateClick={(s) => { setSelectedState(s); setView('STATE_VIEW'); }} />
          </div>
        );
      case 'DATA_CONVERSION':
        return (
          <div className="max-w-7xl mx-auto px-4 pt-10 animate-fade-in">
            <button onClick={() => setView('HOME')} className="mb-10 text-[9px] font-black uppercase tracking-widest text-slate-500 hover:text-orange-500 flex items-center gap-2 transition-all">
              <ArrowLeft className="w-4 h-4" /> BACK TO DASHBOARD
            </button>
            <ConvertPDFView />
          </div>
        );
      case 'STATE_VIEW':
        return selectedState ? <StateView state={selectedState} onBack={() => setView('HOME')} onBuy={(ac) => { setSelectedAc(ac); setIsPurchaseModalOpen(true); }} /> : null;
      case 'HOME':
      default:
        return (
          <div className="max-w-7xl mx-auto px-4 pb-20">
            <div className="text-center py-20 bg-slate-900 text-white rounded-3xl mb-16 relative overflow-hidden shadow-2xl border-b-8 border-orange-500">
               <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_120%,rgba(249,115,22,0.1),transparent)]"></div>
              <div className="relative z-10 px-4">
                <Badge variant="orange" className="mb-6 scale-125">Verified Election Nodes 2026</Badge>
                <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6 leading-[0.9]">Master Your <br/><span className="text-orange-500">2026 ELECTION</span></h1>
                <p className="text-slate-400 text-lg md:text-xl font-medium max-w-2xl mx-auto mb-10">Download booth-wise voter lists from Special Summary Revision 2026. Premium data in sortable Excel files.</p>
                <div className="flex flex-col md:flex-row justify-center gap-4">
                   <button onClick={() => setView('SIR_2026')} className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 shadow-xl shadow-orange-900/20">Check SIR 2026 Status <ArrowRight className="w-5 h-5" /></button>
                   <button onClick={() => document.getElementById('states-section')?.scrollIntoView({ behavior: 'smooth' })} className="bg-white/10 hover:bg-white/20 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest transition-all border border-white/10">Browse All States</button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
               <div onClick={() => setView('SIR_2026')} className="bg-orange-50 hover:bg-orange-100 p-8 rounded-3xl border border-orange-100 cursor-pointer transition-all group shadow-sm">
                  <Zap className="w-10 h-10 text-orange-600 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-black text-slate-900 uppercase text-sm">SIR 2026 HUB</h3>
                  <p className="text-[10px] text-slate-500 font-bold mt-1">Live Revision Tracking</p>
               </div>
               <div onClick={() => setView('FORM20')} className="bg-emerald-50 hover:bg-emerald-100 p-8 rounded-3xl border border-emerald-100 cursor-pointer transition-all group shadow-sm">
                  <FileSpreadsheet className="w-10 h-10 text-emerald-600 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-black text-slate-900 uppercase text-sm">FORM 20 DATA</h3>
                  <p className="text-[10px] text-slate-500 font-bold mt-1">Booth Wise Results</p>
               </div>
               <div onClick={() => setView('DATA_CONVERSION')} className="bg-blue-50 hover:bg-blue-100 p-8 rounded-3xl border border-blue-100 cursor-pointer transition-all group shadow-sm">
                  <FileType className="w-10 h-10 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-black text-slate-900 uppercase text-sm">CONVERT PDF</h3>
                  <p className="text-[10px] text-slate-500 font-bold mt-1">PDF to Excel Service</p>
               </div>
               <div onClick={() => window.open(`https://wa.me/${CONTACT_WHATSAPP}`, '_blank')} className="bg-purple-50 hover:bg-purple-100 p-8 rounded-3xl border border-purple-100 cursor-pointer transition-all group shadow-sm">
                  <Sparkles className="w-10 h-10 text-purple-600 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-black text-slate-900 uppercase text-sm">AI CAMPAIGN</h3>
                  <p className="text-[10px] text-slate-500 font-bold mt-1">Strategic Insights</p>
               </div>
            </div>

            <div id="states-section" className="mb-20">
               <h2 className="text-3xl font-black uppercase tracking-tight text-center mb-12">Download Voter List by State</h2>
               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {INDIAN_STATES.map((state) => (
                     <div key={state.id} onClick={() => handleStateClick(state)} className="bg-white hover:bg-slate-50 border border-slate-200 hover:border-orange-400 p-6 rounded-2xl cursor-pointer transition-all group shadow-sm flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-black text-2xl group-hover:bg-orange-500 transition-colors mb-4 shadow-lg group-hover:scale-105 transform">{state.code}</div>
                        <h3 className="text-xl font-black uppercase text-slate-900 group-hover:text-orange-600 transition-colors mb-1">{state.name}</h3>
                        <Badge variant="orange" className="mb-4">SIR 2026: {state.sirProgress}%</Badge>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-auto">Browse {state.totalSeats} ACs <ChevronRight className="w-3 h-3 inline" /></p>
                     </div>
                  ))}
               </div>
            </div>
          </div>
        );
    }
  };

  const handleStateClick = (state: StateData) => {
    setSelectedState(state);
    setView('STATE_VIEW');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans selection:bg-orange-100 selection:text-orange-900">
      <nav className="sticky top-0 z-[100] bg-white/90 backdrop-blur-xl border-b border-slate-200 px-4">
        <div className="max-w-7xl mx-auto h-20 flex items-center justify-between">
          <div onClick={() => setView('HOME')}><PremiumLogo /></div>
          <div className="hidden md:flex items-center gap-10">
             <button onClick={() => setView('HOME')} className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${view === 'HOME' ? 'text-orange-500' : 'text-slate-500 hover:text-slate-900'}`}>Home</button>
             <button onClick={() => setView('SIR_2026')} className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${view === 'SIR_2026' ? 'text-orange-500' : 'text-slate-500 hover:text-slate-900'}`}>SIR 2026</button>
             <button onClick={() => setView('FORM20')} className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${view === 'FORM20' ? 'text-orange-500' : 'text-slate-500 hover:text-slate-900'}`}>Form 20</button>
             <button onClick={() => setView('DATA_CONVERSION')} className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${view === 'DATA_CONVERSION' ? 'text-orange-500' : 'text-slate-500 hover:text-slate-900'}`}>Convert PDF</button>
             <button onClick={() => window.open(`https://wa.me/${CONTACT_WHATSAPP}`, '_blank')} className="bg-slate-900 hover:bg-orange-600 text-white px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all transform hover:scale-105">Get Bulk Quote</button>
          </div>
          {/* Mobile Menu Icon Placeholder (could add logic later) */}
          <div className="md:hidden">
            <button className="p-2"><Menu className="w-6 h-6" /></button>
          </div>
        </div>
      </nav>

      <main className="pt-10">{renderContent()}</main>

      <footer className="bg-slate-900 text-white py-20 px-4 mt-auto relative overflow-hidden">
         <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-[120px]"></div>
         <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-12 relative z-10">
            <div className="md:col-span-2">
               <PremiumLogo />
               <p className="text-sm text-slate-400 mt-6 leading-relaxed max-w-sm font-medium">India's leading specialized voter list data provider for the 2026 Special Summary Revision. Precision, Speed, and Security in electoral rolls.</p>
            </div>
            <div>
               <h4 className="font-black uppercase text-xs tracking-[0.2em] text-orange-500 mb-6">Revision Tools</h4>
               <ul className="space-y-4 text-sm text-slate-400 font-bold uppercase tracking-widest">
                  <li onClick={() => setView('SIR_2026')} className="cursor-pointer hover:text-white transition-colors">SIR 2026 Progress</li>
                  <li onClick={() => setView('FORM20')} className="cursor-pointer hover:text-white transition-colors">Form 20 Analysis</li>
                  <li onClick={() => setView('DATA_CONVERSION')} className="cursor-pointer hover:text-white transition-colors">PDF to Excel Service</li>
               </ul>
            </div>
            <div>
               <h4 className="font-black uppercase text-xs tracking-[0.2em] text-orange-500 mb-6">Support</h4>
               <ul className="space-y-4 text-sm text-slate-400 font-bold uppercase tracking-widest">
                  <li onClick={() => window.open(`https://wa.me/${CONTACT_WHATSAPP}`, '_blank')} className="cursor-pointer hover:text-white transition-colors">WhatsApp Help</li>
                  <li className="cursor-pointer hover:text-white transition-colors">Terms of Service</li>
                  <li className="cursor-pointer hover:text-white transition-colors">Data Privacy</li>
               </ul>
            </div>
         </div>
         <div className="max-w-7xl mx-auto pt-10 border-t border-white/10 text-center text-[10px] font-bold text-slate-500 uppercase tracking-widest">
           &copy; 2026 VOTERLISTEXCEL.IN - ALL RIGHTS RESERVED
         </div>
      </footer>

      <FloatingWhatsApp />
      <PurchaseModal isOpen={isPurchaseModalOpen} onClose={() => setIsPurchaseModalOpen(false)} ac={selectedAc} stateName={selectedState?.name} />
    </div>
  );
};

// Helper Icon for Mobile
const Menu = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
);

export default App;