import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Bot,
  Braces,
  Check,
  ChevronRight,
  Github,
  Layers3,
  Mail,
  Menu,
  Server,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import './src/styles.css';

const GITHUB_PROFILE = 'https://github.com/Nightizi';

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

const featuredProjects = [
  {
    number: '01',
    title: 'Nexus Ecosystem',
    kicker: 'PROJETO PRINCIPAL',
    description:
      'Monorepo e conjunto de serviços projetados para administrar bots, autenticação, integrações, dados e interfaces em uma operação centralizada.',
    stack: ['Node.js', 'Discord.js', 'Express', 'MongoDB', 'PM2'],
    url: 'https://github.com/Nightizi/MANAGER-BOT',
    variant: 'ecosystem',
  },
  {
    number: '02',
    title: 'Lumina AI',
    kicker: 'APLICAÇÃO DE IA',
    description:
      'Experiência React e TypeScript para conversar, solicitar e visualizar geração de sites com Gemini, com chat, anexos simulados e área de preview.',
    stack: ['React', 'TypeScript', 'Gemini', 'Vite', 'Framer Motion'],
    url: 'https://github.com/Nightizi/site-ia',
    variant: 'lumina',
  },
  {
    number: '03',
    title: 'Nexus Ticketing',
    kicker: 'AUTOMAÇÃO NO DISCORD',
    description:
      'Bot modular para tickets, configuração por servidor, notas privadas, avaliação de atendimentos e persistência de dados no MongoDB.',
    stack: ['Discord.js', 'MongoDB', 'Mongoose', 'SQLite'],
    url: 'https://github.com/Nightizi/Ticket-bot',
    variant: 'ticket',
  },
  {
    name: 'omni',
    number: '04',
    title: 'Omni Sensi Engine',
    kicker: 'PROTÓTIPO INTERATIVO',
    description:
      'Aplicação React com TypeScript, Vite e Tailwind preparada para integração com Gemini. Este é um projeto experimental sem promessas de resultados operacionais.',
    stack: ['React', 'TypeScript', 'Gemini', 'Tailwind', 'Vite'],
    url: 'https://github.com/Nightizi/omni-sensi-engine',
    variant: 'omni',
  },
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

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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
          <span>JARDSON<span className="brand-dot">.</span>SILVA</span>
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Navegação principal">
          <button onClick={() => navigate('sobre')}>Sobre</button>
          <button onClick={() => navigate('projetos')}>Projetos</button>
          <button onClick={() => navigate('competencias')}>Stack</button>
          <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer">GitHub</a>
          <button className="nav-contact" onClick={() => navigate('contato')}>Contato <ArrowUpRight size={15} /></button>
        </nav>

        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero" id="inicio" ref={heroRef}>
          <div className="hero-grid" />
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />

          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" />Disponível para projetos e colaboração</div>
            <h1>
              Desenvolvo sistemas<br />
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

          <div className="hero-visual" aria-label="Arquitetura visual do Nexus Ecosystem">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="core-card">
              <div className="core-icon"><Layers3 size={34} /></div>
              <span>NEXUS</span>
              <small>ECOSYSTEM</small>
            </div>
            <div className="system-node node-auth"><span>OAuth</span><Bot size={16} /></div>
            <div className="system-node node-api"><span>API</span><Server size={16} /></div>
            <div className="system-node node-data"><span>Data</span><Braces size={16} /></div>
            <div className="system-node node-ai"><span>AI</span><Sparkles size={16} /></div>
          </div>

          <button className="scroll-cue" onClick={() => navigate('sobre')} aria-label="Ir para Sobre">
            <span>SCROLL</span><ArrowDown size={16} />
          </button>
        </section>

        <section className="section about" id="sobre">
          <div className="section-heading">
            <span className="section-index">01</span>
            <div><span className="kicker">SOBRE MIM</span><h2>Construindo soluções<br />com curiosidade e código.</h2></div>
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
              <h2>Nexus <span>Ecosystem</span></h2>
            </div>
            <a className="text-link" href="https://github.com/Nightizi/MANAGER-BOT" target="_blank" rel="noreferrer">Ver código principal <ArrowUpRight size={16} /></a>
          </div>

          <div className="ecosystem-layout">
            <div className="ecosystem-architecture">
              <div className="architecture-top">
                <span>ARCHITECTURE / NEXUS</span>
                <span className="live"><i /> SOURCE AVAILABLE</span>
              </div>
              <div className="architecture-canvas">
                <div className="arch-service arch-center">
                  <Bot size={24} />
                  <strong>MANAGER</strong>
                  <small>Discord + Control</small>
                </div>
                <div className="arch-line line-a" /><div className="arch-line line-b" /><div className="arch-line line-c" /><div className="arch-line line-d" />
                <div className="arch-service arch-auth"><Sparkles size={18} /><strong>AUTH</strong></div>
                <div className="arch-service arch-api"><Server size={18} /><strong>API</strong></div>
                <div className="arch-service arch-db"><Braces size={18} /><strong>MONGO</strong></div>
                <div className="arch-service arch-discord"><Bot size={18} /><strong>BOTS</strong></div>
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
                  <div key={item}><Check size={15} /><span>{item}</span></div>
                ))}
              </div>
              <p className="scope-note">Alguns módulos são protótipos ou demonstrações locais. A apresentação diferencia o que foi implementado de ações que ainda são simuladas no código.</p>
            </div>
          </div>

          <div className="nexus-components">
            {nexusProjects.map((project) => (
              <a className="nexus-card" href={project.url} target="_blank" rel="noreferrer" key={project.name}>
                <div className="nexus-card-head"><span>{project.role}</span><ArrowUpRight size={16} /></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tag-row">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
              </a>
            ))}
          </div>
        </section>

        <section className="section featured">
          <div className="section-heading compact">
            <span className="section-index">02</span>
            <div><span className="kicker">PROJETOS SELECIONADOS</span><h2>Do conceito à implementação.</h2></div>
          </div>

          <div className="project-grid">
            {featuredProjects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className={`project-preview preview-${project.variant}`}>
                  {project.variant === 'ecosystem' && <><div className="preview-core"><Layers3 /></div><div className="preview-pill one">API</div><div className="preview-pill two">BOT</div><div className="preview-pill three">DATA</div></>}
                  {project.variant === 'lumina' && <><div className="lumina-sidebar"><i /><i /><i /></div><div className="lumina-chat"><b /><b /><b /></div><div className="lumina-preview"><span /><span /><span /></div></>}
                  {project.variant === 'ticket' && <><div className="ticket-window"><div><i /><i /><i /></div><b /><b /><b /></div></>}
                  {project.variant === 'omni' && <><div className="omni-radar"><span /><span /><span /></div></>}
                </div>
                <div className="project-content">
                  <div className="project-meta"><span>{project.number}</span><span>{project.kicker}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-row">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <a href={project.url} target="_blank" rel="noreferrer" className="project-link">Abrir repositório <ArrowUpRight size={16} /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section skills" id="competencias">
          <div className="section-heading compact">
            <span className="section-index">03</span>
            <div><span className="kicker">COMPETÊNCIAS</span><h2>Tecnologias organizadas<br />pela experiência real.</h2></div>
          </div>

          <div className="skill-grid">
            {skillGroups.map((group, index) => (
              <div className="skill-column" key={group.title}>
                <div className="skill-head"><span>0{index + 1}</span><div><h3>{group.title}</h3><p>{group.description}</p></div></div>
                <div className="skill-items">
                  {group.items.map((skill) => <div key={skill}><span>{skill}</span><Check size={14} /></div>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="github-strip">
          <div><Github size={26} /><div><span>GITHUB / @NIGHTIZI</span><p>Repositórios públicos, código-fonte e experimentos.</p></div></div>
          <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer">Visitar perfil <ArrowUpRight size={16} /></a>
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
        <div className="brand footer-brand"><span className="brand-mark">JS</span><span>JARDSON<span className="brand-dot">.</span>SILVA</span></div>
        <p>Desenvolvimento, automação e integração.</p>
        <button onClick={() => navigate('inicio')}>Voltar ao topo <ArrowUpRight size={14} /></button>
      </footer>
    </>
  );
}

export default App;
