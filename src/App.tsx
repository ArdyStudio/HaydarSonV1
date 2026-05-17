import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Send, 
  Copy, 
  Check, 
  TrendingUp, 
  BarChart3, 
  MessageSquare,
  ScrollText,
  Lightbulb,
  Share2,
  Video,
  Globe,
  Plus,
  ArrowRight,
  ShieldCheck,
  BrainCircuit,
  X,
  User,
  CreditCard,
  Lock,
  Instagram,
  Cpu,
  LineChart,
  Languages
} from 'lucide-react';

interface CreativeContent {
  analysis: {
    niche: string;
    audience: string;
    emotion: string;
    platform: string;
    style: string;
    language: string;
    viral_score: number;
    viral_reason: string;
  };
  hook: string;
  title: string;
  caption: string;
  script: string;
  editing_strategy: {
    timeline_0_3s: string;
    timeline_4_8s: string;
    timeline_9_15s: string;
    technical_notes: string;
  };
  thumbnail_idea: {
    concept: string;
    visual_prompt: string;
  };
  trend_strategy: string;
  cta: string;
  metadata: {
    category: string;
    tags: string[];
    favorite_suggestion: string;
  };
}

export default function App() {
  const [theme, setTheme] = useState('');
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState<'id' | 'en'>('id');
  const [content, setContent] = useState<CreativeContent | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [activeInfo, setActiveInfo] = useState<'platform' | 'analytics' | 'enterprise' | 'auth-pro' | 'distribution' | null>(null);

  const generateContent = async () => {
    if (!theme.trim()) return;
    setLoading(true);
    try {
      const response = await fetch('/api/generate-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ theme, lang }),
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setContent(data);
    } catch (error) {
      console.error('Error:', error);
      alert(lang === 'id' ? 'Gagal menghasilkan strategi konten. Coba lagi nanti.' : 'Failed to generate content strategy. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const suggestions = lang === 'id' ? [
    "Tips Productivity Hybrid Work",
    "POV: Hari pertama di Silicon Valley",
    "Deep Talk: Mengapa Kita Takut Gagal",
  ] : [
    "Hybrid Work Productivity Tips",
    "POV: First day in Silicon Valley",
    "Deep Talk: Why We're Afraid to Fail",
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 font-sans selection:bg-indigo-500/30">
      {/* Premium Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] bg-indigo-500/10 blur-[130px] rounded-full" />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[0%] left-[20%] w-[50%] h-[50%] bg-purple-500/10 blur-[150px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-20 pt-32">
        {/* Navigation */}
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] md:w-[calc(100%-2rem)] lg:w-[calc(100%-3rem)] max-w-6xl mx-auto flex justify-between items-center px-4 md:px-6 lg:px-10 py-2.5 md:py-4 bg-slate-950/60 backdrop-blur-2xl border border-white/10 rounded-3xl md:rounded-[2rem] shadow-2xl shadow-indigo-500/10">
          <div className="flex items-center gap-2 md:gap-3 group cursor-pointer shrink-0">
            <div className="bg-indigo-600 p-2 md:p-2.5 rounded-xl group-hover:rotate-[15deg] transition-all duration-500 shadow-lg shadow-indigo-500/20">
              <BrainCircuit className="size-4 md:size-5 text-white" />
            </div>
            <span className="text-base md:text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-slate-500">
              AI Creative<span className="hidden sm:inline"> Studio</span>
            </span>
          </div>

          <div className="flex items-center gap-2 md:gap-6 lg:gap-10 text-[9px] md:text-xs font-bold uppercase tracking-widest text-slate-400">
            <button 
              onClick={() => setActiveInfo('platform')}
              className="hover:text-white transition-all hover:tracking-[0.2em] transform relative group"
            >
              <span className="hidden md:inline">{lang === 'id' ? 'Platform' : 'Platform'}</span>
              <Cpu className="size-4 md:hidden" />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-indigo-500 group-hover:w-full transition-all duration-300" />
            </button>
            <button 
              onClick={() => setActiveInfo('analytics')}
              className="hover:text-white transition-all hover:tracking-[0.2em] transform relative group"
            >
              <span className="hidden md:inline">{lang === 'id' ? 'Analytics' : 'Analytics'}</span>
              <LineChart className="size-4 md:hidden" />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-indigo-500 group-hover:w-full transition-all duration-300" />
            </button>
            <button 
              onClick={() => setActiveInfo('enterprise')}
              className="bg-white text-slate-950 hover:bg-slate-100 hover:shadow-indigo-500/20 hover:scale-[1.02] px-3 md:px-8 py-2 md:py-3.5 rounded-xl md:rounded-2xl font-black transition-all active:scale-95 shadow-2xl flex items-center gap-2 group shrink-0"
            >
              <Zap className="size-3 md:size-3.5 fill-indigo-600 text-indigo-600 group-hover:animate-pulse" />
              <span className="hidden md:inline">{lang === 'id' ? 'PRO ACCESS' : 'PRO ACCESS'}</span>
              <span className="md:hidden">PRO</span>
            </button>
            <div className="h-4 w-px bg-white/10 mx-0 md:mx-2" />
            <button 
              onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
              className="flex items-center gap-1 md:gap-2 lg:gap-3 px-2 md:px-3 lg:px-4 py-1.5 md:py-2.5 rounded-xl md:rounded-2xl bg-white/5 border border-white/5 hover:border-indigo-500/30 hover:bg-white/10 transition-all group shadow-lg active:scale-95 shrink-0"
            >
              <div className="flex items-center justify-center size-6 md:size-8 rounded-lg md:rounded-xl bg-slate-900 group-hover:bg-indigo-600 transition-all duration-500 shadow-inner">
                 <Languages className="size-3 md:size-4 text-slate-400 group-hover:text-white transition-colors" />
              </div>
              <div className="flex flex-col items-start leading-none gap-0.5 md:gap-1">
                <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.1em] md:tracking-[0.2em] text-slate-300 group-hover:text-indigo-300 transition-colors uppercase">{lang}</span>
                <span className="hidden lg:inline text-[8px] font-bold text-slate-500 group-hover:text-slate-400 uppercase tracking-widest transition-colors">{lang === 'id' ? 'Region Active' : 'Global Mode'}</span>
              </div>
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <header className="mb-32 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-4 px-6 py-2.5 rounded-full border border-white/10 bg-white/5 text-indigo-300 text-[10px] font-black uppercase tracking-[0.4em] mb-12 shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <div className="size-2 bg-indigo-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
            <span className="relative z-10">Haydar Mind AI V1</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-7xl md:text-[9rem] font-black tracking-tighter mb-10 leading-[0.8] uppercase"
          >
            GO VIRAL. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-indigo-300 via-white to-slate-500">
              STAY ELITE.
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg md:text-xl font-medium leading-relaxed"
          >
            {lang === 'id' ? (
              <>Bukan sekadar AI pembuat teks. Kami membangun <span className="text-white">DNA konten</span> yang siap mendominasi algoritma global melalui analisis emosi dan data retensi.</>
            ) : (
              <>More than just AI text generation. We build <span className="text-white">Content DNA</span> ready to dominate global algorithms through emotional analysis and retention data.</>
            )}
          </motion.p>
        </header>

        {/* Search / Input Interface */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="max-w-4xl mx-auto mb-32"
        >
          <div className="bg-slate-900/40 backdrop-blur-3xl border border-white/10 p-3 rounded-[2.5rem] shadow-2xl shadow-indigo-500/5 focus-within:border-indigo-500/40 focus-within:ring-4 focus-within:ring-indigo-500/5 transition-all">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 flex items-center px-6">
                <Globe className="size-5 text-indigo-400/50 mr-4" />
                <input
                  type="text"
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  placeholder={lang === 'id' ? "Deskripsikan ide atau niche konten Anda..." : "Describe your content idea or niche..."}
                  className="w-full bg-transparent py-5 outline-none text-white text-lg placeholder:text-slate-600 font-medium"
                  onKeyDown={(e) => e.key === 'Enter' && generateContent()}
                />
              </div>
              <button
                disabled={loading}
                onClick={generateContent}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-black px-10 py-5 rounded-3xl transition-all active:scale-95 flex items-center justify-center gap-4 group shadow-2xl shadow-indigo-600/30 ring-1 ring-white/10"
              >
                {loading ? (
                  <div className="size-5 border-3 border-white/20 border-t-white animate-spin rounded-full" />
                ) : (
                  <>
                    <Zap className="size-5 fill-current group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                    <div className="flex flex-col items-start leading-none gap-0.5">
                      <span className="uppercase tracking-[0.3em] text-[10px]">{lang === 'id' ? 'Analisis DNA' : 'Analyze DNA'}</span>
                      <span className="text-[8px] font-black opacity-50 tracking-[0.1em]">{lang === 'id' ? 'MODE STAY ELITE' : 'STAY ELITE MODE'}</span>
                    </div>
                    <ArrowRight className="size-4 group-hover:translate-x-2 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </div>
          
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <span className="text-[10px] text-slate-600 font-bold uppercase tracking-widest self-center mr-2">{lang === 'id' ? 'Inspirasi:' : 'Inspiration:'}</span>
            {suggestions.map((s, idx) => (
              <button
                key={idx}
                onClick={() => setTheme(s)}
                className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-white hover:bg-indigo-600/20 border border-white/5 hover:border-indigo-500/30 px-6 py-3 rounded-2xl transition-all backdrop-blur-md shadow-lg active:scale-95 transform hover:-translate-y-0.5"
              >
                {s}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Results Area */}
        <AnimatePresence mode="wait">
          {content && (
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-12 mb-32"
            >
              {/* Content Analysis Section */}
              <div className="bg-slate-950/40 border border-white/10 rounded-[3rem] p-10 backdrop-blur-2xl">
                <div className="flex items-center justify-between mb-12">
                  <div className="flex items-center gap-4 text-indigo-400 uppercase tracking-[0.4em] text-[10px] font-black">
                    <div className="size-2 bg-indigo-500 rounded-full animate-ping" />
                    <span>{lang === 'id' ? 'ANALISIS STRATEGI DNA' : 'DNA STRATEGY ANALYSIS'}</span>
                  </div>
                  <div className="text-[10px] font-black text-slate-500 tracking-[0.3em]">REF: ARDY-V1-{Math.floor(Math.random() * 9000) + 1000}</div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-10">
                  {[
                    { label: lang === 'id' ? 'Niche' : 'Niche', value: content.analysis.niche },
                    { label: lang === 'id' ? 'Audience' : 'Audience', value: content.analysis.audience },
                    { label: lang === 'id' ? 'Emotion' : 'Emotion', value: content.analysis.emotion, color: 'text-indigo-400' },
                    { label: lang === 'id' ? 'Platform' : 'Platform', value: content.analysis.platform },
                    { label: lang === 'id' ? 'Style' : 'Style', value: content.analysis.style },
                    { label: lang === 'id' ? 'Language' : 'Language', value: content.analysis.language },
                  ].map((item, i) => (
                    <div key={i} className="space-y-3">
                      <span className="text-[9px] text-slate-600 font-black uppercase tracking-widest block">{item.label}</span>
                      <p className={`text-sm font-bold leading-tight ${item.color || 'text-white'}`}>{item.value}</p>
                    </div>
                  ))}
                  <div className="space-y-3">
                    <span className="text-[9px] text-slate-600 font-black uppercase tracking-widest block">{lang === 'id' ? 'SKOR VIRAL' : 'VIRAL SCORE'}</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
                        {content.analysis.viral_score}
                      </span>
                      <span className="text-[10px] font-black text-indigo-500/50">%</span>
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-10 border-t border-white/5 flex flex-col md:flex-row gap-6 items-start">
                  <div className="bg-indigo-500/10 px-4 py-2 rounded-lg border border-indigo-500/20 text-indigo-400 text-[9px] font-black uppercase tracking-widest">
                    {lang === 'id' ? 'LOGIKA VIRAL' : 'VIRAL LOGIC'}
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed italic font-medium">
                    "{content.analysis.viral_reason}"
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Main Script Area */}
                <div className="lg:col-span-8 space-y-10">
                  {/* Hook */}
                  <div className="bg-white text-slate-950 rounded-[3rem] p-12 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full -mr-16 -mt-16" />
                    <div className="flex justify-between items-start mb-10 relative z-10">
                      <div className="flex items-center gap-3 text-indigo-600">
                        <Zap className="size-6 fill-indigo-600" />
                        <span className="text-[11px] font-black uppercase tracking-[0.4em]">{lang === 'id' ? 'Hook Retensi' : 'Retention Hook'}</span>
                      </div>
                      <button 
                        onClick={() => copyToClipboard(content.hook, 'hook')}
                        className="bg-slate-100 hover:bg-slate-200 p-3 rounded-2xl transition-all active:scale-90"
                      >
                        {copiedField === 'hook' ? <Check className="size-5 text-emerald-600" /> : <Copy className="size-5 text-slate-400" />}
                      </button>
                    </div>
                    <div className="text-3xl md:text-5xl font-black leading-[1.1] text-slate-900 tracking-tight relative z-10 font-display italic">
                      "{content.hook}"
                    </div>
                    <div className="mt-8 flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest relative z-10">
                      <span className="block w-8 h-px bg-slate-200" />
                      <span>{lang === 'id' ? 'Optimasi fokus 3 detik pertama' : 'Optimized for first 3 seconds focus'}</span>
                    </div>
                  </div>

                  {/* Script */}
                  <div className="bg-slate-900/40 border border-white/10 rounded-[3rem] p-12 backdrop-blur-xl">
                    <div className="flex justify-between items-center mb-10">
                      <div className="flex items-center gap-3 text-white">
                        <ScrollText className="size-6" />
                        <span className="text-[11px] font-black uppercase tracking-[0.4em]">{lang === 'id' ? 'Arsitektur Storytelling' : 'Storytelling Architecture'}</span>
                      </div>
                      <button 
                        onClick={() => copyToClipboard(content.script, 'script')}
                        className="bg-white/5 hover:bg-white/10 p-3 rounded-2xl transition-all"
                      >
                        {copiedField === 'script' ? <Check className="size-5 text-emerald-400" /> : <Copy className="size-5 text-slate-600" />}
                      </button>
                    </div>
                    <div className="text-xl md:text-2xl font-medium leading-[1.7] text-slate-100 whitespace-pre-wrap selection:bg-indigo-500/50">
                      {content.script}
                    </div>
                  </div>

                  {/* Editing Strategy */}
                  <div className="bg-indigo-600/5 border border-indigo-500/20 rounded-[3rem] p-12">
                    <div className="flex items-center gap-4 text-indigo-400 mb-12 uppercase tracking-[0.4em] text-[10px] font-black">
                      <Video className="size-6" />
                      <span>{lang === 'id' ? 'Strategi Pacing Visual' : 'Visual Pacing Strategy'}</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
                      <div className="space-y-4">
                        <span className="text-xs text-indigo-500 font-black uppercase tracking-widest">{lang === 'id' ? 'FASE 01: 0-3D' : 'PHASE 01: 0-3S'}</span>
                        <p className="text-sm text-slate-300 leading-relaxed font-medium">{content.editing_strategy.timeline_0_3s}</p>
                      </div>
                      <div className="space-y-4">
                        <span className="text-xs text-indigo-500 font-black uppercase tracking-widest">{lang === 'id' ? 'FASE 02: 4-8D' : 'PHASE 02: 4-8S'}</span>
                        <p className="text-sm text-slate-300 leading-relaxed font-medium">{content.editing_strategy.timeline_4_8s}</p>
                      </div>
                      <div className="space-y-4">
                        <span className="text-xs text-indigo-500 font-black uppercase tracking-widest">{lang === 'id' ? 'FASE 03: 9-15D' : 'PHASE 03: 9-15S'}</span>
                        <p className="text-sm text-slate-300 leading-relaxed font-medium">{content.editing_strategy.timeline_9_15s}</p>
                      </div>
                    </div>
                    <div className="pt-10 border-t border-white/5 space-y-4">
                       <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{lang === 'id' ? 'Catatan Sinematik' : 'Cinematic Notes'}</span>
                       <p className="text-sm text-slate-400 italic leading-relaxed font-medium">{content.editing_strategy.technical_notes}</p>
                    </div>
                  </div>
                </div>

                {/* Sidebar Area */}
                <div className="lg:col-span-4 space-y-10">
                  {/* Niche */}
                  <div className="bg-slate-900 border border-white/5 rounded-[2.5rem] p-10 shadow-2xl shadow-black/50">
                    <div className="flex justify-between items-center mb-8">
                      <div className="flex items-center gap-3 text-indigo-400">
                        <BrainCircuit className="size-5" />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] font-display">{lang === 'id' ? 'Jangkar Konten' : 'Content Anchor'}</span>
                      </div>
                      <button onClick={() => copyToClipboard(content.title, 'title')} className="opacity-40 hover:opacity-100 transition-opacity">
                        {copiedField === 'title' ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
                      </button>
                    </div>
                    <h3 className="text-3xl font-black italic uppercase text-white leading-[1.1] tracking-tight font-display text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-500">
                      {content.title}
                    </h3>
                  </div>

                  {/* Thumbnail Idea */}
                  <div className="bg-slate-900/40 border border-white/10 rounded-[2.5rem] p-10 backdrop-blur-xl">
                    <div className="flex items-center gap-3 text-amber-400 mb-8 font-black uppercase tracking-[0.3em] text-[10px]">
                      <Plus className="size-5" />
                      <span>{lang === 'id' ? 'DNA Thumbnail' : 'Thumbnail DNA'}</span>
                    </div>
                    <div className="space-y-6">
                      <div>
                        <span className="text-[9px] text-slate-600 font-black uppercase tracking-widest block mb-2">{lang === 'id' ? 'Konsep Utama' : 'Core Concept'}</span>
                        <p className="text-base text-slate-200 font-bold leading-tight">{content.thumbnail_idea.concept}</p>
                      </div>
                      <div className="p-5 bg-white/5 rounded-2xl border border-white/5 group hover:border-indigo-500/30 transition-all cursor-help">
                        <span className="text-[9px] text-slate-600 font-black uppercase tracking-widest block mb-2">{lang === 'id' ? 'Visual Prompt AI' : 'AI Visual Prompt'}</span>
                        <p className="text-xs text-slate-400 italic leading-relaxed font-medium">{content.thumbnail_idea.visual_prompt}</p>
                      </div>
                    </div>
                  </div>

                  {/* Caption */}
                    <div className="bg-slate-900 border border-white/5 rounded-[2.5rem] p-10">
                    <div className="flex justify-between items-center mb-8">
                      <div className="flex items-center gap-3 text-pink-400">
                        <Share2 className="size-5" />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] font-display">{lang === 'id' ? 'Meta Kapsyen' : 'Meta Caption'}</span>
                      </div>
                      <button onClick={() => copyToClipboard(content.caption, 'caption')} className="opacity-40 hover:opacity-100 transition-opacity">
                        {copiedField === 'caption' ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
                      </button>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-400 font-medium whitespace-pre-wrap">
                      {content.caption}
                    </p>
                  </div>

                  {/* Trend Strategy & CTA */}
                  <div className="space-y-6">
                    <div className="bg-slate-900/40 border border-white/10 rounded-[2rem] p-8">
                      <div className="flex items-center gap-3 text-emerald-400 mb-4 font-black uppercase tracking-[0.3em] text-[10px]">
                        <TrendingUp className="size-4" />
                        <span>{lang === 'id' ? 'Eksekusi Alpha' : 'Execution Alpha'}</span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed font-medium">{content.trend_strategy}</p>
                    </div>

                    <div className="bg-indigo-600 text-white rounded-[2rem] p-8 shadow-xl shadow-indigo-600/20">
                      <div className="flex items-center gap-3 text-indigo-200 mb-4 font-black uppercase tracking-[0.3em] text-[10px]">
                        <MessageSquare className="size-4" />
                        <span>{lang === 'id' ? 'CTA Dampak Tinggi' : 'High-Impact CTA'}</span>
                      </div>
                      <p className="text-lg font-black italic tracking-tight font-display">{content.cta}</p>
                    </div>
                  </div>

                  {/* Metadata */}
                  <div className="bg-slate-950 rounded-[2rem] p-8 border border-white/5">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {content.metadata.tags.map((tag, i) => (
                        <span key={i} className="text-[9px] font-black text-indigo-400/40 uppercase tracking-widest">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <div className="space-y-4">
                      <div>
                        <span className="text-[9px] text-slate-700 font-black uppercase tracking-widest block mb-1">{lang === 'id' ? 'SARAN PRO' : 'PRO SUGGESTION'}</span>
                        <p className="text-[10px] italic text-slate-500 font-medium">{content.metadata.favorite_suggestion}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="pt-60 pb-20 border-t border-white/5 bg-slate-950/50 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
          <div className="max-w-6xl mx-auto px-6 text-center space-y-12">
            <div className="flex justify-center flex-wrap gap-x-16 gap-y-12">
              <button onClick={() => setActiveInfo('platform')} className="flex flex-col items-center gap-4 group">
                <Cpu className="size-6 text-slate-700 group-hover:text-indigo-400 transition-all group-hover:scale-110" />
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500 hover:text-indigo-400 transition-colors">{lang === 'id' ? 'Precision Engine' : 'Precision Engine'}</span>
              </button>
              <button onClick={() => setActiveInfo('analytics')} className="flex flex-col items-center gap-4 group">
                <LineChart className="size-6 text-slate-700 group-hover:text-blue-400 transition-all group-hover:scale-110" />
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500 hover:text-indigo-400 transition-colors">{lang === 'id' ? 'Analitik Real-time' : 'Real-time Analytics'}</span>
              </button>
              <button onClick={() => setActiveInfo('distribution')} className="flex flex-col items-center gap-4 group">
                <Globe className="size-6 text-slate-700 group-hover:text-emerald-400 transition-all group-hover:scale-110" />
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500 hover:text-indigo-400 transition-colors">{lang === 'id' ? 'Distribusi Global' : 'Global Distribution'}</span>
              </button>
              <a 
                href="https://www.instagram.com/ardy__10/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-4 group"
              >
                <Instagram className="size-6 text-slate-700 group-hover:text-pink-500 transition-all group-hover:scale-110" />
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500 group-hover:text-indigo-400 transition-colors">Instagram</span>
              </a>
            </div>
            <div className="space-y-4">
              <p className="text-slate-700 text-[10px] uppercase tracking-[0.3em] font-black transition-colors hover:text-slate-500">
                Copyright © 2026 ArdyStudio • Digital Intelligence Lab
              </p>
              <div className="flex justify-center gap-6">
                <div className="size-1 rounded-full bg-slate-800" />
                <div className="size-1 rounded-full bg-slate-800" />
                <div className="size-1 rounded-full bg-slate-800" />
              </div>
            </div>
          </div>
        </footer>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@200..800&family=Space+Grotesk:wght@300..700&display=swap');
        
        :root {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        h1, h2, h3, .font-display {
          font-family: 'Space Grotesk', sans-serif;
        }

        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #020617;
        }
        ::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #334155;
        }
      `}} />

      {/* Info Modal */}
      <AnimatePresence>
        {activeInfo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
            onClick={() => setActiveInfo(null)}
          >            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              className="w-full max-w-2xl bg-slate-950 border border-white/10 rounded-[3.5rem] overflow-hidden relative shadow-2xl shadow-indigo-500/20"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setActiveInfo(null)}
                className="absolute top-8 right-8 p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all z-20 group"
              >
                <X className="size-6 group-hover:rotate-90 transition-transform duration-500" />
              </button>

              <div className="p-16 relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[100px] rounded-full -mr-32 -mt-32" />
                
                {activeInfo === 'platform' && (
                  <div className="space-y-10 relative z-10">
                    <div className="bg-indigo-600 w-fit p-5 rounded-[2rem] shadow-xl shadow-indigo-600/30">
                      <Globe className="size-10 text-white" />
                    </div>
                    <div>
                      <h2 className="text-5xl font-black text-white italic uppercase tracking-tighter mb-4">{lang === 'id' ? 'DNA Multi-Platform' : 'Multi-Platform DNA'}</h2>
                      <div className="w-20 h-1.5 bg-indigo-600 rounded-full mb-8" />
                      <p className="text-slate-400 leading-relaxed font-medium text-lg">
                        {lang === 'id' ? 
                          'AI Creative Studio dioptimalkan untuk algoritma modern di berbagai platform raksasa. Sistem kami mengadaptasi strategi penulisan dan visual untuk:' : 
                          'AI Creative Studio is optimized for modern algorithms across major platforms. Our system adapts writing and visual strategies for:'
                        }
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {['TikTok FYP Engine', 'IG Reels Retention', 'YT Shorts Viral', 'Meta Video Feed'].map(p => (
                        <div key={p} className="flex items-center gap-4 bg-white/5 p-5 rounded-3xl border border-white/5 hover:border-indigo-500/30 transition-all">
                          <Check className="size-5 text-indigo-500" />
                          <span className="text-xs font-black uppercase tracking-widest text-slate-300">{p}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeInfo === 'analytics' && (
                  <div className="space-y-10 relative z-10">
                    <div className="bg-blue-600 w-fit p-5 rounded-[2rem] shadow-xl shadow-blue-600/30">
                      <BarChart3 className="size-10 text-white" />
                    </div>
                    <div>
                      <h2 className="text-5xl font-black text-white italic uppercase tracking-tighter mb-4">{lang === 'id' ? 'Analitik Prediktif' : 'Predictive Analytics'}</h2>
                      <div className="w-20 h-1.5 bg-blue-600 rounded-full mb-8" />
                      <p className="text-slate-400 leading-relaxed font-medium text-lg">
                        {lang === 'id' ? 
                          'Setiap saran didasarkan pada data tren global yang dianalisis oleh model bahasa termutakhir (Gemini 1.5 Pro).' : 
                          'Every suggestion is based on global trend data analyzed by state-of-the-art language models (Gemini 1.5 Pro).'
                        }
                      </p>
                    </div>
                    <ul className="space-y-6">
                      {[
                        lang === 'id' ? 'Skor Viralitas Prediktif (94.2% Akurasi)' : 'Predictive Virality Score (94.2% Accuracy)',
                        lang === 'id' ? 'Analogi Emosi Audiens Terarah' : 'Targeted Audience Emotion Analogy',
                        lang === 'id' ? 'Optimasi Kata Kunci Tren Global' : 'Global Trend Keyword Optimization',
                        lang === 'id' ? 'Analisis Kompetisi Niche' : 'Niche Competition Analysis'
                      ].map(item => (
                        <li key={item} className="flex items-center gap-5 group">
                          <div className="bg-blue-500 size-2 rounded-full group-hover:scale-150 transition-transform" />
                          <span className="text-sm font-black uppercase tracking-widest text-slate-200">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeInfo === 'distribution' && (
                  <div className="space-y-10 relative z-10">
                    <div className="bg-emerald-600 w-fit p-5 rounded-[2rem] shadow-xl shadow-emerald-600/30">
                      <Globe className="size-10 text-white" />
                    </div>
                    <div>
                      <h2 className="text-5xl font-black text-white italic uppercase tracking-tighter mb-4">{lang === 'id' ? 'Distribusi Global' : 'Global Distribution'}</h2>
                      <div className="w-20 h-1.5 bg-emerald-600 rounded-full mb-8" />
                      <p className="text-slate-400 leading-relaxed font-medium text-lg">
                        {lang === 'id' ? 
                          'Sistem kami memastikan konten Anda memiliki resonansi global. Kami menganalisis preferensi regional dan waktu posting optimal untuk:' : 
                          'Our system ensures your content has global resonance. We analyze regional preferences and optimal posting times for:'
                        }
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {['Asia Pacific Markets', 'Western Europe Reach', 'North America Retention', 'Global Trend Sync'].map(d => (
                        <div key={d} className="flex items-center gap-4 bg-white/5 p-5 rounded-3xl border border-white/5 hover:border-emerald-500/30 transition-all">
                          <Check className="size-5 text-emerald-500" />
                          <span className="text-xs font-black uppercase tracking-widest text-slate-300">{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeInfo === 'enterprise' && (
                  <div className="space-y-10 relative z-10">
                    <div className="bg-purple-600 w-fit p-5 rounded-[2rem] shadow-xl shadow-purple-600/30">
                      <ShieldCheck className="size-10 text-white" />
                    </div>
                    <div>
                      <h2 className="text-5xl font-black text-white italic uppercase tracking-tighter mb-4">{lang === 'id' ? 'Enterprise Alpha' : 'Enterprise Alpha'}</h2>
                      <div className="w-20 h-1.5 bg-purple-600 rounded-full mb-8" />
                      <p className="text-slate-400 leading-relaxed font-medium text-lg">
                        {lang === 'id' ? 
                          'Solusi premium untuk Digital Agency, Production House, dan Creator Premium. Buka potensi penuh AI Creative Studio.' : 
                          'Premium solution for Digital Agencies, Production Houses, and Premium Creators. Unlock the full potential of AI Creative Studio.'
                        }
                      </p>
                    </div>
                    <div className="pt-4">
                      <button 
                         onClick={() => setActiveInfo('auth-pro')}
                        className="w-full bg-white text-slate-950 hover:bg-slate-100 py-6 rounded-[2rem] font-black uppercase tracking-[0.3em] text-xs transition-all flex items-center justify-center gap-4 shadow-2xl"
                      >
                        <BrainCircuit className="size-5" />
                        {lang === 'id' ? 'Minta Akses' : 'Request Access'}
                      </button>
                      <p className="text-center text-[10px] text-slate-600 mt-8 font-black uppercase tracking-[0.3em]">
                        {lang === 'id' ? 'Eksklusif untuk Mitra Premium' : 'Exclusive for Premium Partners only'}
                      </p>
                    </div>
                  </div>
                )}
                {activeInfo === 'auth-pro' && (
                  <div className="space-y-12 relative z-10">
                    <div className="text-center">
                      <div className="bg-white/10 w-fit p-5 rounded-[2rem] mx-auto mb-8">
                        <Lock className="size-10 text-white" />
                      </div>
                      <h2 className="text-5xl font-black text-white italic uppercase tracking-tighter mb-4">{lang === 'id' ? 'Gerbang Akses' : 'Access Gateway'}</h2>
                      <p className="text-xs text-slate-500 font-black uppercase tracking-[0.4em]">{lang === 'id' ? 'Pilih status keanggotaan' : 'Select membership status'}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4">
                      <div className="group p-10 rounded-[2.5rem] bg-white/5 border border-white/5 hover:border-white/20 hover:bg-white/[0.08] transition-all cursor-pointer">
                        <div className="size-14 rounded-[1.5rem] bg-slate-900 flex items-center justify-center mb-8 text-slate-400 group-hover:text-white transition-colors">
                          <User className="size-8" />
                        </div>
                        <h3 className="text-xl font-black text-white uppercase tracking-tight mb-3">{lang === 'id' ? 'Anggota' : 'Member'}</h3>
                        <p className="text-xs text-slate-500 leading-relaxed mb-10 font-medium">{lang === 'id' ? 'Akses dashboard strategi Anda dan panel analitik.' : 'Access your strategy dashboard and analytics panel.'}</p>
                        <div className="flex items-center gap-3 text-white text-[10px] font-black uppercase tracking-widest">
                          <span>{lang === 'id' ? 'Masuk' : 'Sign In'}</span>
                          <ArrowRight className="size-4 group-hover:translate-x-2 transition-transform" />
                        </div>
                      </div>
                      <div className="group p-10 rounded-[2.5rem] bg-indigo-600 border border-indigo-500 hover:bg-indigo-500 transition-all cursor-pointer relative overflow-hidden shadow-2xl shadow-indigo-600/30">
                        <div className="size-14 rounded-[1.5rem] bg-white/20 flex items-center justify-center mb-8 text-white">
                          <CreditCard className="size-8" />
                        </div>
                        <div className="absolute top-8 right-8 px-3 py-1.5 bg-slate-950 rounded-lg text-[9px] font-black uppercase tracking-widest text-white">Viral PRO</div>
                        <h3 className="text-xl font-black text-white uppercase tracking-tight mb-3">{lang === 'id' ? 'Tingkatkan' : 'Upgrade'}</h3>
                        <p className="text-xs text-indigo-100/70 leading-relaxed mb-10 font-medium font-display">{lang === 'id' ? 'Buka limit tak terbatas dan data tren global mendalam.' : 'Unlock unlimited limits and deep global trend data.'}</p>
                        <div className="flex items-center gap-3 text-white text-[10px] font-black uppercase tracking-widest">
                          <span>{lang === 'id' ? 'Mulai Sekarang' : 'Get Started'}</span>
                          <Zap className="size-4 fill-current" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

