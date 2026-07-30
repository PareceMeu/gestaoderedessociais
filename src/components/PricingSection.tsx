import React from 'react';
import { PRICING_PLANS } from '../data/mockData';
import { Check, Star, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  return (
    <section id="planos" className="py-20 bg-slate-950 relative overflow-hidden">
      
      {/* Glow background */}
      <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-950 border border-blue-800 text-blue-300 text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span>Investimento Transparente & Sem Fidelização Abusiva</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Planos Adaptados ao <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">Tamanho da sua Marca</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Escolha o plano ideal para a sua empresa ou peça uma proposta sob medida com suporte 100% em Portugal.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                plan.popular
                  ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-blue-950/80 border-2 border-blue-500 shadow-2xl shadow-blue-500/10 lg:-translate-y-2'
                  : 'bg-slate-900 border border-slate-800 shadow-xl'
              }`}
            >
              {/* Popular Badge */}
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-extrabold text-[11px] px-3.5 py-1 rounded-full shadow-md flex items-center space-x-1 uppercase tracking-wider">
                  <Star className="w-3 h-3 text-amber-300 fill-amber-300" />
                  <span>{plan.badge}</span>
                </div>
              )}

              <div>
                <div className="text-center pb-6 border-b border-slate-800">
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-xs text-slate-400 mb-4">{plan.recommendedFor}</p>
                  
                  <div className="flex items-baseline justify-center space-x-1">
                    <span className="text-4xl sm:text-5xl font-extrabold text-white font-mono">{plan.price}</span>
                    <span className="text-xs text-slate-400 font-medium">{plan.period}</span>
                  </div>

                  <p className="text-xs text-slate-300 mt-3 italic">{plan.tagline}</p>
                </div>

                {/* Features list */}
                <div className="py-6 space-y-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                    O que está incluído:
                  </span>
                  <ul className="space-y-2.5">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="text-xs sm:text-sm text-slate-300 flex items-start space-x-2.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action button */}
              <div className="pt-4 border-t border-slate-800">
                <button
                  onClick={() => onSelectPlan(`${plan.name} (${plan.price}${plan.period})`)}
                  className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all shadow-md flex items-center justify-center space-x-2 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-600/30'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Custom enterprise banner */}
        <div className="mt-12 max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-bold text-white">Precisa de um plano para rede de lojas ou orçamento à medida?</h4>
            <p className="text-xs text-slate-300">Estruturamos propostas personalizadas com sessões presenciais de captação de imagem em Lisboa, Porto e Braga.</p>
          </div>
          <button
            onClick={() => onSelectPlan('Plano Enterprise Personalizado')}
            className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white border border-slate-700 font-semibold text-xs transition-all shrink-0 flex items-center space-x-2"
          >
            <span>Pedir Orçamento Sob Medida</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
