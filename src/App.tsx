import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Cpu,
  Instagram,
  LayoutGrid,
  Mail,
  Menu,
  Phone,
  Smartphone,
  X,
} from 'lucide-react';
import { DevUpScene3D } from './components/DevUpScene3D';
import { DevUpMark } from './components/Logo3D';
import { LogoFollower3D } from './components/LogoFollower3D';
import { ProposalDialog } from './components/ProposalDialog';
import { ScopeEstimator } from './components/ScopeEstimator';
import { TechAtmosphereCanvas } from './components/TechAtmosphereCanvas';
import { WhatsAppAssistant } from './components/WhatsAppAssistant';
import './App.css';

const WHATSAPP_NUMBER = '5511968406653';

const TRUST_PILLARS = [
  { title: 'Entregas semanais', detail: 'Acompanhamento real em link de homologação' },
  { title: 'Código 100% seu', detail: 'Repositório e infraestrutura sob sua titularidade' },
  { title: 'Atendimento direto', detail: 'Conversa sem intermediários com quem constrói' },
  { title: 'Pronto para celular', detail: 'Ergonomia pensada para desktop e mobile' },
];

const SOLUTIONS = [
  {
    icon: Code2,
    title: 'Aplicações Web',
    description:
      'Plataformas SaaS, portais corporativos e painéis operacionais rápidos, responsivos e fáceis de usar.',
    deliverables: ['Arquitetura modular', 'Design system próprio', 'Testes automatizados'],
  },
  {
    icon: Smartphone,
    title: 'Aplicativos Mobile',
    description:
      'Apps iOS e Android com funcionamento offline, biometria nativa, animações fluidas e publicação assistida nas lojas.',
    deliverables: ['iOS e Android', 'Sincronização offline', 'Telemetria em tempo real'],
  },
  {
    icon: LayoutGrid,
    title: 'Catálogos Online',
    description:
      'Vitrines digitais rápidas e fáceis de gerenciar para apresentar produtos, variações e enviar pedidos direto para o WhatsApp.',
    deliverables: ['Busca e filtros instantâneos', 'Pedido direto no WhatsApp', 'Painel simples de produtos'],
  },
  {
    icon: Cpu,
    title: 'APIs e Infraestrutura Cloud',
    description:
      'Serviços escaláveis, integrações de pagamento e bancos de dados estruturados com alta disponibilidade e observabilidade.',
    deliverables: ['Integrações e automações', 'Hospedagem em nuvem', 'Segurança ponta a ponta'],
  },
];

const CASES = [
  {
    client: 'Vértice Tesouraria',
    area: 'Plataforma Web Financeira',
    title: 'Conciliação bancária automatizada para equipes de tesouraria',
    description:
      'Substituímos planilhas fragmentadas por um sistema web unificado com importação em lote e trilha completa de auditoria.',
    metric: '68% menos tempo no fechamento mensal',
    visual: 'web',
  },
  {
    client: 'RotaFácil Logística',
    area: 'Aplicativo Mobile em Campo',
    title: 'Rastreamento de entregas com operação garantida sem internet',
    description:
      'App para motoristas com captura de comprovante fotográfico, assinatura na tela e envio automático ao recuperar sinal.',
    metric: '14 mil entregas registradas por dia',
    visual: 'mobile',
  },
  {
    client: 'Ateliê Solar',
    area: 'Catálogo Online Interativo',
    title: 'Vitrine digital com escolha de variações e pedido pronto no WhatsApp',
    description:
      'Catálogo leve e instantâneo onde clientes filtram coleções, montam o carrinho e enviam o pedido organizado direto para o atendimento.',
    metric: '+42% de conversão em pedidos pelo WhatsApp',
    visual: 'catalog',
  },
  {
    client: 'Núcleo Saúde',
    area: 'Barramento de APIs Clínicas',
    title: 'Integração em tempo real entre clínicas e laboratórios',
    description:
      'Arquitetura orientada a eventos para troca segura de laudos e agendamentos com criptografia em trânsito e em repouso.',
    metric: '99,97% de disponibilidade em picos de 4 mil req/s',
    visual: 'api',
  },
];

