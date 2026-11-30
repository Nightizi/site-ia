import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Bot,
  Braces,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  Github,
  Layers3,
  Mail,
  Menu,
  MonitorPlay,
  Server,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import './src/styles.css';

const GITHUB_PROFILE = 'https://github.com/Nightizi';
const assetUrl = (file: string) => `${import.meta.env.BASE_URL}previews/${file}`;

interface PreviewSlide {
  src: string;
  label: string;
  caption: string;
}

interface FeaturedProject {
  number: string;
  title: string;
  kicker: string;
  description: string;
  stack: string[];
  url: string;
  repoName: string;
  slides: PreviewSlide[];
}

const nexusProjects = [
  {
    name: 'MANAGER-BOT',
    role: 'Orquestração',
    description:
      'Monorepo do ecossistema que conecta Discord.js, Express, MongoDB e PM2. O código inicializa o bot, carrega comandos e eventos, conecta ao banco e inicia a API interna compartilhando o mesmo cliente Discord.',
    stack: ['Node.js', 'Discord.js', 'Express', 'MongoDB', 'PM2'],
    url: 'https://github.com/Nightizi/MANAGER-BOT',
  },
  {
    name: 'Nexus API Gateway',
    role: 'Integração',
    description:
      'Gateway em Express com rotas versionadas /api/v1 e /api/v1/auth, CORS configurado e injeção do cliente Discord compartilhado pela aplicação principal.',
    stack: ['Express', 'REST', 'CORS', 'Discord.js'],
    url: 'https://github.com/Nightizi/MANAGER-Nexus',
  },
  {
    name: 'Nexus Auth',
    role: 'Identidade',
    description:
      'Fluxo OAuth2 do Discord com troca de código, armazenamento de usuários no MongoDB, criptografia AES-256-CBC dos tokens e atribuição automática de cargos.',
    stack: ['OAuth2', 'AES-256-CBC', 'MongoDB', 'Axios'],
    url: 'https://github.com/Nightizi/Nexus-Auth-Bot',
  },
  {
    name: 'Manager-Bots',
    role: 'Operação',
    description:
      'API REST protegida por chave e interface Discord com comandos slash, status, alertas de vencimento e ações de reinício ou atualização de token.',
    stack: ['Express', 'Mongoose', 'Discord.js', 'Axios'],
    url: 'https://github.com/Nightizi/Manager-Bots',
  },
  {
    name: 'MANAGER-SITE',
    role: 'Painel',
    description:
      'Interface web para navegação, dashboard, loja de módulos e estados de assinatura. Inclui integração de interface com endpoints de dados e um painel visual de operações.',
    stack: ['HTML', 'JavaScript', 'Tailwind CDN', 'Fetch API'],
    url: 'https://github.com/Nightizi/MANAGER-SITE',
  },
];

const ecosystemSlides: PreviewSlide[] = [
  {
    src: assetUrl('manager-site-painel.png'),
    label: 'MANAGER-SITE / Painel',
    caption: 'Dashboard operacional com frota de bots e log em tempo real',
  },
  {
    src: assetUrl('manager-site-loja.png'),
    label: 'MANAGER-SITE / Loja',
    caption: 'Catálogo de módulos e estados de assinatura',
  },
  {
    src: assetUrl('manager-site.png'),
    label: 'MANAGER-SITE / Admin',
    caption: 'Personalização dinâmica e controles administrativos',
  },
  {
    src: assetUrl('frontend-geral.png'),
    label: 'Frontend-Geral / Nexus',
    caption: 'Fluxo de verificação e credencial visual no ecossistema',
  },
];

