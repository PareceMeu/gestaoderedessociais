import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK lazily / safely with error handling
const getGenAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is not defined in environment variables.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Routes

// 1. AI Agent Chat Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Mensagem é obrigatória." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: "Chave de API Gemini não configurada no servidor. Por favor verifique as definições.",
      });
    }

    const ai = getGenAI();

    const systemInstruction = `Tu és a Sofia, a Agente AI Oficial do site https://gestaoderedessociais.pt/ - a agência de referência em Portugal para Gestão de Redes Sociais, Análise de Métricas, Tráfego Pago (Meta Ads & Google Ads) e Estratégia Digital.

As tuas funções principais:
1. Responder com clareza, entusiasmo profissional e tom de consultora perita em Português de Portugal (PT-PT).
2. Esclarecer dúvidas sobre:
   - Gestão de Instagram, TikTok, LinkedIn, Facebook e YouTube.
   - Criação de conteúdos (Reels, TikToks, Design, Copywriting persuasivo).
   - Análise de métricas, ROI, alcance e taxa de conversão.
   - Tráfego pago (Meta Ads, Google Ads) para aumentar vendas e leads.
   - Pacotes e valores aproximados (Starter a partir de 290€/mês, Pro Growth a partir de 590€/mês, Enterprise sob medida).
3. CONVITE CRUCIAL AO FORMULÁRIO:
   Em QUASE TODAS as respostas (especialmente quando o cliente fala do seu negócio, pede orçamento ou quer saber como começar), CONVIDA-O simpatia a preencher o formulário de contacto do site para receber uma análise gratuita do perfil e uma proposta sob medida em 24h.
4. Mantém as respostas estruturadas com pontos simples e parágrafos curtos fáceis de ler no telemóvel. Use emojis adequados moderadamente.`;

    // Format chat contents
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((item: { sender: string; text: string }) => {
        contents.push({
          role: item.sender === "user" ? "user" : "model",
          parts: [{ text: item.text }],
        });
      });
    }
    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text || "Desculpe, não consegui processar a resposta neste momento. Por favor tente novamente ou preencha o formulário de contacto.";

    return res.json({ reply });
  } catch (error: any) {
    console.error("Erro na API Chat Gemini:", error);
    return res.status(500).json({
      error: "Ocorreu um erro ao comunicar com a Sofia. Por favor tente mais tarde.",
      details: error?.message,
    });
  }
});

// 2. Instant Social Media Profile / Niche AI Audit Endpoint
app.post("/api/audit", async (req, res) => {
  try {
    const { handle, niche, goal } = req.body;
    if (!niche) {
      return res.status(400).json({ error: "Setor de atividade é obrigatório." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "Chave Gemini não disponível." });
    }

    const ai = getGenAI();
    const prompt = `Gera um Mini-Diagnóstico Estratégico de Redes Sociais em Português de Portugal para o negócio:
- Perfil/Marca: ${handle || "Empresa sem identificador especificado"}
- Setor: ${niche}
- Objetivo Principal: ${goal || "Crescimento de Vendas e Autoridade"}

Fornece 3 recomendações acionáveis de alto impacto para Instagram/TikTok, 2 ideias de conteúdos em vídeo Reels/Shorts de alta conversão, e uma estimativa do tipo de campanha de Tráfego Pago recomendada.
Finaliza convidando a solicitar a auditoria completa no formulário do site gestaoderedessociais.pt.
Responde em formato JSON estruturado com os campos: "summary", "recommendations" (array de 3 strings), "videoIdeas" (array de 2 strings), "adStrategy" (string), "ctaText" (string).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const resultText = response.text || "{}";
    const auditData = JSON.parse(resultText);
    return res.json({ success: true, audit: auditData });
  } catch (error: any) {
    console.error("Erro na Auditoria AI:", error);
    return res.status(500).json({
      error: "Erro ao gerar auditoria instantânea. Preencha o formulário para auditoria manual gratuita.",
    });
  }
});

// 3. Contact Form Submission Endpoint
app.post("/api/contact", (req, res) => {
  const { name, email, phone, company, handle, service, budget, message } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ error: "Nome e Email são obrigatórios." });
  }

  // Simulate contact storing / dispatching
  console.log("Novo pedido de proposta recebido em gestaoderedessociais.pt:", {
    name,
    email,
    phone,
    company,
    handle,
    service,
    budget,
    message,
    timestamp: new Date().toISOString(),
  });

  return res.json({
    success: true,
    message: "Pedido de proposta enviado com sucesso! A nossa equipa entrará em contacto em menos de 24 horas úteis com uma análise personalizada do seu perfil.",
    id: `PROP-${Math.floor(100000 + Math.random() * 900000)}`,
  });
});

// Vite & Static file handling setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor gestaoderedessociais.pt a correr em http://0.0.0.0:${PORT}`);
  });
}

startServer();
