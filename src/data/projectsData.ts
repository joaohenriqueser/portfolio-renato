import {
  AudioProject,
  InteractiveProject,
  VideoProject,
} from '../types/media';

/**
 * ============================================================================
 * DADOS PESSOAIS — JOÃO HENRIQUE SERVELATTI BITENCOURT LEMOS
 * Extraídos do seu Currículo • Portfólio (IFSP Campus Birigui)
 * ============================================================================
 */
export const authorProfile = {
  initials: 'JH',
  name: 'João Henrique',
  fullName: 'João Henrique Servelatti Bitencourt Lemos',
  role: 'Desenvolvedor Web • Estudante de Sistemas para Internet (IFSP)',
  course: 'Tecnologia em Sistemas para Internet',
  institution: 'Instituto Federal de São Paulo (IFSP) — Campus Birigui',
  semesterStatus: 'Último semestre',
  location: 'Birigui, SP',
  photoUrl: './imagens/foto-perfil.jpg',
  portfolioPdfUrl: './imagens/portfolio.pdf',
  statusText: 'Sistemas para Internet • IFSP Birigui',
  aboutHeadline:
    'Lógica para resolver problemas. Organização para entregar resultados.',
  shortBio:
    'Profissional de tecnologia proativo e em constante evolução, cursando o último semestre de Sistemas para Internet no IFSP — Campus Birigui.',
  aboutParagraphs: [
    'Profissional de tecnologia proativo e em constante evolução, cursando o último semestre de Tecnologia em Sistemas para Internet no Instituto Federal de São Paulo (IFSP) — Campus Birigui.',
    'Combino uma visão lógica para resolução de problemas técnicos com a habilidade de organizar fluxos operacionais de ponta a ponta — sempre com foco na satisfação de quem está do outro lado.',
  ],
  softSkills: [
    {
      title: 'Trabalho em equipe',
      description: 'Cooperação e desenvolvimento colaborativo',
    },
    {
      title: 'Comunicação clara',
      description: 'Relacionamento direto com clientes e usuários',
    },
    {
      title: 'Organização',
      description: 'Gestão de processos e fluxos de ponta a ponta',
    },
  ],
  education: {
    degree: 'Tecnologia em Sistemas para Internet',
    school: 'Instituto Federal de São Paulo (IFSP) — Campus Birigui',
    status: 'Último semestre',
    topics: [
      'Engenharia de software',
      'Modelagem e administração de banco de dados',
      'Arquitetura de sistemas web',
      'Gestão de projetos tecnológicos',
    ],
  },
  experiences: [
    {
      role: 'Analista de E-commerce',
      company: 'Criatema',
      period: 'Atual',
      current: true,
      bullets: [
        'Gestão e operação de canais de e-commerce, catálogo de produtos e performance de vendas online',
        'Acompanhamento de indicadores, otimização da experiência de compra e fluxos digitais',
      ],
    },
    {
      role: 'Atendimento e Gestão de Pedidos',
      company: 'GL Brindes e Personalizados',
      period: '2024 – Outubro/2026',
      current: false,
      bullets: [
        'Atuação direta no relacionamento com o cliente, garantindo excelência no atendimento',
        'Gestão do fluxo operacional de ponta a ponta: acompanhamento, rastreamento e suporte pós-venda',
        'Resolução ágil de demandas e gargalos logísticos entre empresa e cliente final',
      ],
    },
  ],
  stack: [
    'React',
    'TypeScript',
    'Node.js',
    'NestJS',
    'WordPress',
    'MySQL',
    'TypeORM',
    'Postman',
  ],
  webProjects: [
    {
      id: 'cartinha',
      badge: 'Projeto 01 — Plataforma Web',
      title: 'Cartinha',
      description:
        'Plataforma para criar, publicar e compartilhar páginas românticas personalizadas — fotos, textos, quiz e cupons, entregues como um link exclusivo. Fluxo comercial com personalização sem cadastro e checkout via Mercado Pago.',
      imageUrl: './imagens/projeto-cartinha.jpg',
      tags: ['Next.js', 'React', 'Cloudflare Workers', 'Drizzle'],
    },
    {
      id: 'fanaticlab-3d',
      badge: 'Projeto 02 — Site Institucional & Catálogo',
      title: 'FanaticLab 3D',
      description:
        'Site desenvolvido para marca de impressão 3D personalizada (brindes corporativos, decoração, colecionáveis e peças sob medida), com vitrine de produtos, integração para orçamento rápido via WhatsApp e links diretos para Shopee e Mercado Livre.',
      imageUrl: './imagens/projeto-fanaticlab.jpg',
      tags: ['Desenvolvimento Web', 'UI/UX', 'Catálogo 3D', 'Conversão'],
      url: 'https://fanaticlab3d.com.br/',
      linkLabel: 'fanaticlab3d.com.br',
    },
    {
      id: 'futebolzinho-shop',
      badge: 'Projeto 03 — Landing Page',
      title: 'Futebolzinho Shop',
      description:
        'Landing page de conversão desenvolvida como freelancer para a venda de uma mini rede de gol dobrável, com planejamento de interface, usabilidade e copy voltados à performance comercial.',
      imageUrl: './imagens/projeto-futebolzinho.jpg',
      tags: ['Landing Page', 'Freelance', 'Conversão'],
      url: 'https://futebolzinho.shop/',
      linkLabel: 'futebolzinho.shop',
    },
  ],
  highlights: [
    { label: 'Formação', value: 'IFSP — Campus Birigui' },
    { label: 'Curso', value: 'Sistemas para Internet' },
    { label: 'Localização', value: 'Birigui, SP' },
  ],
};

