import React, { useState } from 'react';
import { Calculator, Check, ArrowRight, Sparkles, TrendingUp, DollarSign, Layers } from 'lucide-react';

interface InteractiveCalculatorProps {
  onSelectPlanAndPreFill: (planName: string, details: string) => void;
  onScrollToContact: () => void;
}

export const InteractiveCalculator: React.FC<InteractiveCalculatorProps> = ({
  onSelectPlanAndPreFill,
  onScrollToContact,
}) => {
  const [goal, setGoal] = useState<'vendas' | 'leads' | 'autoridade'>('vendas');
  const [platforms, setPlatforms] = useState<string[]>(['Instagram', 'Meta Ads']);
  const [videos, setVideos] = useState<number>(8);
  const [adsBudget, setAdsBudget] = useState<string>('300');

  const availablePlatforms = ['Instagram', 'TikTok', 'Meta Ads', 'Google Ads', 'LinkedIn', 'Facebook'];

  const togglePlatform = (p: string) => {
    if (platforms.includes(p)) {
      if (platforms.length > 1) {
        setPlatforms(platforms.filter((item) => item !== p));
      }
    } else {
      setPlatforms([...platforms, p]);
    }
  };

  // Determine estimated recommended plan
  const getCalculatedRecommendation = () => {
    const platCount = platforms.length;
    let recommendedPlan = 'Essencial Digital (290€/mês)';
    let estimatedReach = '20.000 - 50.000';
    let estimatedLeads = '25 - 60 contactos/mês';

    if (platCount >= 4 || videos >= 12 || parseInt(adsBudget) >= 500) {
      recommendedPlan = 'Dominância de Mercado (990€/mês)';
      estimatedReach = '150.000 - 450.000';
      estimatedLeads = '120 - 300+ contactos/mês';
    } else if (platCount >= 2 || videos >= 8 || parseInt(adsBudget) >= 200) {
      recommendedPlan = 'Pro Growth (590€/mês) ★ Mais Indicado';
      estimatedReach = '60.000 - 180.000';
      estimatedLeads = '60 - 150 contactos/mês';
    }

    return { recommendedPlan, estimatedReach, estimatedLeads };
  };

  const { recommendedPlan, estimatedReach, estimatedLeads } = getCalculatedRecommendation();

  const handleApplyToForm = () => {
    const details = `Simulação no site: Objetivo [${goal.toUpperCase()}], Redes [${platforms.join(', ')}], Vídeos [${videos}/mês], Orçamento Anúncios [${adsBudget}€/mês]. Plano sugerido: ${recommendedPlan}`;
    onSelectPlanAndPreFill(recommendedPlan, details);
    onScrollToContact();
  };

  return (
    <section id="calculadora" className="py-16 bg-slate-900 border-t border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-950 border border-indigo-800 text-indigo-300 text-xs font-semibold">
            <Calculator className="w-4 h-4 text-indigo-400" />
            <span>Simulador de Investimento & Retorno em Portugal</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Monte o Plano Ideal para a sua <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">Empresa</span>
          </h2>
          <p className="text-slate-300 text-base">
            Selecione os objetivos e canais pretendidos para calcular a estimativa de alcance e o plano recomendado.
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-6">
            
            {/* 1. Goal */}
            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-2">
                1. Qual o principal objetivo do seu negócio?
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setGoal('vendas')}
                  className={`p-3 rounded-xl border text-xs font-semibold transition-all ${
                    goal === 'vendas'
                      ? 'bg-blue-600 border-blue-500 text-white shadow-md'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  Mais Vendas / E-commerce
                </button>
                <button
                  type="button"
                  onClick={() => setGoal('leads')}
                  className={`p-3 rounded-xl border text-xs font-semibold transition-all ${
                    goal === 'leads'
                      ? 'bg-blue-600 border-blue-500 text-white shadow-md'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  Geração de Leads B2B / Serviços
                </button>
                <button
                  type="button"
                  onClick={() => setGoal('autoridade')}
                  className={`p-3 rounded-xl border text-xs font-semibold transition-all ${
                    goal === 'autoridade'
                      ? 'bg-blue-600 border-blue-500 text-white shadow-md'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  Autoridade & Seguidores
                </button>
              </div>
            </div>

            {/* 2. Platforms */}
            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-2">
                2. Quais as redes sociais pretendidas?
              </label>
              <div className="flex flex-wrap gap-2">
                {availablePlatforms.map((plat) => {
                  const isSelected = platforms.includes(plat);
                  return (
                    <button
                      key={plat}
                      type="button"
                      onClick={() => togglePlatform(plat)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center space-x-1.5 ${
                        isSelected
                          ? 'bg-indigo-600/30 border-indigo-500 text-indigo-200'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 text-indigo-400" />}
                      <span>{plat}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Video Volume */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-semibold text-slate-200">
                  3. Quantidade de Vídeos Reels / TikToks editados por mês:
                </label>
                <span className="text-sm font-bold text-blue-400 font-mono">{videos} vídeos/mês</span>
              </div>
              <input
                type="range"
                min="0"
                max="20"
                step="2"
                value={videos}
                onChange={(e) => setVideos(parseInt(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
            </div>

            {/* 4. Ads Budget */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-semibold text-slate-200">
                  4. Orçamento mensal previsto para Anúncios (Tráfego Pago):
                </label>
                <span className="text-sm font-bold text-emerald-400 font-mono">{adsBudget}€ / mês</span>
              </div>
              <select
                value={adsBudget}
                onChange={(e) => setAdsBudget(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-sm rounded-xl p-3 outline-none focus:border-blue-500"
              >
                <option value="0">Ainda não pretendo investir em anúncios</option>
                <option value="150">150€ a 300€ / mês (Local / Teste)</option>
                <option value="300">300€ a 600€ / mês (Recomendado PMEs)</option>
                <option value="1000">1.000€+ / mês (Escala Nacional)</option>
              </select>
            </div>

          </div>

          {/* Results Summary Column */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-xl">
            <div className="space-y-6">
              <div className="flex items-center space-x-2 text-xs font-bold text-blue-400 uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Resultado da Simulação</span>
              </div>

              <div>
                <p className="text-xs text-slate-400">Plano Recomendado:</p>
                <p className="text-xl font-extrabold text-white pt-1">{recommendedPlan}</p>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-800/80">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-300">Estimativa de Alcance Orgânico + Ads:</span>
                  <span className="text-xs font-bold text-emerald-400 font-mono">{estimatedReach}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-300">Potencial de Novas Leads / Mensagens:</span>
                  <span className="text-xs font-bold text-emerald-400 font-mono">{estimatedLeads}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-300">Relatório Mensal de ROI:</span>
                  <span className="text-xs font-semibold text-blue-400">Incluído</span>
                </div>
              </div>

              <div className="p-3 bg-blue-950/50 border border-blue-800/50 rounded-xl text-xs text-blue-200">
                💡 Esta simulação é ajustada pela nossa equipa no formulário para garantir que só paga pelos canais de que realmente precisa.
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={handleApplyToForm}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-sm shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center space-x-2"
              >
                <span>Pedir Proposta com esta Simulação</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
