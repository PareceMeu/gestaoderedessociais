import React from 'react';
import { CASE_STUDIES } from '../data/mockData';
import { Award, MapPin, TrendingUp, Quote, ArrowRight } from 'lucide-react';

interface CaseStudiesSectionProps {
  onScrollToContact: () => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({ onScrollToContact }) => {
  return (
    <section id="casos" className="py-20 bg-slate-900 border-t border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-300 text-xs font-semibold">
            <Award className="w-4 h-4 text-emerald-400" />
            <span>Casos de Sucesso Comprovados em Portugal</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Resultados Reais de <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Empresas Nacionais</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Veja como ajudámos marcas em Lisboa, Porto e por todo o país a multiplicarem o seu faturamento e presença digital.
          </p>
        </div>

        {/* Case Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CASE_STUDIES.map((cs) => (
            <div
              key={cs.id}
              className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between group hover:border-emerald-500/40 transition-all duration-300"
            >
              {/* Image & Metric overlay */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={cs.image}
                  alt={cs.clientName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                
                {/* Metric Badge */}
                <div className="absolute bottom-3 left-4 bg-emerald-950/90 border border-emerald-700/80 backdrop-blur-md px-3 py-1.5 rounded-xl text-white shadow-lg">
                  <p className="text-[10px] text-emerald-300 uppercase font-semibold">{cs.metricLabel}</p>
                  <p className="text-xl font-extrabold text-emerald-400 font-mono">{cs.metricValue}</p>
                </div>

                <div className="absolute top-3 right-4 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] text-slate-300 border border-slate-700 flex items-center space-x-1">
                  <MapPin className="w-3 h-3 text-red-400" />
                  <span>{cs.location}</span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">{cs.niche}</span>
                    <span className="text-xs text-slate-400">Prazo: {cs.timeframe}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">{cs.clientName}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">{cs.description}</p>

                  {/* Platforms */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {cs.platforms.map((p, idx) => (
                      <span key={idx} className="text-[10px] bg-slate-900 border border-slate-800 text-slate-300 px-2 py-0.5 rounded-md">
                        {p}
                      </span>
                    ))}
                  </div>

                  {/* Quote */}
                  <div className="p-3 bg-slate-900/80 border-l-2 border-emerald-500 rounded-r-xl space-y-1">
                    <Quote className="w-4 h-4 text-emerald-400 opacity-60" />
                    <p className="text-xs text-slate-300 italic">"{cs.quote}"</p>
                    <p className="text-[10px] text-slate-400 font-semibold text-right">— {cs.authorRole}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-900">
                  <button
                    onClick={onScrollToContact}
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600 hover:text-white border border-slate-800 text-slate-200 font-semibold text-xs transition-all flex items-center justify-center space-x-1.5"
                  >
                    <span>Quero Resultados Semelhantes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
