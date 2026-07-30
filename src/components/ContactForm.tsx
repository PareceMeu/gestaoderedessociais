import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, ShieldCheck, Clock, MessageSquare, Phone, Mail, MapPin, Sparkles, AlertCircle, Loader2 } from 'lucide-react';
import { ContactFormData } from '../types';

interface ContactFormProps {
  preFilledService?: string;
  preFilledMessage?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ preFilledService, preFilledMessage }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    handle: '',
    service: preFilledService || 'Gestão Integrada de Redes Sociais',
    budget: '500€ - 1.000€ / mês',
    message: preFilledMessage || '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedResponse, setSubmittedResponse] = useState<{ message: string; id: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (preFilledService) {
      setFormData((prev) => ({ ...prev, service: preFilledService }));
    }
  }, [preFilledService]);

  useEffect(() => {
    if (preFilledMessage) {
      setFormData((prev) => ({
        ...prev,
        message: prev.message ? `${prev.message}\n\n[Detalhes AI]: ${preFilledMessage}` : preFilledMessage,
      }));
    }
  }, [preFilledMessage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      setError('Por favor preencha o Nome e o Email.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Falha ao enviar formulário.');
      }

      setSubmittedResponse({ message: data.message, id: data.id });
    } catch (err: any) {
      console.error('Erro ao submeter formulário:', err);
      setError('Ocorreu um erro ao enviar a mensagem. Por favor tente novamente ou contacte por email/WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="py-20 bg-slate-900 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact info & value prop */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-950 border border-blue-800 text-blue-300 text-xs font-semibold">
              <Clock className="w-4 h-4 text-blue-400" />
              <span>Resposta em menos de 24 Horas Úteis</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Solicite uma <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">Proposta Personalizada</span> para a sua Empresa
            </h2>

            <p className="text-slate-300 text-sm leading-relaxed">
              Sem compromisso. A nossa equipa em Portugal analisará o estado atual do seu perfil, concorrência e apresentará o plano com maior garantia de retorno para o seu negócio.
            </p>

            {/* Info Cards */}
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="flex items-start space-x-3 text-slate-300 text-sm">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-blue-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-white">Email Comercial</p>
                  <p className="text-xs text-slate-400">contacto@gestaoderedessociais.pt</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-slate-300 text-sm">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-white">Atendimento Telefónico & WhatsApp</p>
                  <p className="text-xs text-slate-400">+351 910 000 000 (Segunda a Sexta, 09h-18h)</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-slate-300 text-sm">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-purple-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-white">Presença em Portugal</p>
                  <p className="text-xs text-slate-400">Lisboa • Porto • Braga (Atendimento em todo o País)</p>
                </div>
              </div>
            </div>

            {/* Guarantees Box */}
            <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
              <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Garantias da gestaoderedessociais.pt:</span>
              </div>
              <ul className="text-xs text-slate-300 space-y-1">
                <li>• Análise prévia gratuita do perfil antes de adjudicar.</li>
                <li>• Acompanhamento por Account Manager dedicado em Portugal.</li>
                <li>• Relatórios de ROI mensais transparentes e em português.</li>
              </ul>
            </div>

          </div>

          {/* Right Column: Form Container */}
          <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
            
            {submittedResponse ? (
              <div className="space-y-6 text-center py-8 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-500/50 text-emerald-400 flex items-center justify-center mx-auto shadow-xl">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white">Pedido Enviado com Sucesso!</h3>
                  <p className="text-xs text-slate-400 font-mono">ID do Pedido: {submittedResponse.id}</p>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed max-w-md mx-auto">
                  {submittedResponse.message}
                </p>

                <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 max-w-md mx-auto">
                  Entraremos em contacto para o email <strong>{formData.email}</strong> ou por WhatsApp.
                </div>

                <button
                  onClick={() => {
                    setSubmittedResponse(null);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      company: '',
                      handle: '',
                      service: 'Gestão Integrada de Redes Sociais',
                      budget: '500€ - 1.000€ / mês',
                      message: '',
                    });
                  }}
                  className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl"
                >
                  Submeter Novo Pedido
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                <h3 className="text-xl font-bold text-white pb-2 border-b border-slate-800">
                  Formulário de Pedido de Proposta
                </h3>

                {error && (
                  <div className="p-3 bg-red-950/60 border border-red-800 text-red-200 text-xs rounded-xl flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      O seu Nome Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="ex: João Silva"
                      className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-sm rounded-xl px-3.5 py-2.5 outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Endereço de Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="ex: joao@minhaempresa.pt"
                      className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-sm rounded-xl px-3.5 py-2.5 outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Telefone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="ex: +351 912 345 678"
                      className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-sm rounded-xl px-3.5 py-2.5 outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Nome da Empresa / Perfil Instagram
                    </label>
                    <input
                      type="text"
                      value={formData.handle}
                      onChange={(e) => setFormData({ ...formData, handle: e.target.value })}
                      placeholder="ex: @empresa.pt"
                      className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-sm rounded-xl px-3.5 py-2.5 outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Serviço Pretendido
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-sm rounded-xl px-3.5 py-2.5 outline-none focus:border-blue-500"
                    >
                      <option value="Gestão Integrada de Redes Sociais">Gestão Integrada de Redes Sociais</option>
                      <option value="Tráfego Pago & Performance Ads">Tráfego Pago & Performance Ads</option>
                      <option value="Produção de Vídeo & Reels/TikTok">Produção de Vídeo & Reels/TikTok</option>
                      <option value="Análise de Métricas & Dashboard ROI">Análise de Métricas & Dashboard ROI</option>
                      <option value="Estratégia de Marca & Branding">Estratégia de Marca & Branding</option>
                      <option value="Plano Essencial Digital (290€/mês)">Plano Essencial Digital (290€/mês)</option>
                      <option value="Plano Pro Growth (590€/mês)">Plano Pro Growth (590€/mês)</option>
                      <option value="Plano Dominância (990€/mês)">Plano Dominância (990€/mês)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Orçamento Mensal Pretendido
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-sm rounded-xl px-3.5 py-2.5 outline-none focus:border-blue-500"
                    >
                      <option value="250€ - 500€ / mês">250€ - 500€ / mês</option>
                      <option value="500€ - 1.000€ / mês">500€ - 1.000€ / mês</option>
                      <option value="1.000€ - 2.500€ / mês">1.000€ - 2.500€ / mês</option>
                      <option value="2.500€+ / mês">Mais de 2.500€ / mês</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Mensagem / Objetivos do seu Negócio
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Conte-nos brevemente o que pretende alcançar ou quais as principais dificuldades do seu perfil atual..."
                    className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-sm rounded-xl p-3.5 outline-none focus:border-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-base shadow-xl shadow-blue-600/25 transition-all flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>A enviar o pedido...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Enviar Pedido de Proposta Grátis</span>
                    </>
                  )}
                </button>

                <p className="text-[11px] text-slate-400 text-center">
                  Garantimos total privacidade dos seus dados ao abrigo do RGPD. Resposta garantida em 24h úteis.
                </p>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