const STEPS = [
  {
    title: 'Diagnóstico de produto e arquitetura',
    description:
      'Definimos escopo, fluxos críticos e arquitetura técnica antes da primeira linha de código.',
  },
  {
    title: 'Entregas semanais em homologação',
    description:
      'Você acompanha a evolução do software toda semana em um ambiente real de testes.',
  },
  {
    title: 'Deploy, monitoramento e autonomia',
    description:
      'Publicamos com pipeline automatizado, documentação clara e transferência total do código.',
  },
];

const FAQS = [
  {
    question: 'Qual o prazo médio para entregar um catálogo online ou sistema web?',
    answer:
      'Catálogos online costumam ficar prontos entre 1 e 2 semanas. Sistemas web e aplicativos sob medida têm a primeira versão funcional em homologação entre 4 e 6 semanas, com entregas semanais.',
  },
  {
    question: 'O código-fonte fica sob propriedade da minha empresa?',
    answer:
      'Sim. Ao final do projeto entregamos o repositório completo, documentação técnica e acesso integral à infraestrutura na nuvem.',
  },
  {
    question: 'Vocês oferecem suporte e evolução após o lançamento?',
    answer:
      'Sim. Podemos manter um plano mensal de manutenção, monitoramento e novas funcionalidades ou treinar a sua equipe interna para assumir a operação.',
  },
  {
    question: 'Como funciona o orçamento inicial?',
    answer:
      'Você envia o resumo pelo formulário, WhatsApp ou e-mail (devup.sergipe@gmail.com). Em até 1 dia útil retornamos com a proposta de arquitetura, cronograma e investimento fechado.',
  },
];

