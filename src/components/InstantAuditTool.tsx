import React, { useState } from 'react';
import { Search, Sparkles, CheckCircle2, Video, Target, ArrowRight, AlertCircle, Loader2 } from 'lucide-react';
import { AuditData } from '../types';

interface InstantAuditToolProps {
  onScrollToContactWithTopic: (topic: string) => void;
}

export const InstantAuditTool: React.FC<InstantAuditToolProps> = ({ onScrollToContactWithTopic }) => {
  const [handle, setHandle] = useState('');
  const [niche, setNiche] = useState('Moda & E-commerce');
  const [goal, setGoal] = useState('Vendas e Clientes Locais');
  const [isLoading, setIsLoading] = useState(false);
  const [auditResult, setAuditResult] = useState<AuditData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const niches = [
    'Moda & E-commerce',
    'Saúde, Clínica & Estética',
    'Imobiliária & Arquitetura',
    'Restaurante, Hotelaria & Gastronomia',
    'Serviços B2B & Consultoria',
    'Fitness & Bem-Estar',
    'Educação & Cursos Online',
    'Outro Setor'
  ];

  const handleRunAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!niche) return;

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          handle,
          niche,
          goal,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Falha ao gerar auditoria.');
      }

      setAuditResult(data.audit);
    } catch (err: any) {
      console.error('Erro ao gerar auditoria:', err);
      setError('Não foi possível gerar a pré-auditoria em tempo real. Pode contudo solicitar a auditoria manual completa no formulário!');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRequestFullAudit = () => {
    const topic = `Auditoria Solicitada para [${handle || 'Perfil PT'}] no setor de [${niche}]. Objetivo: ${goal}`;
    onScrollToContactWithTopic(topic);
  };

  return (
    <section id="auditoria" className="py-16 bg-slate-950 relative overflow-hidden border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-300 text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Diagnóstico Instantâneo com AI</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Auditoria AI de Perfil & Estratégia em <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">10 Segundos</span>
          </h2>
          <p className="text-slate-300 text-base">
            Introduza o seu Instagram ou setor de atividade para obter de imediato 3 recomendações personalizadas da nossa inteligência artificial.
          </p>
        </div>

        {/* Form Container */}
        <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl">
          <form onSubmit={handleRunAudit} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
            
            <div className="sm:col-span-4">
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Nome ou Perfil Instagram (Opcional):
              </label>
              <input
                type="text"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="ex: @o.meu.negocio"
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-500 text-sm rounded-xl px-3.5 py-2.5 outline-none focus:border-emerald-500"
              />
            </div>

            <div className="sm:col-span-5">
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Setor do seu Negócio:
              </label>
              <select
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-sm rounded-xl px-3.5 py-2.5 outline-none focus:border-emerald-500"
              >
                {niches.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-3">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-emerald-600/20 flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>A analisar...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    <span>Gerar Análise</span>
                  </>
                )}
              </button>
            </div>

          </form>

          {/* Errors if any */}
          {error && (
            <div className="mt-4 p-3 bg-red-950/60 border border-red-800/60 rounded-xl text-red-200 text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Generated Results Box */}
          {auditResult && (
            <div className="mt-6 p-5 bg-slate-950 border border-emerald-800/50 rounded-xl space-y-4 animate-in fade-in duration-300">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="text-xs font-bold text-emerald-400 flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Diagnóstico Estratégico AI Gerado</span>
                </span>
                <span className="text-[11px] text-slate-400">Para: {handle || niche}</span>
              </div>

              {/* Recommendations */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                  Recomendações Chave de Alto Impacto:
                </h4>
                <ul className="space-y-1.5">
                  {auditResult.recommendations?.map((rec, i) => (
                    <li key={i} className="text-xs text-slate-300 flex items-start space-x-2">
                      <span className="text-emerald-400 font-bold shrink-0">{i + 1}.</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Video Ideas */}
              {auditResult.videoIdeas && auditResult.videoIdeas.length > 0 && (
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg space-y-1">
                  <span className="text-xs font-semibold text-purple-300 flex items-center space-x-1">
                    <Video className="w-3.5 h-3.5 text-purple-400" />
                    <span>Ideias de Vídeos Reels / TikTok para o seu Setor:</span>
                  </span>
                  <ul className="text-xs text-slate-300 space-y-1 pl-4 list-disc">
                    {auditResult.videoIdeas.map((idea, idx) => (
                      <li key={idx}>{idea}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Ad strategy */}
              {auditResult.adStrategy && (
                <p className="text-xs text-slate-300 italic">
                  <strong className="text-blue-400 not-italic">Estratégia Ads Sugerida:</strong> {auditResult.adStrategy}
                </p>
              )}

              {/* CTA button */}
              <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs text-slate-400">
                  Quer que a nossa equipa execute este plano pelo seu negócio?
                </p>
                <button
                  onClick={handleRequestFullAudit}
                  className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-xl transition-all shadow flex items-center space-x-1.5"
                >
                  <span>Solicitar Auditoria Manual Gratuita</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};