/**
 * ============================================================================
 * PROJETOS DE VÍDEO (public/videos/video-1.mp4 e video-2.mp4)
 * ============================================================================
 */
export const videoProjects: VideoProject[] = [
  {
    id: 'video-projeto-1',
    title: 'Produção em Vídeo #01',
    subtitle: 'Edição audiovisual, narrativa visual, cortes e finalização de som',
    category: 'video',
    featured: true,
    videoUrl: './videos/video-1.mp4',
    posterUrl: '',
    durationLabel: 'Vídeo 01',
    badge: 'Vídeo 01',
    tags: ['Edição de Vídeo', 'Montagem', 'Áudio & Vídeo'],
    software: ['Edição de Vídeo', 'Montagem', 'Finalização MP4'],
    synopsis:
      'Produção audiovisual cuidando desde a organização do roteiro até a montagem final, ritmo de cortes e sincronização do áudio com a imagem.',
    academicContext:
      'Projeto prático de produção e edição de vídeo trabalhando transições, enquadramentos e trilha sonora.',
    scriptScenes: [
      {
        timestamp: 0,
        timeLabel: '00:00',
        title: 'Início & Abertura',
        description: 'Introdução e apresentação inicial do vídeo.',
      },
      {
        timestamp: 15,
        timeLabel: '00:15',
        title: 'Desenvolvimento',
        description: 'Sequência principal com cortes e desenvolvimento do tema.',
      },
      {
        timestamp: 30,
        timeLabel: '00:30',
        title: 'Conclusão & Fechamento',
        description: 'Parte final e encerramento da produção.',
      },
    ],
    technicalSheet: {
      resolution: 'Full HD (1080p)',
      frameRate: '30 / 60 fps',
      codec: 'H.264 (.mp4)',
      audioFormat: 'AAC Estéreo',
      aspectRatio: '16:9',
      semester: 'Tecnologia em Sistemas para Internet (IFSP)',
      role: 'João Henrique Servelatti B. Lemos',
    },
  },
  {
    id: 'video-projeto-2',
    title: 'Produção em Vídeo #02',
    subtitle: 'Montagem, ritmo visual e trilha sincronizada',
    category: 'video',
    videoUrl: './videos/video-2.mp4',
    posterUrl: '',
    durationLabel: 'Vídeo 02',
    badge: 'Vídeo 02',
    tags: ['Storytelling', 'Montagem', 'Trilha Sonora'],
    software: ['Edição de Vídeo', 'Trilha & Cortes'],
    synopsis:
      'Segundo projeto em vídeo explorando ritmo de edição, narrativa visual e sincronia sonora.',
    academicContext:
      'Trabalho prático de edição audiovisual otimizado para reprodução direta na web em HTML5.',
    scriptScenes: [
      {
        timestamp: 0,
        timeLabel: '00:00',
        title: 'Parte 1 — Abertura',
        description: 'Início do vídeo e ambientação.',
      },
      {
        timestamp: 20,
        timeLabel: '00:20',
        title: 'Parte 2 — Desenvolvimento',
        description: 'Sequência central da edição.',
      },
      {
        timestamp: 45,
        timeLabel: '00:45',
        title: 'Parte 3 — Encerramento',
        description: 'Sequência final do vídeo.',
      },
    ],
    technicalSheet: {
      resolution: 'Full HD (1080p)',
      frameRate: '30 fps',
      codec: 'H.264 (.mp4)',
      audioFormat: 'Estéreo',
      aspectRatio: '16:9',
      semester: 'Tecnologia em Sistemas para Internet (IFSP)',
      role: 'João Henrique Servelatti B. Lemos',
    },
  },
];

