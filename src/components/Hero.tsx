import React, { useState } from 'react';
import { ArrowRight, Bot, TrendingUp, Users, Target, ShieldCheck, Sparkles, Play, CheckCircle2, Award } from 'lucide-react';

interface HeroProps {
  onOpenChat: () => void;
  onScrollToSection: (id: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenChat, onScrollToSection }) => {
  const [activePlatform, setActivePlatform] = useState<'instagram' | 'tiktok' | 'ads'>('instagram');

  return (
    <section id="hero" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-slate-950">
      {/* Background Decorative Gradients & Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.18),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Grid line background overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & Primary CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-800/50 text-blue-300 text-xs sm:text-sm font-medium shadow-inner">
              <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
              <span>Agência Líder em Gestão & Marketing Digital em Portugal</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
              Transformamos Redes Sociais em <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">Canais Previsíveis</span> de Vendas.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Planeamento estratégico, criação de vídeos Reels/TikTok, gestão de anúncios no Meta Ads e relatórios de métricas sem complicações. Atraia mais clientes para a sua empresa em Portugal.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <button
                onClick={() => onScrollToSection('contacto')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-base shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 transition-all duration-200 flex items-center justify-center space-x-2.5 active:scale-[0.98]"
              >
                <span>Pedir Proposta Personalizada</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onOpenChat}
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-blue-500 text-slate-200 hover:text-white font-semibold text-base transition-all duration-200 flex items-center justify-center space-x-2.5 shadow-md"
              >
                <Bot className="w-5 h-5 text-blue-400" />
                <span>Esclarecer Dúvidas com AI Agent</span>
              </button>
            </div>

            {/* Key Trust Signals */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-2 sm:gap-4 max-w-lg mx-auto lg:mx-0 text-left">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs sm:text-sm text-slate-300 font-medium">+100 Marcas PT</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs sm:text-sm text-slate-300 font-medium">+340% Alcance</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs sm:text-sm text-slate-300 font-medium">Relatórios Mensais</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Analytics & Reel Mockup Preview */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl p-5 backdrop-blur-xl">
              
              {/* Card Header & Tabs */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-xs text-slate-400 font-mono pl-2">gestaoderedessociais.pt/metrics</span>
                </div>
                <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-2 py-0.5 rounded-full">
                  • Tempo Real
                </span>
              </div>

              {/* Platform Selector */}
              <div className="flex space-x-1 p-1 bg-slate-950 rounded-xl my-4 border border-slate-800">
                <button
                  onClick={() => setActivePlatform('instagram')}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    activePlatform === 'instagram'
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Instagram & Reels
                </button>
                <button
                  onClick={() => setActivePlatform('tiktok')}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    activePlatform === 'tiktok'
                      ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  TikTok Growth
                </button>
                <button
                  onClick={() => setActivePlatform('ads')}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    activePlatform === 'ads'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Meta & Google Ads
                </button>
              </div>

              {/* Tab Metrics Content */}
              {activePlatform === 'instagram' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                      <p className="text-[11px] text-slate-400 uppercase font-semibold">Alcance Mensal</p>
                      <p className="text-xl font-bold text-white pt-1">142.800 <span className="text-xs text-emerald-400 font-normal">+380%</span></p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                      <p className="text-[11px] text-slate-400 uppercase font-semibold">Interações / DMs</p>
                      <p className="text-xl font-bold text-white pt-1">3.490 <span className="text-xs text-emerald-400 font-normal">+215%</span></p>
                    </div>
                  </div>

                  {/* Reel Visual Bar Simulation */}
                  <div className="p-3.5 rounded-xl bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span className="font-semibold flex items-center space-x-1.5">
                        <Play className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
                        <span>Reel Viral: "3 Dicas de Estilo para 2026"</span>
                      </span>
                      <span className="text-xs text-pink-400 font-mono font-bold">89.4k Views</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 rounded-full w-[88%]" />
                    </div>
                  </div>
                </div>
              )}

              {activePlatform === 'tiktok' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                      <p className="text-[11px] text-slate-400 uppercase font-semibold">Visualizações Totais</p>
                      <p className="text-xl font-bold text-white pt-1">290.400 <span className="text-xs text-emerald-400 font-normal">+520%</span></p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                      <p className="text-[11px] text-slate-400 uppercase font-semibold">Seguidores Qualificados</p>
                      <p className="text-xl font-bold text-white pt-1">+4.200 <span className="text-xs text-emerald-400 font-normal">Este mês</span></p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-slate-200">Taxa de Reter Espectador</p>
                      <p className="text-xs text-slate-400">Conteúdo estruturado com Hook nos primeiros 2s</p>
                    </div>
                    <span className="text-sm font-bold text-cyan-400 font-mono">68.2%</span>
                  </div>
                </div>
              )}

              {activePlatform === 'ads' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                      <p className="text-[11px] text-slate-400 uppercase font-semibold">ROAS Médio (Retorno)</p>
                      <p className="text-xl font-bold text-emerald-400 pt-1">4.35x <span className="text-xs text-slate-300 font-normal">(4.35€ p/ 1€)</span></p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                      <p className="text-[11px] text-slate-400 uppercase font-semibold">Leads/Contactos</p>
                      <p className="text-xl font-bold text-white pt-1">184 <span className="text-xs text-emerald-400 font-normal">CPL 2.80€</span></p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-blue-950/40 border border-blue-800/50 flex items-center justify-between text-xs text-blue-200">
                    <span>Pixel & API de Conversão Meta Ativos</span>
                    <span className="font-bold text-emerald-400">Otimizado</span>
                  </div>
                </div>
              )}

              {/* Bottom Quick Callout */}
              <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2 text-slate-300">
                  <Bot className="w-4 h-4 text-blue-400" />
                  <span>Quer ver o potencial da sua empresa?</span>
                </div>
                <button
                  onClick={() => onScrollToSection('auditoria')}
                  className="text-blue-400 font-semibold hover:underline flex items-center space-x-1"
                >
                  <span>Análise Grátis</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