const featuredProjects: FeaturedProject[] = [
  {
    number: '01',
    title: 'Nexus Ecosystem',
    kicker: 'PROJETO PRINCIPAL',
    repoName: 'Nightizi/MANAGER-SITE',
    description:
      'Monorepo e conjunto de serviços projetados para administrar bots, autenticação, integrações, loja de módulos e interfaces em uma operação centralizada.',
    stack: ['Node.js', 'Discord.js', 'Express', 'MongoDB', 'PM2'],
    url: 'https://github.com/Nightizi/MANAGER-BOT',
    slides: [
      {
        src: assetUrl('manager-site-painel.png'),
        label: 'Painel Operacional',
        caption: 'Visão do dashboard em execução local (MANAGER-SITE)',
      },
      {
        src: assetUrl('manager-site-loja.png'),
        label: 'Marketplace de Módulos',
        caption: 'Interface da loja de módulos do ecossistema Nexus',
      },
      {
        src: assetUrl('manager-site.png'),
        label: 'Administração',
        caption: 'Painel root com troca de tema e backup',
      },
    ],
  },
  {
    number: '02',
    title: 'Lumina AI',
    kicker: 'APLICAÇÃO DE IA',
    repoName: 'Nightizi/site-ia',
    description:
      'Experiência React e TypeScript para conversar, solicitar e visualizar geração de sites com Gemini, com chat interativo e preview responsivo ao vivo.',
    stack: ['React', 'TypeScript', 'Gemini', 'Vite', 'Framer Motion'],
    url: 'https://github.com/Nightizi/site-ia',
    slides: [
      {
        src: assetUrl('lumina-ai.png'),
        label: 'Lumina Architect Studio',
        caption: 'Interface React + preview ao vivo executada localmente',
      },
    ],
  },
  {
    number: '03',
    title: 'Nexus Auth & Interfaces',
    kicker: 'IDENTIDADE & WEB',
    repoName: 'Nightizi/Frontend-Geral',
    description:
      'Interfaces web do ecossistema para verificação OAuth2 com Discord, credencial interativa e portal de acesso integrado aos serviços backend.',
    stack: ['OAuth2', 'Discord API', 'HTML/CSS', 'JavaScript', 'MongoDB'],
    url: 'https://github.com/Nightizi/Frontend-Geral',
    slides: [
      {
        src: assetUrl('frontend-geral.png'),
        label: 'Verificação Nexus v3.0',
        caption: 'Tela real do módulo Frontend-Geral executada localmente',
      },
      {
        src: assetUrl('nexus-auth.png'),
        label: 'Discord OAuth Login',
        caption: 'Portal de login em Frontend-nexus',
      },
      {
        src: assetUrl('nexus-cursos.png'),
        label: 'Nexus Cursos UI',
        caption: 'Interface web do projeto NexusCursos',
      },
    ],
  },
  {
    number: '04',
    title: 'Omni Sensi Engine',
    kicker: 'APLICAÇÃO INTERATIVA',
    repoName: 'Nightizi/omni-sensi-engine',
    description:
      'Aplicação React com TypeScript, Vite e Tailwind preparada para integração com Gemini, terminal neural interativo e alternância para Fun Mode.',
    stack: ['React', 'TypeScript', 'Gemini', 'Tailwind', 'Vite'],
    url: 'https://github.com/Nightizi/omni-sensi-engine',
    slides: [
      {
        src: assetUrl('omni-sensi.png'),
        label: 'Terminal Neural v4.0',
        caption: 'Aplicação omni-sensi-engine executada em Vite',
      },
      {
        src: assetUrl('omni-sensi-fun.png'),
        label: 'Fun Mode Ativo',
        caption: 'Interação criativa dentro do terminal Omni-Sensi AI',
      },
    ],
  },
];

const showcaseGallery: Array<PreviewSlide & { projectTitle: string; url: string }> = [
  { ...ecosystemSlides[0], projectTitle: 'MANAGER-SITE', url: 'https://github.com/Nightizi/MANAGER-SITE' },
  { ...featuredProjects[1].slides[0], projectTitle: 'Lumina AI', url: 'https://github.com/Nightizi/site-ia' },
  { ...featuredProjects[3].slides[0], projectTitle: 'Omni Sensi Engine', url: 'https://github.com/Nightizi/omni-sensi-engine' },
  { ...featuredProjects[2].slides[0], projectTitle: 'Frontend-Geral', url: 'https://github.com/Nightizi/Frontend-Geral' },
  { ...ecosystemSlides[1], projectTitle: 'MANAGER-SITE Loja', url: 'https://github.com/Nightizi/MANAGER-SITE' },
  { ...featuredProjects[2].slides[2], projectTitle: 'NexusCursos', url: 'https://github.com/Nightizi/NexusCursos' },
];

