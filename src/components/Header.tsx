import React, { useState, useEffect } from 'react';
import { Bot, Sparkles, MessageSquare, Menu, X, ArrowRight, ShieldCheck, Phone } from 'lucide-react';

interface HeaderProps {
  onOpenChat: () => void;
  onScrollToSection: (id: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenChat, onScrollToSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onScrollToSection(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-xl py-3'
          : 'bg-slate-950/80 backdrop-blur-sm border-b border-slate-800/60 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('hero')} 
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 p-0.5 shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-200">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300 font-bold text-xl tracking-tight">
                  PT
                </span>
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-lg sm:text-xl text-white tracking-tight">
                  gestaode<span className="text-blue-400">redessociais</span>.pt
                </span>
              </div>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-medium hidden sm:block">
                Marketing & Crescimento Digital
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium text-slate-300">
            <button
              onClick={() => handleNavClick('servicos')}
              className="hover:text-blue-400 transition-colors duration-200"
            >
              Serviços
            </button>
            <button
              onClick={() => handleNavClick('galeria')}
              className="hover:text-purple-400 transition-colors duration-200 flex items-center space-x-1"
            >
              <span>Galeria & Imagens</span>
            </button>
            <button
              onClick={() => handleNavClick('agente-ai')}
              className="hover:text-blue-400 transition-colors duration-200 flex items-center space-x-1 text-blue-300 font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
              <span>Agente AI</span>
            </button>
            <button
              onClick={() => handleNavClick('calculadora')}
              className="hover:text-blue-400 transition-colors duration-200"
            >
              Simulador
            </button>
            <button
              onClick={() => handleNavClick('casos')}
              className="hover:text-blue-400 transition-colors duration-200"
            >
              Resultados
            </button>
            <button
              onClick={() => handleNavClick('planos')}
              className="hover:text-blue-400 transition-colors duration-200"
            >
              Planos
            </button>
            <button
              onClick={() => handleNavClick('contacto')}
              className="hover:text-blue-400 transition-colors duration-200"
            >
              Contacto
            </button>
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* AI Agent Status Pill */}
            <button
              onClick={onOpenChat}
              className="relative group px-3.5 py-2 rounded-full bg-slate-800/80 border border-slate-700/80 text-xs font-medium text-slate-200 hover:border-blue-500/50 hover:bg-slate-800 transition-all duration-200 flex items-center space-x-2"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <Bot className="w-3.5 h-3.5 text-blue-400" />
              <span>Sofia (AI) Online</span>
            </button>

            {/* Proposal CTA */}
            <button
              onClick={() => handleNavClick('contacto')}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-md shadow-blue-600/20 hover:shadow-blue-600/30 transition-all duration-200 flex items-center space-x-1.5 active:scale-[0.98]"
            >
              <span>Pedir Proposta</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={onOpenChat}
              className="p-2 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30"
              title="Abrir Chat Sofia AI"
            >
              <Bot className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900/95 backdrop-blur-xl border-b border-slate-800 px-4 pt-4 pb-6 space-y-3 mt-3 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-2 gap-2 text-sm font-medium">
            <button
              onClick={() => handleNavClick('servicos')}
              className="p-3 text-left rounded-lg bg-slate-800/50 text-slate-200 hover:bg-slate-800"
            >
              Serviços
            </button>
            <button
              onClick={() => handleNavClick('galeria')}
              className="p-3 text-left rounded-lg bg-purple-950/40 text-purple-300 border border-purple-800/40 font-semibold"
            >
              Galeria de Imagens
            </button>
            <button
              onClick={() => handleNavClick('agente-ai')}
              className="p-3 text-left rounded-lg bg-blue-950/40 text-blue-300 border border-blue-800/40 font-semibold flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>Agente AI Sofia</span>
            </button>
            <button
              onClick={() => handleNavClick('calculadora')}
              className="p-3 text-left rounded-lg bg-slate-800/50 text-slate-200 hover:bg-slate-800"
            >
              Simulador ROI
            </button>
            <button
              onClick={() => handleNavClick('casos')}
              className="p-3 text-left rounded-lg bg-slate-800/50 text-slate-200 hover:bg-slate-800"
            >
              Casos de Sucesso
            </button>
            <button
              onClick={() => handleNavClick('planos')}
              className="p-3 text-left rounded-lg bg-slate-800/50 text-slate-200 hover:bg-slate-800"
            >
              Planos & Preços
            </button>
            <button
              onClick={() => handleNavClick('contacto')}
              className="p-3 text-left rounded-lg bg-slate-800/50 text-slate-200 hover:bg-slate-800"
            >
              Contacto
            </button>
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-col space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenChat();
              }}
              className="w-full py-2.5 rounded-xl bg-slate-800 text-blue-400 font-medium text-sm flex items-center justify-center space-x-2 border border-slate-700"
            >
              <Bot className="w-4 h-4" />
              <span>Falar com Agente AI Sofia</span>
            </button>
            <button
              onClick={() => handleNavClick('contacto')}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-sm flex items-center justify-center space-x-2"
            >
              <span>Solicitar Proposta Grátis</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