/**
 * ============================================================================
 * COMERCIAL EM ÁUDIO (public/audios/audio-1.mp3)
 * ============================================================================
 */
export const audioProjects: AudioProject[] = [
  {
    id: 'audio-spot-1',
    title: 'Comercial em Áudio — Spot Publicitário',
    subtitle: 'Produção de comercial com locução, trilha de fundo e efeitos sonoros',
    category: 'audio',
    audioUrl: './audios/audio-1.mp3',
    durationSeconds: 61,
    durationLabel: '01:01',
    sampleRate: '48 kHz',
    bitDepth: 'Estéreo',
    loudness: 'Comercial',
    tags: ['Comercial', 'Edição de Voz', 'Trilha & SFX'],
    software: ['Audacity', 'Edição de Áudio', 'Mixagem'],
    description:
      'Comercial em áudio que produzi e editei, equilibrando o volume da locução com a trilha de fundo e inserindo efeitos sonoros nos momentos certos para destacar a mensagem.',
    waveformPeaks: [
      24, 40, 56, 42, 68, 80, 62, 46, 74, 90, 82, 54, 40, 65, 86, 92, 70, 58,
      78, 66, 45, 52, 76, 88, 80, 60, 48, 68, 54, 36, 26, 20,
    ],
    synthPreset: 'spot-institucional',
  },
];

/**
 * ============================================================================
 * JOGO / MÍDIA INTERATIVA (public/jogo/index.html)
 * ============================================================================
 */
export const interactiveProjects: InteractiveProject[] = [
  {
    id: 'neon-survivor-overdrive',
    title: 'Neon Survivor: Overdrive — Top-Down Roguelite',
    subtitle:
      'Jogo de ação e sobrevivência em arena com 3 fases, chefes, evolução de armas (Level Up) e áudio procedural',
    category: 'interactive',
    badge: 'Jogo Autoral Completo',
    engine: 'HTML5 Canvas 2D + Web Audio API',
    fpsTarget: '60 FPS',
    tags: [
      'Top-Down Roguelite',
      'HTML5 Canvas',
      'JavaScript',
      '3 Fases + Chefes',
      'Level Up & Armas',
    ],
    software: ['HTML5 Canvas', 'JavaScript', 'CSS3', 'Web Audio Synth'],
    description:
      'Jogo completo desenvolvido em HTML5 Canvas onde você controla uma nave/núcleo em uma arena cibernética, enfrenta hordas e chefes de setor, coleta XP e escolhe cartas de upgrade para evoluir suas armas automáticas.',
    academicContext:
      'Projeto prático de jogo digital e hipermídia interativa rodando direto no navegador.',
    demoUrl: './jogo/index.html',
    repoUrl: '',
    iframeUrl: './jogo/index.html',
    embedMode: 'synesthesia-canvas',
    controlsHint:
      '[WASD ou Setas] Mover • [Espaço ou Shift] Dash • [1, 2, 3] Escolher Upgrade • [M] Áudio • [P] Pausar',
  },
];