const skillGroups = [
  {
    title: 'Comprovado nos projetos',
    description: 'Tecnologias usadas em código público analisado.',
    items: ['Node.js', 'JavaScript', 'TypeScript', 'React', 'Discord.js', 'Express', 'MongoDB', 'Mongoose', 'REST APIs', 'OAuth2', 'Axios', 'Vite'],
  },
  {
    title: 'Prática aplicada',
    description: 'Padrões presentes em diferentes módulos.',
    items: ['Integração de APIs', 'Arquitetura modular', 'Webhooks e eventos', 'Persistência de dados', 'Autenticação', 'Automação', 'Debugging', 'Deploy na Discloud'],
  },
  {
    title: 'Explorado',
    description: 'Tecnologias presentes em protótipos específicos.',
    items: ['Gemini API', 'Framer Motion', 'Three.js', 'Tailwind CSS', 'Socket.IO', 'PM2', 'SQLite', 'AES-256'],
  },
];

function useTiltPointer() {
  const ref = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 14;
    const ry = (px - 0.5) * 16;
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--tx', `${((px - 0.5) * -18).toFixed(1)}px`);
    el.style.setProperty('--ty', `${((py - 0.5) * -14).toFixed(1)}px`);
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '50%');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--tx', '0px');
    el.style.setProperty('--ty', '0px');
  };

  return { ref, onMouseMove, onMouseLeave };
}

interface InteractiveProjectPreviewProps {
  project: FeaturedProject;
  onExpand: (project: FeaturedProject, initialSlide: number) => void;
}

