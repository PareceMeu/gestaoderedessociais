import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, User, MessageSquare, ArrowRight, RefreshCw, CheckCircle2, Shield, X, PhoneCall } from 'lucide-react';
import { ChatMessage } from '../types';
import { QUICK_CHAT_SUGGESTIONS } from '../data/mockData';

interface AIAgentChatProps {
  isOpenFloating?: boolean;
  onCloseFloating?: () => void;
  onPreFillFormWithContext?: (topic: string) => void;
  onScrollToContact: () => void;
  mode?: 'section' | 'floating';
}

export const AIAgentChat: React.FC<AIAgentChatProps> = ({
  isOpenFloating = false,
  onCloseFloating,
  onPreFillFormWithContext,
  onScrollToContact,
  mode = 'section',
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'agent',
      text: 'Olá! Sou a Sofia, a consultora virtual da gestaoderedessociais.pt. 👋\n\nEstou aqui para esclarecer todas as suas dúvidas sobre a gestão profissional das suas redes sociais em Portugal, campanhas de tráfego pago, vídeos Reels/TikTok e relatórios de métricas.\n\nQual é o seu setor de atividade ou o que gostava de alcançar com a sua marca?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestsForm: true,
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInputText('');
    setIsLoading(true);

    try {
      // Send chat history and message to API
      const history = messages.map((m) => ({
        sender: m.sender,
        text: m.text,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text.trim(),
          history,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Falha ao responder.');
      }

      const agentMessage: ChatMessage = {
        id: `agent-${Date.now()}`,
        sender: 'agent',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestsForm: true,
      };

      setMessages((prev) => [...prev, agentMessage]);
    } catch (err: any) {
      console.error('Erro no agent chat:', err);
      const errorMessage: ChatMessage = {
        id: `error-${Date.now()}`,
        sender: 'agent',
        text: 'Lamento, tive uma pequena oscilação de ligação. Contudo, a melhor forma de analisarmos o seu caso é preenchendo o nosso formulário de contacto para enviarmos uma proposta personalizada em 24h!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestsForm: true,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTransferToForm = (customText?: string) => {
    if (onPreFillFormWithContext) {
      const summaryText = customText || messages.filter(m => m.sender === 'user').map(m => m.text).join(' | ') || 'Dúvidas e orçamento discutidos com a Sofia AI';
      onPreFillFormWithContext(summaryText);
    }
    if (onCloseFloating) {
      onCloseFloating();
    }
    onScrollToContact();
  };

  const chatContent = (
    <div className="flex flex-col h-full bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-slate-900 via-slate-850 to-blue-950 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 p-0.5 shadow-md shadow-blue-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-blue-400">
                <Bot className="w-6 h-6" />
              </div>
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-slate-900"></span>
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-bold text-white text-base">Sofia</h3>
              <span className="text-[10px] bg-blue-900/60 border border-blue-700/50 text-blue-300 font-semibold px-2 py-0.5 rounded-full flex items-center space-x-1">
                <Sparkles className="w-2.5 h-2.5 text-blue-400" />
                <span>AI GestãoRedesPT</span>
              </span>
            </div>
            <p className="text-xs text-slate-400">Especialista Virtual • Responde em segundos</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {mode === 'floating' && onCloseFloating && (
            <button
              onClick={onCloseFloating}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 max-h-[460px] min-h-[320px] bg-slate-950/60">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} space-y-1.5`}
          >
            <div className="flex items-center space-x-2 text-[11px] text-slate-400">
              {msg.sender === 'agent' ? (
                <span className="flex items-center space-x-1 text-blue-400 font-medium">
                  <Bot className="w-3 h-3" />
                  <span>Sofia (Agente AI)</span>
                </span>
              ) : (
                <span className="flex items-center space-x-1 text-slate-300 font-medium">
                  <User className="w-3 h-3" />
                  <span>Você</span>
                </span>
              )}
              <span>•</span>
              <span>{msg.timestamp}</span>
            </div>

            <div
              className={`max-w-[88%] sm:max-w-[80%] rounded-2xl p-3.5 text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-none shadow-md'
                  : 'bg-slate-850 border border-slate-750 text-slate-200 rounded-tl-none shadow-md'
              }`}
            >
              <div className="whitespace-pre-wrap">{msg.text}</div>

              {/* Form Invite Callout for Agent Messages */}
              {msg.sender === 'agent' && msg.suggestsForm && (
                <div className="mt-3 pt-3 border-t border-slate-700/60 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
                  <span className="text-xs text-blue-300 font-medium flex items-center space-x-1">
                    <Shield className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>Proposta sem compromisso em 24h</span>
                  </span>
                  <button
                    onClick={() => handleTransferToForm(msg.text)}
                    className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs transition-all flex items-center justify-center space-x-1.5 shadow"
                  >
                    <span>Preencher Formulário</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Typing Loading Indicator */}
        {isLoading && (
          <div className="flex items-center space-x-2 text-slate-400 text-xs p-2">
            <Bot className="w-4 h-4 text-blue-400 animate-bounce" />
            <span className="italic">Sofia a analisar e a escrever a resposta...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts Chips */}
      <div className="p-3 bg-slate-900 border-t border-slate-800">
        <p className="text-[11px] text-slate-400 font-medium mb-2 flex items-center space-x-1">
          <Sparkles className="w-3 h-3 text-blue-400" />
          <span>Perguntas frequentes (clique para enviar):</span>
        </p>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_CHAT_SUGGESTIONS.map((suggestion, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(suggestion)}
              disabled={isLoading}
              className="text-xs bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white px-2.5 py-1 rounded-full border border-slate-700 transition-colors text-left truncate max-w-full"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Input Box */}
      <div className="p-3 bg-slate-950 border-t border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center space-x-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Escreva a sua dúvida à Sofia (ex: orçamento para clínica, reels...)"
            disabled={isLoading}
            className="flex-1 bg-slate-900 border border-slate-750 focus:border-blue-500 text-slate-100 placeholder-slate-500 text-sm rounded-xl px-4 py-2.5 outline-none transition-colors"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="p-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl transition-all shadow-md flex items-center justify-center shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        {/* Direct Contact Button fallback */}
        <div className="mt-2 text-center">
          <button
            onClick={() => handleTransferToForm()}
            className="text-xs text-slate-400 hover:text-blue-400 transition-colors underline"
          >
            Preferes ir direto para o formulário de contacto? Clique aqui
          </button>
        </div>
      </div>
    </div>
  );

  // If floating mode
  if (mode === 'floating') {
    if (!isOpenFloating) return null;
    return (
      <div className="fixed bottom-20 right-4 sm:right-6 w-[92vw] sm:w-[420px] z-50 animate-in fade-in slide-in-from-bottom-5 duration-300">
        {chatContent}
      </div>
    );
  }

  // Section mode embedded on page
  return (
    <section id="agente-ai" className="py-16 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-950 border border-blue-800 text-blue-300 text-xs font-semibold">
            <Bot className="w-4 h-4 text-blue-400" />
            <span>Atendimento Inteligente 24/7</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Esclareça Dúvidas com a <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Agente AI Sofia</span>
          </h2>
          <p className="text-slate-300 text-base">
            Pergunte sobre preços de gestão, formatos de Reels, campanhas de anúncios ou como aumentar o alcance da sua empresa em Portugal.
          </p>
        </div>

        {/* Embedded Chat Container */}
        <div className="max-w-4xl mx-auto shadow-2xl">
          {chatContent}
        </div>

      </div>
    </section>
  );
};
