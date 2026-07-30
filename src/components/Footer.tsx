import React, { useState } from 'react';
import { Bot, Mail, Phone, MapPin, ShieldCheck, ArrowUp, Sparkles } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (id: string) => void;
  onOpenChat: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollToSection, onOpenChat }) => {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={scrollToTop}>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 p-0.5 shadow-md">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-bold text-lg text-blue-400">
                  PT
                </div>
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">
                gestaode<span className="text-blue-400">redessociais</span>.pt
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Agência portuguesa de referência em gestão de redes sociais, criação de conteúdos estratégicos em vídeo (Reels/TikTok), tráfego pago (Meta/Google Ads) e análise contínua de ROI.
            </p>

            <div className="flex items-center space-x-2 pt-2">
              <button
                onClick={onOpenChat}
                className="px-3.5 py-1.5 rounded-full bg-blue-950 border border-blue-800 text-blue-300 text-xs font-semibold hover:border-blue-500 transition-all flex items-center space-x-1.5"
              >
                <Bot className="w-3.5 h-3.5 text-blue-400" />
                <span>Atendimento com Sofia AI</span>
              </button>
            </div>
          </div>

          {/* Nav Col 1 */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Serviços Chave</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onScrollToSection('servicos')} className="hover:text-blue-400 transition-colors">
                  Gestão de Instagram & TikTok
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('servicos')} className="hover:text-blue-400 transition-colors">
                  Tráfego Pago Meta & Google Ads
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('servicos')} className="hover:text-blue-400 transition-colors">
                  Edição de Vídeo Reels & Shorts
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('servicos')} className="hover:text-blue-400 transition-colors">
                  Relatórios de ROI & Métricas
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('servicos')} className="hover:text-blue-400 transition-colors">
                  Estratégia & Branding
                </button>
              </li>
            </ul>
          </div>

          {/* Nav Col 2 */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">A Agência</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onScrollToSection('galeria')} className="hover:text-purple-400 transition-colors font-medium text-purple-300">
                  Galeria de Conteúdos & Imagens
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('agente-ai')} className="hover:text-blue-400 transition-colors">
                  Agente AI Sofia
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('calculadora')} className="hover:text-blue-400 transition-colors">
                  Simulador de Orçamento
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('auditoria')} className="hover:text-blue-400 transition-colors">
                  Auditoria AI Instantânea
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('casos')} className="hover:text-blue-400 transition-colors">
                  Casos de Sucesso PT
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('planos')} className="hover:text-blue-400 transition-colors">
                  Planos & Preços
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Localização & Contactos</h4>
            <div className="space-y-2 text-xs">
              <p className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>Lisboa & Porto, Portugal</span>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>contacto@gestaoderedessociais.pt</span>
              </p>
              <p className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>+351 910 000 000</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} gestaoderedessociais.pt - Todos os direitos reservados. Feito para marcas em Portugal.</p>

          <div className="flex items-center space-x-6">
            <button
              onClick={() => setShowPrivacyModal(true)}
              className="hover:text-slate-300 transition-colors"
            >
              Política de Privacidade & RGPD
            </button>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
              title="Voltar ao Topo"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Privacy Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>Privacidade & Proteção de Dados (RGPD)</span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              A gestaoderedessociais.pt respeita rigorosamente o Regulamento Geral sobre a Proteção de Dados (RGPD). Os dados submetidos nos nossos formulários de contacto e interações com a Agente AI destinam-se exclusivamente à preparação de propostas comerciais e análise de perfis solicitados pelos utilizadores.
            </p>
            <div className="text-right pt-2">
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-semibold"
              >
                Compreendido
              </button>
            </div>
          </div>
        </div>
      )}

    </footer>
  );
};