function InteractiveProjectPreview({ project, onExpand }: InteractiveProjectPreviewProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const tilt = useTiltPointer();

  useEffect(() => {
    if (project.slides.length <= 1 || paused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % project.slides.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [project.slides.length, paused]);

  const currentSlide = project.slides[slideIndex];
  const stepSlide = (delta: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIndex((prev) => (prev + delta + project.slides.length) % project.slides.length);
  };

  return (
    <div
      className="project-preview interactive-stage"
      ref={tilt.ref}
      onMouseMove={tilt.onMouseMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        tilt.onMouseLeave();
      }}
      onClick={() => onExpand(project, slideIndex)}
      role="button"
      tabIndex={0}
      aria-label={`Ampliar preview de ${project.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onExpand(project, slideIndex);
        }
      }}
    >
      <div className="stage-spotlight" />
      <div className="stage-frame">
        <div className="stage-chrome">
          <div className="chrome-dots">
            <i />
            <i />
            <i />
          </div>
          <span className="chrome-title">{currentSlide.label}</span>
          <span className="chrome-live">
            <b /> LIVE BUILD
          </span>
        </div>

        <div className="stage-viewport">
          {project.slides.map((slide, idx) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={`${project.title} — ${slide.label}`}
              className={`stage-image ${idx === slideIndex ? 'active' : ''}`}
              loading="lazy"
            />
          ))}
          <div className="stage-sheen" />
        </div>
      </div>

      <div className="stage-controls">
        <span className="stage-repo">{project.repoName}</span>
        <div className="stage-actions">
          {project.slides.length > 1 && (
            <div className="stage-nav">
              <button type="button" onClick={(e) => stepSlide(-1, e)} aria-label="Tela anterior">
                <ChevronLeft size={14} />
              </button>
              <div className="stage-dots">
                {project.slides.map((s, idx) => (
                  <button
                    key={s.src}
                    type="button"
                    className={idx === slideIndex ? 'active' : ''}
                    aria-label={`Ver ${s.label}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSlideIndex(idx);
                    }}
                  />
                ))}
              </div>
              <button type="button" onClick={(e) => stepSlide(1, e)} aria-label="Próxima tela">
                <ChevronRight size={14} />
              </button>
            </div>
          )}
          <span className="stage-expand">
            <Expand size={13} /> Ampliar
          </span>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [ecoSlide, setEcoSlide] = useState(0);
  const [ecoPaused, setEcoPaused] = useState(false);
  const [modalState, setModalState] = useState<{ project: FeaturedProject; slideIndex: number } | null>(null);
  const heroTilt = useTiltPointer();
  const ecoTilt = useTiltPointer();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (ecoPaused) return;
    const timer = window.setInterval(() => {
      setEcoSlide((prev) => (prev + 1) % ecosystemSlides.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [ecoPaused]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalState(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navigate = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="noise" />
      <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
        <button className="brand" onClick={() => navigate('inicio')} aria-label="Ir para o início">
          <span className="brand-mark">JS</span>
          <span>
            JARDSON<span className="brand-dot">.</span>SILVA
          </span>
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Navegação principal">
          <button onClick={() => navigate('sobre')}>Sobre</button>
          <button onClick={() => navigate('projetos')}>Projetos</button>
          <button onClick={() => navigate('competencias')}>Stack</button>
          <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <button className="nav-contact" onClick={() => navigate('contato')}>
            Contato <ArrowUpRight size={15} />
          </button>
        </nav>

        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-grid" />
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />

          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" />
              Disponível para projetos e colaboração
            </div>
            <h1>
              Desenvolvo sistemas
              <br />
              <span>que conectam pessoas.</span>
            </h1>
            <p className="hero-lead">
              Sou <strong>Jardson Silva</strong>, desenvolvedor independente e estudante de tecnologia. Crio aplicações web, bots para Discord e integrações que transformam processos em soluções práticas.
            </p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => navigate('projetos')}>
                Explorar projetos <ChevronRight size={18} />
              </button>
              <a className="button button-secondary" href={GITHUB_PROFILE} target="_blank" rel="noreferrer">
                <Github size={18} /> GitHub
              </a>
            </div>
          </div>

          <div
            className="hero-visual hero-interactive"
            ref={heroTilt.ref}
            onMouseMove={heroTilt.onMouseMove}
            onMouseLeave={heroTilt.onMouseLeave}
            aria-label="Arquitetura visual interativa do Nexus Ecosystem"
          >
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit-ring-thumbs" aria-hidden="true">
              <div className="orbit-thumb thumb-1">
                <img src={assetUrl('manager-site-painel.png')} alt="" />
              </div>
              <div className="orbit-thumb thumb-2">
                <img src={assetUrl('lumina-ai.png')} alt="" />
              </div>
              <div className="orbit-thumb thumb-3">
                <img src={assetUrl('omni-sensi.png')} alt="" />
              </div>
              <div className="orbit-thumb thumb-4">
                <img src={assetUrl('frontend-geral.png')} alt="" />
              </div>
            </div>

            <div className="core-card">
              <div className="core-icon">
                <Layers3 size={34} />
              </div>
              <span>NEXUS</span>
              <small>ECOSYSTEM</small>
            </div>

            <div className="system-node node-auth">
              <span>OAuth</span>
              <Bot size={16} />
            </div>
            <div className="system-node node-api">
              <span>API</span>
              <Server size={16} />
            </div>
            <div className="system-node node-data">
              <span>Data</span>
              <Braces size={16} />
            </div>
            <div className="system-node node-ai">
              <span>AI</span>
              <Sparkles size={16} />
            </div>
          </div>

          <button className="scroll-cue" onClick={() => navigate('sobre')} aria-label="Ir para Sobre">
            <span>SCROLL</span>
            <ArrowDown size={16} />
          </button>
        </section>

        <section className="reel-band" aria-label="Galeria rotativa de previews reais">
          <div className="reel-header">
            <span className="kicker">
              <MonitorPlay size={13} /> PREVIEWS EM EXECUÇÃO
            </span>
            <p>Interfaces reais compiladas e capturadas diretamente dos repositórios.</p>
          </div>
          <div className="reel-viewport">
            <div className="reel-track">
              {[...showcaseGallery, ...showcaseGallery].map((item, idx) => (
                <a
                  key={`${item.src}-${idx}`}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="reel-card"
                >
                  <div className="reel-img-wrap">
                    <img src={item.src} alt={item.projectTitle} loading="lazy" />
                  </div>
                  <div className="reel-meta">
                    <strong>{item.projectTitle}</strong>
                    <span>{item.label}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section about" id="sobre">
          <div className="section-heading">
            <span className="section-index">01</span>
            <div>
              <span className="kicker">SOBRE MIM</span>
              <h2>
                Construindo soluções
                <br />
                com curiosidade e código.
              </h2>
            </div>
          </div>

          <div className="about-grid">
            <p className="about-intro">
              Minha trajetória combina estudo contínuo, experimentação e desenvolvimento prático. Gosto de entender a arquitetura completa de um projeto — da interface ao banco de dados e às integrações externas.
            </p>
            <div className="about-card">
              <Sparkles size={22} />
              <h3>IA como ferramenta de produtividade</h3>
              <p>Uso inteligência artificial para explorar ideias, acelerar protótipos, gerar rascunhos e depurar soluções — sempre validando e adaptando o código ao contexto real do projeto.</p>
            </div>
            <div className="about-card">
              <Zap size={22} />
              <h3>Problemas antes das tecnologias</h3>
              <p>Começo pela necessidade: fluxo, dados, usuários e limites. Depois escolho tecnologias que sejam coerentes com o problema, a manutenção e o nível de complexidade.</p>
            </div>
          </div>
        </section>

        <section className="ecosystem" id="projetos">
          <div className="ecosystem-header">
            <div>
              <span className="kicker">PROJETO PRINCIPAL</span>
              <h2>
                Nexus <span>Ecosystem</span>
              </h2>
            </div>
            <a className="text-link" href="https://github.com/Nightizi/MANAGER-BOT" target="_blank" rel="noreferrer">
              Ver código principal <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="ecosystem-layout">
            <div
              className="ecosystem-architecture"
              ref={ecoTilt.ref}
              onMouseMove={ecoTilt.onMouseMove}
              onMouseEnter={() => setEcoPaused(true)}
              onMouseLeave={() => {
                setEcoPaused(false);
                ecoTilt.onMouseLeave();
              }}
            >
              <div className="architecture-top">
                <span>LIVE PREVIEW / {ecosystemSlides[ecoSlide].label}</span>
                <span className="live">
                  <i /> INTERACTIVE
                </span>
              </div>

              <div className="eco-stage">
                <div className="eco-spotlight" />
                <div className="eco-screen-wrap">
                  {ecosystemSlides.map((slide, idx) => (
                    <img
                      key={slide.src}
                      src={slide.src}
                      alt={slide.label}
                      className={`eco-screen-img ${idx === ecoSlide ? 'active' : ''}`}
                    />
                  ))}
                </div>
                <div className="eco-caption-bar">
                  <span>{ecosystemSlides[ecoSlide].caption}</span>
                  <div className="stage-dots">
                    {ecosystemSlides.map((slide, idx) => (
                      <button
                        key={slide.src}
                        type="button"
                        className={idx === ecoSlide ? 'active' : ''}
                        aria-label={`Mostrar ${slide.label}`}
                        onClick={() => setEcoSlide(idx)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="ecosystem-details">
              <p className="ecosystem-summary">
                Uma base de serviços criada para reunir operações de Discord em um ambiente compartilhado: bot manager, gateway Express, autenticação OAuth2, persistência e interfaces de controle.
              </p>
              <div className="implemented-list">
                {[
                  'Discord.js com carregamento modular de comandos e eventos',
                  'API Express com rotas de autenticação e gateway /api/v1',
                  'Conexão Mongoose/MongoDB em módulos do sistema',
                  'OAuth2 com criptografia, registro de usuários e cargos',
                  'Painel web com navegação, dados de assinatura e estados visuais',
                ].map((item) => (
                  <div key={item}>
                    <Check size={15} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <p className="scope-note">
                Alguns módulos são protótipos ou demonstrações locais. A apresentação diferencia o que foi implementado de ações que ainda são simuladas no código.
              </p>
            </div>
          </div>

          <div className="nexus-components">
            {nexusProjects.map((project) => (
              <a className="nexus-card" href={project.url} target="_blank" rel="noreferrer" key={project.name}>
                <div className="nexus-card-head">
                  <span>{project.role}</span>
                  <ArrowUpRight size={16} />
                </div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tag-row">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="section featured">
          <div className="section-heading compact">
            <span className="section-index">02</span>
            <div>
              <span className="kicker">PROJETOS SELECIONADOS</span>
              <h2>Do conceito à implementação.</h2>
            </div>
          </div>

          <div className="project-grid">
            {featuredProjects.map((project) => (
              <article className="project-card" key={project.title}>
                <InteractiveProjectPreview
                  project={project}
                  onExpand={(proj, initialSlide) => setModalState({ project: proj, slideIndex: initialSlide })}
                />
                <div className="project-content">
                  <div className="project-meta">
                    <span>{project.number}</span>
                    <span>{project.kicker}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-row">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <a href={project.url} target="_blank" rel="noreferrer" className="project-link">
                    Abrir repositório <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section skills" id="competencias">
          <div className="section-heading compact">
            <span className="section-index">03</span>
            <div>
              <span className="kicker">COMPETÊNCIAS</span>
              <h2>
                Tecnologias organizadas
                <br />
                pela experiência real.
              </h2>
            </div>
          </div>

          <div className="skill-grid">
            {skillGroups.map((group, index) => (
              <div className="skill-column" key={group.title}>
                <div className="skill-head">
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>
                </div>
                <div className="skill-items">
                  {group.items.map((skill) => (
                    <div key={skill}>
                      <span>{skill}</span>
                      <Check size={14} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="github-strip">
          <div>
            <Github size={26} />
            <div>
              <span>GITHUB / @NIGHTIZI</span>
              <p>Repositórios públicos, código-fonte e experimentos.</p>
            </div>
          </div>
          <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer">
            Visitar perfil <ArrowUpRight size={16} />
          </a>
        </section>

        <section className="contact" id="contato">
          <div className="contact-orb" />
          <span className="kicker">VAMOS CONSTRUIR ALGO</span>
          <h2>Tem um projeto em mente?</h2>
          <p>Eu posso ajudar a transformar uma ideia em uma interface funcional, uma automação ou uma integração entre sistemas.</p>
          <a className="contact-button" href="mailto:eduardoyduduy@gmail.com">
            <Mail size={18} /> eduardoyduduy@gmail.com <ArrowUpRight size={18} />
          </a>
        </section>
      </main>

      <footer>
        <div className="brand footer-brand">
          <span className="brand-mark">JS</span>
          <span>
            JARDSON<span className="brand-dot">.</span>SILVA
          </span>
        </div>
        <p>Desenvolvimento, automação e integração.</p>
        <button onClick={() => navigate('inicio')}>
          Voltar ao topo <ArrowUpRight size={14} />
        </button>
      </footer>

      {modalState && (
        <div className="preview-modal-backdrop" onClick={() => setModalState(null)} role="dialog" aria-modal="true" aria-label={`Preview de ${modalState.project.title}`}>
          <div className="preview-modal" onClick={(e) => e.stopPropagation()}>
            <div className="preview-modal-head">
              <div>
                <span className="kicker">{modalState.project.repoName}</span>
                <h3>{modalState.project.title} — {modalState.project.slides[modalState.slideIndex].label}</h3>
              </div>
              <div className="preview-modal-actions">
                <a href={modalState.project.url} target="_blank" rel="noreferrer" className="modal-repo-btn">
                  GitHub <ArrowUpRight size={15} />
                </a>
                <button type="button" className="modal-close-btn" onClick={() => setModalState(null)} aria-label="Fechar preview">
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="preview-modal-body">
              <img
                src={modalState.project.slides[modalState.slideIndex].src}
                alt={modalState.project.slides[modalState.slideIndex].label}
              />
            </div>

            <div className="preview-modal-foot">
              <p>{modalState.project.slides[modalState.slideIndex].caption}</p>
              {modalState.project.slides.length > 1 && (
                <div className="modal-switcher">
                  {modalState.project.slides.map((slide, idx) => (
                    <button
                      key={slide.src}
                      type="button"
                      className={idx === modalState.slideIndex ? 'active' : ''}
                      onClick={() => setModalState({ ...modalState, slideIndex: idx })}
                    >
                      {slide.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
