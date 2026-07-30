import { ServiceItem, PricingPlan, CaseStudy, GalleryItem } from '../types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'gestao-redes',
    title: 'Gestão Integrada de Redes Sociais',
    badge: 'Serviço Central',
    tagline: 'Presença constante, profissional e orientada ao envolvimento do seu público-alvo.',
    description: 'Cuidamos do seu perfil de A a Z: desde o planeamento do calendário editorial à criação visual, copywriting otimizado, agendamento de publicações e gestão comunitária de comentários e mensagens.',
    icon: 'Share2',
    deliverables: [
      'Calendário Editorial Mensal com aprovação prévia',
      'Design gráfico exclusivo alinhado com a sua marca',
      'Copywriting persuasivo focado em ação e conversão',
      'Agendamento e monitorização constante de DMs',
      'Publicação em Instagram, TikTok, LinkedIn, Facebook'
    ],
    kpis: ['+340% Alcance Médio', '+180% Envolvimento das Publicações', '+2.4x Mensagens de Clientes'],
    color: 'from-blue-600 to-indigo-600'
  },
  {
    id: 'trafego-pago',
    title: 'Tráfego Pago & Performance Ads',
    badge: 'Máximo ROI',
    tagline: 'Transforme o seu orçamento em leads qualificadas e vendas mensuráveis.',
    description: 'Gestão especializada de campanhas no Meta Ads (Instagram & Facebook), Google Search/Shopping e TikTok Ads. Otimização contínua de CPL (Custo por Lead) e ROAS (Retorno do Investimento em Anúncios).',
    icon: 'TrendingUp',
    deliverables: [
      'Configuração avançada de Pixels e APIs de Conversão',
      'Criação de anúncios em vídeo, carrossel e imagens estáticas',
      'Testes A/B de públicos e criativos em tempo real',
      'Gestão rigorosa do orçamento publicitário',
      'Relatório semanal e mensal de Vendas / Leads geradas'
    ],
    kpis: ['ROAS Médio de 4.2x em E-commerce', 'Redução do Custo por Lead em até 45%', 'Segmentação Ultra-Precisa em PT'],
    color: 'from-indigo-600 to-purple-600'
  },
  {
    id: 'video-reels',
    title: 'Produção de Vídeo & Reels / TikTok',
    badge: 'Formato Mais Relevante',
    tagline: 'Capte a atenção em 3 segundos com vídeos verticais que viralizam e vendem.',
    description: 'Edição profissional de Reels, TikToks e Shorts com hooks atraentes, legendas dinâmicas, músicas em tendência e narrativas visuais pensadas para reter a atenção do seu cliente.',
    icon: 'Video',
    deliverables: [
      'Guiões estratégicos de conteúdo em vídeo',
      'Edição com ritmo dinâmico, legendas PT e efeitos',
      'Adaptação ao algoritmo do TikTok e Instagram Reels',
      'Orientação para gravação em telemóvel ou sessões presenciais',
      'Captação presencial (sob consulta nas áreas de Lisboa e Porto)'
    ],
    kpis: ['5x Mais Visualizações Orgânicas', 'Aumento de Retenção do Espectador', 'Alcance Viral de Não-Seguidores'],
    color: 'from-purple-600 to-pink-600'
  },
  {
    id: 'analise-metricas',
    title: 'Análise de Métricas & Dashboard ROI',
    badge: 'Decisões Baseadas em Dados',
    tagline: 'Saiba exatamente o retorno de cada euro investido na sua comunicação digital.',
    description: 'Relatórios claros e sem jargões complicados. Analisamos métricas de alcance, cliques, taxa de conversão, demografia e fornecemos recomendações estratégicas mensais para otimizar os resultados.',
    icon: 'BarChart3',
    deliverables: [
      'Dashboard personalizado de acompanhamento em tempo real',
      'Relatório analítico mensal com comparativo de concorrentes',
      'Reunião de alinhamento estratégico com o seu Account Manager',
      'Análise detalhada de melhores horários e formatos',
      'Auditoria contínua da jornada de compra do utilizador'
    ],
    kpis: ['Transparência 100% em Dados', 'Otimização Contínua de Estratégia', 'Clareza de Retorno Financeiro'],
    color: 'from-emerald-600 to-teal-600'
  },
  {
    id: 'estrategia-branding',
    title: 'Estratégia de Marca & Branding',
    badge: 'Diferenciação',
    tagline: 'Construa uma autoridade inquestionável e um posicionamento premium no seu nicho.',
    description: 'Definição da identidade verbal e visual da marca, linha editorial, buyer personas portuguesas e guia de estilo para garantir coerência e confiança em todos os pontos de contacto.',
    icon: 'Compass',
    deliverables: [
      'Guia de Estilo e Tom de Voz para Redes Sociais',
      'Definição das Personas e Jornada do Cliente',
      'Templates editáveis no Canva / Figma',
      'Estratégia de Posicionamento face à Concorrência',
      'Workshop inicial de alinhamento de equipa'
    ],
    kpis: ['Perceção de Valor Elevada', 'Maior Fidelização do Cliente', 'Unificação do Discurso de Marca'],
    color: 'from-amber-600 to-orange-600'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plano-essencial',
    name: 'Essencial Digital',
    price: '290€',
    period: '/ mês',
    tagline: 'Ideal para PMEs, profissionais liberais e negócios locais a consolidar a presença online.',
    recommendedFor: 'Negócios Locais, Consultores & Startups',
    features: [
      '2 Redes Sociais (ex: Instagram + Facebook)',
      '12 Publicações Mensais (Posts estáticos e Carrosséis)',
      '4 Vídeos Reels / Shorts editados',
      'Copywriting persuasivo e Hashtags otimizadas',
      'Agendamento e Monitorização base de DMs',
      'Relatório de Métricas Simples Mensal',
      'Apoio via Email e WhatsApp'
    ],
    ctaText: 'Escolher Plano Essencial'
  },
  {
    id: 'plano-pro-growth',
    name: 'Pro Growth',
    price: '590€',
    period: '/ mês',
    badge: 'Mais Procurado em Portugal',
    popular: true,
    tagline: 'A aceleração completa com Reels diários/semanais e tráfego pago integrado para escala.',
    recommendedFor: 'Marcas em Crescimento, E-commerce e Clínicas',
    features: [
      '3 Redes Sociais (Instagram + TikTok + Facebook/LinkedIn)',
      '20 Publicações Mensais (Design + Copywriting avançado)',
      '8 a 10 Vídeos Reels / TikToks editados com legendas dinâmicas',
      'Gestão de Anúncios Tráfego Pago (Meta Ads)',
      'Dashboard Interativo de Métricas & ROI',
      'Análise de Concorrência e Auditoria Contínua',
      'Reunião Mensal de Estratégia',
      'Acesso Direto a Account Manager Dedicado'
    ],
    ctaText: 'Escolher Pro Growth'
  },
  {
    id: 'plano-dominancia',
    name: 'Dominância de Mercado',
    price: '990€',
    period: '/ mês',
    badge: 'Solução Completa 360°',
    tagline: 'Estratégia multicanal agressiva para líderes de setor e marcas nacionais de alto impacto.',
    recommendedFor: 'Marcas Nacionais, Redes de Lojas e E-commerce de Alto Volume',
    features: [
      'Até 5 Redes Sociais (Instagram, TikTok, LinkedIn, YouTube, Meta)',
      'Gestão Diária de Conteúdo e Stories (30+ peças mensais)',
      '16 Vídeos Reels/TikTok de Alta Performance',
      'Gestão Avançada de Tráfego Pago (Meta Ads + Google Ads)',
      'Estratégia de Funil de Conversão & Remarketing',
      'Captação de Imagem / Sessão Fotográfica (Lisboa/Porto)',
      'Suporte Prioritário 24/7 por Canal Privado',
      'Relatório Executivo Semanal de ROI e Vendas'
    ],
    ctaText: 'Escolher Plano Dominância'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-moda',
    clientName: 'NorteModa Concept',
    niche: 'E-commerce & Vestuário',
    location: 'Porto',
    metricLabel: 'Aumento do Faturação Online',
    metricValue: '+410%',
    timeframe: '6 Meses',
    description: 'Transformámos uma conta estática num canal de vendas diárias através de Reels de tendência de moda combinados com campanhas de Meta Ads em funil de retargeting.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
    quote: 'A gestaoderedessociais.pt multiplicou o nosso alcance e o retorno dos anúncios ultrapassou todas as expectativas no mercado nacional.',
    authorRole: 'CEO & Fundadora',
    platforms: ['Instagram', 'Meta Ads', 'TikTok']
  },
  {
    id: 'case-clinica',
    clientName: 'Clínica Estética D’Ouro',
    niche: 'Saúde & Estética Médica',
    location: 'Lisboa',
    metricLabel: 'Consultas Agendadas/Mês',
    metricValue: '185 Leads',
    timeframe: '3 Meses',
    description: 'Implementação de conteúdos educativos em vídeo pelos médicos e campanhas de anúncios geo-localizados para captação de novos pacientes na região da Grande Lisboa.',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800',
    quote: 'Passámos de ter dias sem marcações para ter uma lista de espera contínua. O trabalho de vídeo e tráfego pago foi decisivo.',
    authorRole: 'Diretora Clínica',
    platforms: ['Instagram', 'Meta Ads', 'Google Ads']
  },
  {
    id: 'case-b2b',
    clientName: 'TechLogistics PT',
    niche: 'Serviços B2B & Logística',
    location: 'Sintra / Margem Sul',
    metricLabel: 'Novos Contratos B2B',
    metricValue: '+280%',
    timeframe: '5 Meses',
    description: 'Posicionamento de autoridade no LinkedIn com artigos técnicos, infográficos executivos e anúncios direcionados aos diretores de operações das maiores empresas portuguesas.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800',
    quote: 'Demonstraram que o LinkedIn e a gestão profissional de marcas B2B geram negócios reais em Portugal quando feitos com estratégia.',
    authorRole: 'Diretor Geral',
    platforms: ['LinkedIn', 'Google Ads']
  },
  {
    id: 'case-restaurante',
    clientName: 'Bistro & Vinhos Tejo',
    niche: 'Restauração & Gastronomia',
    location: 'Lisboa & Cascais',
    metricLabel: 'Reservas via Redes Sociais',
    metricValue: '+320%',
    timeframe: '4 Meses',
    description: 'Captação presencial mensal de vídeos curtos da confeção de pratos e harmonização de vinhos, gerando desejo imediato e reservas de mesa esgotadas ao fim de semana.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800',
    quote: 'Os vídeos de gastronomia produzidos pela equipa tornaram os nossos pratos num fenómeno viral no TikTok e Instagram.',
    authorRole: 'Proprietário & Chef',
    platforms: ['Instagram', 'TikTok', 'Meta Ads']
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Produção Vertical Reels: Moda e Estilo em Movimento',
    category: 'reels',
    categoryLabel: 'Reel / TikTok',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800',
    clientOrBrand: 'NorteModa Concept (Porto)',
    views: '124.5k',
    likes: '8.4k',
    metrics: '+410% Alcance Viral',
    description: 'Gravação em estúdio com iluminação profissional e transições dinâmicas para captação de atenção nos primeiros 3 segundos.',
    aspectRatio: 'vertical'
  },
  {
    id: 'gal-2',
    title: 'Grid Curado Instagram: Linha Editorial Estética',
    category: 'instagram',
    categoryLabel: 'Instagram Feed',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800',
    clientOrBrand: 'Atelier de Arquitetura LX',
    views: '45.2k',
    likes: '3.1k',
    metrics: '94% Aprovação de Design',
    description: 'Design minimalista e harmonioso mantendo a paleta de cores neutras premium e tipografia elegante.',
    aspectRatio: 'square'
  },
  {
    id: 'gal-3',
    title: 'Sessão Fotográfica de Produto & Gastronomia',
    category: 'studio',
    categoryLabel: 'Sessão de Estúdio',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800',
    clientOrBrand: 'Bistro & Vinhos Tejo',
    views: '88.9k',
    likes: '6.2k',
    metrics: 'Captação Presencial Lisboa',
    description: 'Produção fotográfica e videográfica com lentes micro para realçar texturas e detalhes irresistíveis dos pratos.',
    aspectRatio: 'landscape'
  },
  {
    id: 'gal-4',
    title: 'Criativo Meta Ads: Campanha Retargeting de Alta Conversão',
    category: 'ads',
    categoryLabel: 'Meta Ads Creative',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    clientOrBrand: 'SaaS Financeiro Portugal',
    views: '310.0k',
    likes: '12.4k',
    metrics: 'ROAS 5.4x em 30 Dias',
    description: 'Anúncio otimizado para feed e stories com chamada de ação direta para geração de leads qualificadas.',
    aspectRatio: 'landscape'
  },
  {
    id: 'gal-5',
    title: 'Reel Educativo: Bastidores de Procedimento Estético',
    category: 'reels',
    categoryLabel: 'Reel / TikTok',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800',
    clientOrBrand: 'Clínica D’Ouro Lisboa',
    views: '96.3k',
    likes: '7.8k',
    metrics: '185 Leads Agendadas',
    description: 'Vídeo explicativo curto com legendas dinâmicas adaptadas aos ritmos virais do algoritmo do TikTok.',
    aspectRatio: 'vertical'
  },
  {
    id: 'gal-6',
    title: 'Feed Carrossel LinkedIn B2B: Infográfico de Liderança',
    category: 'instagram',
    categoryLabel: 'Carrossel & Feed',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800',
    clientOrBrand: 'TechLogistics PT',
    views: '54.0k',
    likes: '2.9k',
    metrics: '+280% Contratos B2B',
    description: 'Carrossel em slides de alta resolução pensado para deslizar e gerar retenção prolongada nos leitores corporativos.',
    aspectRatio: 'square'
  },
  {
    id: 'gal-7',
    title: 'Bastidores da Nossa Equipa em Captação de Vídeo',
    category: 'studio',
    categoryLabel: 'Equipa & Equipamento',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800',
    clientOrBrand: 'Equipa gestaoderedessociais.pt',
    views: '67.1k',
    likes: '5.5k',
    metrics: 'Gravação HD em Lisboa & Porto',
    description: 'Estabilizadores gimbal, microfones de lapela sem fios e iluminação LED para resultados de topo de gama.',
    aspectRatio: 'landscape'
  },
  {
    id: 'gal-8',
    title: 'Criativo de Anúncio e-Commerce: Destaque de Calçado',
    category: 'ads',
    categoryLabel: 'Meta Ads Creative',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800',
    clientOrBrand: 'UrbanShoes PT',
    views: '240.8k',
    likes: '14.2k',
    metrics: 'Custo por Venda -38%',
    description: 'Vídeo em loop de produto em ângulo de 360 graus otimizado para Meta Ads e conversão imediata.',
    aspectRatio: 'square'
  }
];

export const STUDIO_TEAM_IMAGES = [
  {
    id: 'st-1',
    title: 'Sessões de Gravação Presenciais',
    location: 'Estúdio Lisboa & Porto',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800',
    caption: 'A nossa equipa desloca-se às suas instalações ou produz no nosso estúdio com iluminação de topo.'
  },
  {
    id: 'st-2',
    title: 'Edição de Vídeo & Post-Produção',
    location: 'Lisboa Tech Hub',
    image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=800',
    caption: 'Color grading profissional, legendagem sincronizada e ritmos ajustados ao algoritmo do TikTok & Reels.'
  },
  {
    id: 'st-3',
    title: 'Análise de Tráfego Pago & ROI',
    location: 'Dashboard em Tempo Real',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    caption: 'Monitorização contínua das campanhas no Meta Business Suite e Google Ads para garantir o ROAS máximo.'
  }
];

export const QUICK_CHAT_SUGGESTIONS = [
  'Quanto custa gerir o meu Instagram?',
  'Qual a diferença entre Tráfego Pago e Orgânico?',
  'Como é feito o relatório de métricas e ROI?',
  'O que preciso para começar uma parceria?',
  'Preciso de vídeos para o TikTok e Reels?'
];