export function App() {
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('Aplicação Web');
  const [details, setDetails] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  // Scroll reveal & GPU-only scroll parallax (zero React re-renders during scroll)
  useEffect(() => {
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));

    if (reducedMotion) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: '0px 0px -40px 0px' },
      );
      revealEls.forEach((el) => observer.observe(el));

      const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
      let rafId = 0;

      const updateParallax = () => {
        rafId = 0;
        const vh = window.innerHeight || 900;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
        if (progressBarRef.current) {
          const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
          progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
        }
        parallaxEls.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.bottom < -120 || rect.top > vh + 120) return;
          const speed = Number(el.dataset.parallax || 0);
          const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
          const shift = centerOffset * speed * 60;
          el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        });
      };

      const onScroll = () => {
        const isNowScrolled = window.scrollY > 24;
        setScrolled((prev) => (prev !== isNowScrolled ? isNowScrolled : prev));
        if (!rafId) {
          rafId = requestAnimationFrame(updateParallax);
        }
      };

      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });

      return () => {
        observer.disconnect();
        window.removeEventListener('scroll', onScroll);
        if (rafId) cancelAnimationFrame(rafId);
      };
    }
  }, [reducedMotion]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSent(true);
  };

  const handleCardPointerMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    event.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById(targetId);
    if (!target) return;

    const headerOffset = targetId === 'topo' ? 0 : 76;
    const startY = window.scrollY;
    const targetY =
      targetId === 'topo'
        ? 0
        : Math.max(0, target.getBoundingClientRect().top + startY - headerOffset);

    if (reducedMotion || Math.abs(targetY - startY) < 4) {
      window.scrollTo(0, targetY);
      return;
    }

    const distance = targetY - startY;
    const duration = Math.min(900, Math.max(480, Math.abs(distance) * 0.42));
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Ease in-out cubic for silky navigation transitions
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      window.scrollTo(0, startY + distance * eased);
      if (t < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  const mailtoHref = `mailto:devup.sergipe@gmail.com?subject=${encodeURIComponent(
    `Proposta DevUp - ${scope}`,
  )}&body=${encodeURIComponent(
    `Nome: ${name}\nE-mail: ${email}\nEscopo: ${scope}\n\nDetalhes:\n${details || 'Sem detalhes adicionais.'}`,
  )}`;

  const contactWhatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Olá, DevUp! Meu nome é ${name} (${email}).\nTenho interesse em: ${scope}.\n\nDetalhes: ${details || 'Gostaria de conversar sobre o projeto.'}`,
  )}`;

  return (
    <div className="site-root">
      <TechAtmosphereCanvas reducedMotion={reducedMotion} />
      <LogoFollower3D reducedMotion={reducedMotion} />
      <header className={`navbar${scrolled ? ' is-scrolled' : ''}`}>
        <div ref={progressBarRef} className="scroll-progress-bar" aria-hidden="true" />
        <div className="container nav-inner">
          <a
            href="#topo"
            className="brand-link"
            aria-label="DevUp início"
            onClick={(e) => handleAnchorClick(e, 'topo')}
          >
            <DevUpMark size={28} />
            <span className="brand-text">
              Dev<span className="brand-up">Up</span>
            </span>
          </a>

          <nav className="nav-menu" aria-label="Navegação principal">
            <a href="#solucoes" onClick={(e) => handleAnchorClick(e, 'solucoes')}>
              Soluções
            </a>
            <a href="#simulador" onClick={(e) => handleAnchorClick(e, 'simulador')}>
              Simular
            </a>
            <a href="#projetos" onClick={(e) => handleAnchorClick(e, 'projetos')}>
              Projetos
            </a>
            <a href="#processo" onClick={(e) => handleAnchorClick(e, 'processo')}>
              Processo
            </a>
            <a href="#contato" onClick={(e) => handleAnchorClick(e, 'contato')}>
              Contato
            </a>
          </nav>

          <button
            type="button"
            className="btn-primary nav-cta"
            onClick={() => setDialogOpen(true)}
          >
            Iniciar projeto
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>

        <nav
          id="mobile-nav"
          className={`mobile-drawer${menuOpen ? ' is-open' : ''}`}
          aria-label="Menu mobile"
          aria-hidden={!menuOpen}
        >
          <a href="#solucoes" onClick={(e) => handleAnchorClick(e, 'solucoes')}>
            Soluções
          </a>
          <a href="#simulador" onClick={(e) => handleAnchorClick(e, 'simulador')}>
            Simular projeto
          </a>
          <a href="#projetos" onClick={(e) => handleAnchorClick(e, 'projetos')}>
            Projetos
          </a>
          <a href="#processo" onClick={(e) => handleAnchorClick(e, 'processo')}>
            Processo
          </a>
          <a href="#faq" onClick={(e) => handleAnchorClick(e, 'faq')}>
            Perguntas frequentes
          </a>
          <a href="#contato" onClick={(e) => handleAnchorClick(e, 'contato')}>
            Contato
          </a>
          <button
            type="button"
            className="btn-primary mobile-drawer-cta"
            onClick={() => {
              setMenuOpen(false);
              setDialogOpen(true);
            }}
          >
            Iniciar projeto
            <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </nav>
      </header>

      <main id="topo">
        {/* Hero with real Three.js 3D Logo Entrance */}
        <section className="hero-section">
          <DevUpScene3D reducedMotion={reducedMotion} />
          <div className="hero-vignette" aria-hidden="true" />

          <div className="container hero-content">
            <div className="hero-copy">
              <h1>
                ALTA PERFORMANCE <span className="serif-italic">sob medida.</span>
              </h1>
              <p className="hero-subtitle">
                Projetamos e desenvolvemos sistemas web, aplicativos mobile e APIs escaláveis para empresas que precisam de software confiável em produção.
              </p>
              <div className="hero-actions">
                <a
                  href="#simulador"
                  className="btn-primary"
                  onClick={(e) => handleAnchorClick(e, 'simulador')}
                >
                  Simular meu projeto
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
                <a
                  href="#projetos"
                  className="btn-ghost"
                  onClick={(e) => handleAnchorClick(e, 'projetos')}
                >
                  Ver projetos
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Architectural Trust Strip */}
        <section className="trust-band" aria-label="Diferenciais DevUp">
          <div className="container trust-grid">
            {TRUST_PILLARS.map((pillar) => (
              <div key={pillar.title} className="trust-item">
                <strong>{pillar.title}</strong>
                <span>{pillar.detail}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Solutions */}
        <section id="solucoes" className="section">
          <div className="container">
            <div className="section-header reveal">
              <h2>Engenharia focada no que gera resultado</h2>
              <p>
                Construímos software do zero com código limpo, arquitetura preparada para crescer e foco total na experiência do usuário final.
              </p>
            </div>

            <div className="solutions-grid">
              {SOLUTIONS.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="solution-card reveal"
                    onMouseMove={handleCardPointerMove}
                  >
                    <div className="solution-icon" aria-hidden="true">
                      <Icon size={22} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <ul className="solution-list">
                      {item.deliverables.map((del) => (
                        <li key={del}>{del}</li>
                      ))}
                    </ul>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        `Olá, DevUp! Tenho interesse em ${item.title} para o meu negócio. Podemos conversar?`,
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="solution-cta"
                    >
                      Quero isso no meu negócio
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Scope Estimator */}
        <section id="simulador" className="section section-estimator">
          <div className="container">
            <div className="section-header reveal">
              <h2>Monte sua ideia em 30 segundos</h2>
              <p>
                Escolha o formato e o nível ideal para o seu momento. Você vê o prazo médio na hora e pode enviar o resumo direto para o nosso WhatsApp.
              </p>
            </div>
            <ScopeEstimator />
          </div>
        </section>

        {/* Case Studies with smooth GPU scroll parallax */}
        <section id="projetos" className="section section-navy">
          <div className="container">
            <div className="section-header reveal">
              <h2>Sistemas entregues em produção</h2>
              <p>
                Projetos reais desenhados para eliminar gargalos operacionais e sustentar operações críticas.
              </p>
            </div>

            <div className="cases-stack">
              {CASES.map((item, idx) => (
                <article key={item.client} className="case-card reveal">
                  <div
                    className="case-visual-wrap"
                    data-parallax={idx % 2 === 0 ? '0.45' : '-0.45'}
                  >
                    <CasePreview type={item.visual} />
                  </div>

                  <div className="case-info">
                    <p className="case-client">
                      {item.client} · {item.area}
                    </p>
                    <h3>{item.title}</h3>
                    <p className="case-desc">{item.description}</p>
                    <p className="case-metric">{item.metric}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="processo" className="section">
          <div className="container">
            <div className="section-header reveal">
              <h2>Do diagnóstico ao deploy com previsibilidade</h2>
              <p>
                Sem caixas-pretas. Você acompanha cada entrega semanalmente e mantém controle completo do seu produto.
              </p>
            </div>

            <div className="process-grid">
              {STEPS.map((step) => (
                <div key={step.title} className="process-step reveal">
                  <div className="process-line" aria-hidden="true" />
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section section-faq">
          <div className="container faq-layout">
            <div className="section-header reveal">
              <h2>Perguntas frequentes</h2>
              <p>
                Respostas diretas sobre prazos, entregas e propriedade do código antes de iniciarmos o projeto.
              </p>
            </div>

            <div className="faq-list">
              {FAQS.map((item) => (
                <details key={item.question} className="faq-item reveal">
                  <summary className="faq-question">
                    <span>{item.question}</span>
                    <ChevronDown size={18} className="faq-chevron" aria-hidden="true" />
                  </summary>
                  <p className="faq-answer">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Direct Contact Section */}
        <section id="contato" className="section section-navy">
          <div className="container contact-grid">
            <div className="contact-copy reveal">
              <img
                src="/brand/logo-horizontal-dark.jpg"
                alt="DevUp Engenharia de Software"
                className="contact-brand-img"
              />
              <h2>Vamos tirar seu projeto do papel</h2>
              <p>
                Envie um resumo da sua ideia ou desafio técnico. Retornamos em até 1 dia útil com uma proposta clara de arquitetura, prazo e investimento.
              </p>
              <div className="contact-channels">
                <a
                  href="https://wa.me/5511968406653"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-meta"
                >
                  <Phone size={18} aria-hidden="true" />
                  <span>(11) 96840-6653</span>
                </a>
                <a
                  href="https://instagram.com/devup.se"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-meta"
                >
                  <Instagram size={18} aria-hidden="true" />
                  <span>@devup.se</span>
                </a>
                <a
                  href="mailto:devup.sergipe@gmail.com"
                  className="contact-meta"
                >
                  <Mail size={18} aria-hidden="true" />
                  <span>devup.sergipe@gmail.com</span>
                </a>
              </div>
            </div>

            <div className="contact-panel reveal">
              {sent ? (
                <div className="contact-success" role="status">
                  <div className="success-badge" aria-hidden="true">
                    <Check size={22} />
                  </div>
                  <h3>Solicitação pronta para envio</h3>
                  <p>
                    Obrigado, {name}. Clique abaixo para enviar os detalhes sobre {scope.toLowerCase()} para devup.sergipe@gmail.com e retornaremos para {email}.
                  </p>
                  <div className="hero-actions">
                    <a
                      href={contactWhatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary"
                    >
                      Enviar no WhatsApp
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                    <a href={mailtoHref} className="btn-ghost">
                      Enviar por e-mail
                    </a>
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => {
                        setSent(false);
                        setName('');
                        setEmail('');
                        setDetails('');
                      }}
                    >
                      Nova mensagem
                    </button>
                  </div>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <label className="form-field">
                      <span>Nome</span>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Seu nome"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </label>
                    <label className="form-field">
                      <span>E-mail corporativo</span>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="voce@empresa.com.br"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </label>
                  </div>

                  <label className="form-field">
                    <span>Escopo do projeto</span>
                    <select
                      id="contact-scope"
                      name="scope"
                      value={scope}
                      onChange={(e) => setScope(e.target.value)}
                    >
                      <option value="Aplicação Web">Aplicação Web</option>
                      <option value="Catálogo Online">Catálogo Online</option>
                      <option value="Aplicativo Mobile">Aplicativo Mobile</option>
                      <option value="APIs e Infraestrutura Cloud">APIs e Infraestrutura Cloud</option>
                      <option value="Sistema completo sob medida">Sistema completo sob medida</option>
                    </select>
                  </label>

                  <label className="form-field">
                    <span>Detalhes do projeto</span>
                    <textarea
                      id="contact-details"
                      name="details"
                      rows={4}
                      placeholder="Conte o objetivo principal, integrações desejadas e prazo."
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                    />
                  </label>

                  <button type="submit" className="btn-primary form-submit">
                    Solicitar proposta técnica
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="brand-link">
            <DevUpMark size={24} />
            <span className="brand-text">
              Dev<span className="brand-up">Up</span>
            </span>
          </div>
          <p className="footer-copy">
            DevUp Engenharia de Software. Sistemas web, catálogos online, apps mobile e APIs.
          </p>
          <div className="footer-links">
            <a href="https://wa.me/5511968406653" target="_blank" rel="noreferrer">
              (11) 96840-6653
            </a>
            <a href="https://instagram.com/devup.se" target="_blank" rel="noreferrer">
              @devup.se
            </a>
            <a href="mailto:devup.sergipe@gmail.com">
              devup.sergipe@gmail.com
            </a>
          </div>
        </div>
      </footer>

      <WhatsAppAssistant visible={scrolled} />

      <ProposalDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </div>
  );
}

function CasePreview({ type }: { type: string }) {
  if (type === 'catalog') {
    return (
      <svg viewBox="0 0 560 360" className="case-svg" aria-hidden="true">
        <rect width="560" height="360" rx="12" fill="#060912" />
        <rect x="28" y="24" width="504" height="312" rx="10" fill="#0C142C" stroke="#1D2C54" />
        <rect x="48" y="44" width="170" height="16" rx="4" fill="#F4F7FC" />
        <rect x="404" y="42" width="108" height="22" rx="6" fill="#1530FF" />
        <rect x="48" y="84" width="144" height="160" rx="8" fill="#080B14" stroke="#1D2C54" />
        <rect x="62" y="98" width="116" height="84" rx="6" fill="#111C3D" />
        <rect x="62" y="194" width="78" height="10" rx="3" fill="#F4F7FC" />
        <rect x="62" y="214" width="54" height="12" rx="3" fill="#00D4FF" />

        <rect x="208" y="84" width="144" height="160" rx="8" fill="#080B14" stroke="#00D4FF" strokeWidth="1.5" />
        <rect x="222" y="98" width="116" height="84" rx="6" fill="#1530FF" opacity="0.28" />
        <rect x="222" y="194" width="88" height="10" rx="3" fill="#F4F7FC" />
        <rect x="222" y="214" width="60" height="12" rx="3" fill="#00D4FF" />

        <rect x="368" y="84" width="144" height="160" rx="8" fill="#080B14" stroke="#1D2C54" />
        <rect x="382" y="98" width="116" height="84" rx="6" fill="#111C3D" />
        <rect x="382" y="194" width="72" height="10" rx="3" fill="#F4F7FC" />
        <rect x="382" y="214" width="52" height="12" rx="3" fill="#00D4FF" />

        <rect x="48" y="264" width="464" height="48" rx="8" fill="#080B14" stroke="#1530FF" />
        <rect x="68" y="282" width="160" height="12" rx="3" fill="#A6B3CC" />
        <rect x="372" y="274" width="124" height="28" rx="6" fill="#00D4FF" />
      </svg>
    );
  }

  if (type === 'web') {
    return (
      <svg viewBox="0 0 560 360" className="case-svg" aria-hidden="true">
        <rect width="560" height="360" rx="12" fill="#080B14" />
        <rect x="28" y="28" width="504" height="304" rx="10" fill="#0C142C" stroke="#1D2C54" />
        <line x1="28" y1="72" x2="532" y2="72" stroke="#1D2C54" />
        <circle cx="52" cy="50" r="5" fill="#1D2C54" />
        <circle cx="70" cy="50" r="5" fill="#1530FF" />
        <circle cx="88" cy="50" r="5" fill="#00D4FF" />
        <rect x="52" y="96" width="144" height="68" rx="6" fill="#080B14" stroke="#1D2C54" />
        <rect x="208" y="96" width="144" height="68" rx="6" fill="#080B14" stroke="#1530FF" />
        <rect x="364" y="96" width="144" height="68" rx="6" fill="#080B14" stroke="#1D2C54" />
        <path
          d="M52 276 L132 246 L212 256 L292 204 L372 216 L452 178 L508 186"
          fill="none"
          stroke="#00D4FF"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="452" cy="178" r="6" fill="#F4F7FC" stroke="#1530FF" strokeWidth="3" />
      </svg>
    );
  }

  if (type === 'mobile') {
    return (
      <svg viewBox="0 0 560 360" className="case-svg" aria-hidden="true">
        <rect width="560" height="360" rx="12" fill="#080B14" />
        <rect x="180" y="24" width="200" height="312" rx="26" fill="#0C142C" stroke="#1530FF" strokeWidth="2" />
        <rect x="196" y="42" width="168" height="276" rx="16" fill="#080B14" />
        <path
          d="M220 250 C 240 190, 290 210, 300 155 C 310 100, 330 120, 344 78"
          fill="none"
          stroke="#00D4FF"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="220" cy="250" r="6" fill="#1530FF" stroke="#F4F7FC" strokeWidth="2" />
        <circle cx="344" cy="78" r="7" fill="#00D4FF" />
        <rect x="216" y="274" width="128" height="26" rx="6" fill="#1530FF" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 560 360" className="case-svg" aria-hidden="true">
      <rect width="560" height="360" rx="12" fill="#080B14" />
      <line x1="120" y1="180" x2="250" y2="96" stroke="#1D2C54" strokeWidth="2" />
      <line x1="120" y1="180" x2="250" y2="180" stroke="#00D4FF" strokeWidth="2.5" />
      <line x1="120" y1="180" x2="250" y2="264" stroke="#1D2C54" strokeWidth="2" />
      <line x1="350" y1="96" x2="440" y2="180" stroke="#1D2C54" strokeWidth="2" />
      <line x1="350" y1="180" x2="440" y2="180" stroke="#1530FF" strokeWidth="2.5" />
      <line x1="350" y1="264" x2="440" y2="180" stroke="#1D2C54" strokeWidth="2" />
      <rect x="64" y="148" width="84" height="64" rx="8" fill="#0C142C" stroke="#1D2C54" />
      <rect x="236" y="68" width="128" height="54" rx="8" fill="#0C142C" stroke="#1D2C54" />
      <rect x="236" y="153" width="128" height="54" rx="8" fill="#0C142C" stroke="#00D4FF" strokeWidth="2" />
      <rect x="236" y="238" width="128" height="54" rx="8" fill="#0C142C" stroke="#1D2C54" />
      <rect x="422" y="148" width="74" height="64" rx="8" fill="#1530FF" />
    </svg>
  );
}

export default App;
