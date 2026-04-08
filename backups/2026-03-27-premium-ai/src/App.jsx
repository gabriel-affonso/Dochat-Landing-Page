import { useEffect, useRef, useState } from 'react';

const navigation = [
  { label: 'Produto', href: '#produto' },
  { label: 'Recursos', href: '#recursos' },
  { label: 'Casos de uso', href: '#casos' },
  { label: 'Segurança', href: '#seguranca' },
  { label: 'Preços', href: '#precos' },
  { label: 'FAQ', href: '#faq' }
];

const heroBullets = [
  'Entende documentos, histórico e intenção em conjunto.',
  'Reduz leitura manual, triagem e troca de contexto.',
  'Organiza conhecimento e acelera execução com clareza.'
];

const companyLogos = ['ORBIT', 'AXIS', 'NEXO', 'PULSO', 'LUMEN'];

const proofMetrics = [
  { value: '+61%', label: 'ganho ilustrativo em velocidade de busca operacional' },
  { value: '3,1x', label: 'mais fluidez para transformar conteúdo em próxima ação' },
  { value: '< 30s', label: 'para chegar a uma resposta contextualizada útil' }
];

const steps = [
  {
    icon: UploadIcon,
    title: 'Envie ou conecte seus conteúdos',
    description: 'Centralize documentos, bases internas e materiais críticos em um fluxo simples.'
  },
  {
    icon: ChatIcon,
    title: 'Faça perguntas ou solicite ações',
    description: 'Peça análises, resumos, comparações e tarefas com linguagem natural.'
  },
  {
    icon: BrainIcon,
    title: 'Receba respostas com contexto',
    description: 'O Dochat considera o conteúdo, o objetivo e o histórico para responder melhor.'
  },
  {
    icon: WorkflowIcon,
    title: 'Organize, automatize e avance',
    description: 'Transforme o que encontrou em decisões, rotinas e próximos passos executáveis.'
  }
];

const features = [
  {
    icon: DocumentIcon,
    title: 'Chat com documentos',
    description: 'Converse com PDFs, relatórios, playbooks e materiais internos em uma interface direta.',
    detail: 'Leitura contextual por conversa, não apenas busca por trecho.',
    highlight: true
  },
  {
    icon: BrainIcon,
    title: 'Compreensão contextual',
    description: 'A IA relaciona perguntas, fontes e histórico para responder com mais precisão.',
    detail: 'Útil para fluxos onde nuance faz diferença.',
    highlight: true
  },
  {
    icon: SearchIcon,
    title: 'Extração de informações',
    description: 'Localize cláusulas, datas, riscos, pendências e fatos-chave sem leitura linear.',
    detail: 'Ideal para triagem rápida.'
  },
  {
    icon: SummaryIcon,
    title: 'Resumos inteligentes',
    description: 'Condense documentos extensos em sínteses úteis para decisão e alinhamento.',
    detail: 'Resumo executivo, técnico ou operacional.'
  },
  {
    icon: LayersIcon,
    title: 'Organização de conhecimento',
    description: 'Agrupe fontes, mantenha histórico e preserve contexto de trabalho em um só lugar.',
    detail: 'Menos dispersão, mais continuidade.'
  },
  {
    icon: WorkflowIcon,
    title: 'Automação de tarefas',
    description: 'Dispare ações a partir do que foi encontrado no conteúdo ou decidido na conversa.',
    detail: 'Do insight ao próximo passo com menos atrito.'
  },
  {
    icon: TargetIcon,
    title: 'Respostas precisas',
    description: 'Respostas objetivas com foco em clareza, relevância e ação prática.',
    detail: 'Menos ruído, mais utilidade.'
  },
  {
    icon: BoltIcon,
    title: 'Experiência rápida',
    description: 'Fluxo leve para consultar, decidir e seguir trabalhando sem perder o ritmo.',
    detail: 'Pensado para uso recorrente.'
  },
  {
    icon: LayoutIcon,
    title: 'Interface limpa e produtiva',
    description: 'Estrutura visual pensada para escanear, comparar e agir com segurança.',
    detail: 'Foco no que importa.'
  },
  {
    icon: ShieldIcon,
    title: 'Segurança e controle',
    description: 'Camadas de privacidade, acesso e governança pensadas para times profissionais.',
    detail: 'Confiança para uso sério.'
  }
];

const useCases = [
  {
    icon: DocumentIcon,
    title: 'Análise de documentos',
    description: 'Revise contratos, políticas, propostas e relatórios com perguntas objetivas e respostas claras.'
  },
  {
    icon: SearchIcon,
    title: 'Pesquisa rápida em conteúdo interno',
    description: 'Encontre decisões passadas, regras, instruções e dados críticos sem depender de memória dispersa.'
  },
  {
    icon: WorkflowIcon,
    title: 'Apoio operacional',
    description: 'Acelere atendimento, operações, backoffice e rotinas que exigem consulta frequente.'
  },
  {
    icon: SummaryIcon,
    title: 'Revisão de informação',
    description: 'Resuma, compare versões e destaque diferenças relevantes antes de seguir para execução.'
  },
  {
    icon: LayersIcon,
    title: 'Centralização de conhecimento',
    description: 'Reúna documentos e contexto em um ambiente mais organizado, útil e menos fragmentado.'
  },
  {
    icon: TeamIcon,
    title: 'Fluxos para equipes',
    description: 'Compartilhe contexto, padronize leitura e reduza retrabalho entre áreas e responsáveis.'
  },
  {
    icon: TargetIcon,
    title: 'Produtividade individual',
    description: 'Use o Dochat como camada pessoal de clareza para decidir mais rápido e perder menos tempo.'
  }
];

const differentials = [
  {
    title: 'Entende contexto, não só palavras-chave',
    description: 'O Dochat conecta documento, intenção da pergunta e sequência da conversa para responder com mais consistência.'
  },
  {
    title: 'Reduz tempo gasto com leitura e triagem',
    description: 'Menos troca de abas, menos procura manual e menos esforço para achar o que já existe.'
  },
  {
    title: 'Transforma informação em ação',
    description: 'O valor não termina na resposta. O fluxo segue para organização, decisão e execução.'
  }
];

const securityItems = [
  {
    icon: LockIcon,
    title: 'Privacidade e acesso',
    description: 'Estruture permissões e acesso de forma coerente com fluxos profissionais e times em crescimento.'
  },
  {
    icon: ShieldIcon,
    title: 'Ambiente confiável',
    description: 'Arquitetura pensada para estabilidade, previsibilidade e uso contínuo em operações reais.'
  },
  {
    icon: LayersIcon,
    title: 'Controle por contexto',
    description: 'Organize espaços, conteúdos e responsabilidades com mais clareza e menos improviso.'
  }
];

const plans = [
  {
    name: 'Starter',
    price: 'R$ 29',
    period: '/mês',
    description: 'Para uso individual com foco em produtividade e organização do dia a dia.',
    features: ['1 usuário', 'Chat com documentos', 'Resumos e extração básica', 'Upload de arquivos e histórico'],
    cta: 'Começar'
  },
  {
    name: 'Pro',
    price: 'R$ 79',
    period: '/mês',
    description: 'Para profissionais e pequenas equipes que precisam de mais profundidade e automação.',
    features: ['Até 5 usuários', 'Coleções e contextos compartilhados', 'Automação de fluxos', 'Prioridade no suporte'],
    cta: 'Testar Dochat',
    featured: true
  },
  {
    name: 'Business',
    price: 'Sob consulta',
    period: '',
    description: 'Para operações mais complexas, governança ampliada e implantação orientada.',
    features: ['SSO e controles avançados', 'Implantação assistida', 'Ambientes e permissões ampliadas', 'Suporte dedicado'],
    cta: 'Solicitar demo'
  }
];

const faqs = [
  {
    question: 'O que é o Dochat?',
    answer:
      'O Dochat é uma plataforma de IA para produtividade que permite conversar com documentos, organizar conhecimento e acelerar tarefas com contexto.'
  },
  {
    question: 'Como funciona?',
    answer:
      'Você envia ou conecta conteúdos, faz perguntas ou solicita ações e recebe respostas contextualizadas que podem virar organização, decisão ou automação.'
  },
  {
    question: 'Posso usar com meus próprios documentos?',
    answer:
      'Sim. A proposta do Dochat é justamente trabalhar sobre documentos, conteúdos e materiais reais do seu fluxo de trabalho.'
  },
  {
    question: 'O Dochat guarda contexto?',
    answer:
      'Sim. O produto foi desenhado para preservar continuidade, histórico e organização do trabalho, o que melhora a utilidade das interações.'
  },
  {
    question: 'É seguro?',
    answer:
      'O posicionamento do produto é profissional e orientado a confiança, com foco em privacidade, controle de acesso e estrutura para uso sério.'
  },
  {
    question: 'Existe teste gratuito?',
    answer:
      'A página prevê entrada simples para teste e também uma rota de demonstração para equipes que queiram avaliar o produto com mais contexto.'
  },
  {
    question: 'Funciona para equipes?',
    answer:
      'Sim. O Dochat atende bem uso individual, mas ganha ainda mais valor quando times precisam compartilhar contexto e reduzir atrito operacional.'
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="shell">
      <div className="hero-glow pulse-soft left-[-10rem] top-[9rem] h-[18rem] w-[18rem] bg-cyan-400/10 sm:h-[24rem] sm:w-[24rem]" />
      <div className="hero-glow floating-delayed right-[-7rem] top-[18rem] h-[16rem] w-[16rem] bg-indigo-400/10 sm:h-[22rem] sm:w-[22rem]" />

      <Header menuOpen={menuOpen} scrolled={scrolled} onToggleMenu={() => setMenuOpen((open) => !open)} onCloseMenu={() => setMenuOpen(false)} />

      <main className="relative z-10">
        <Hero />
        <SocialProof />
        <HowItWorks />
        <FeaturesSection />
        <UseCasesSection />
        <DifferentialsSection />
        <SecuritySection />
        <PricingSection />
        <FaqSection />
        <FinalCta />
      </main>

      <Footer />
    </div>
  );
}

function Header({ menuOpen, scrolled, onToggleMenu, onCloseMenu }) {
  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div
        className={`mx-auto max-w-7xl rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'border border-white/10 bg-slate-950/70 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.9)] backdrop-blur-2xl'
            : 'border border-transparent bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-5">
          <a href="#topo" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300/25 via-cyan-300/10 to-indigo-400/20 text-cyan-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
              <SparkIcon />
            </span>
            <div>
              <div className="font-display text-lg font-semibold tracking-tight text-white">Dochat</div>
              <div className="text-xs text-slate-400">IA para produtividade e documentos</div>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 lg:flex">
            {navigation.map((item) => (
              <a key={item.label} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="#faq"
              className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-white/20 hover:text-white"
            >
              Ver detalhes
            </a>
            <a
              href="#cta"
              className="button-primary rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
            >
              Testar Dochat
            </a>
          </div>

          <button
            type="button"
            aria-label="Abrir navegação"
            aria-expanded={menuOpen}
            onClick={onToggleMenu}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white lg:hidden"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        <div
          className={`grid overflow-hidden transition-all duration-300 lg:hidden ${
            menuOpen ? 'grid-rows-[1fr] border-t border-white/10' : 'grid-rows-[0fr]'
          }`}
        >
          <div className="min-h-0">
            <nav className="flex flex-col gap-1 px-4 py-4 text-sm text-slate-300">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={onCloseMenu}
                  className="rounded-2xl px-3 py-3 transition hover:bg-white/[0.04] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 grid gap-2">
                <a
                  href="#cta"
                  onClick={onCloseMenu}
                  className="button-primary rounded-2xl bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 px-4 py-3 text-center text-sm font-semibold text-slate-950"
                >
                  Começar agora
                </a>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="topo" className="px-4 pb-16 pt-10 sm:px-6 sm:pb-20 lg:px-8 lg:pb-28 lg:pt-12">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(540px,0.92fr)] lg:items-center">
        <Reveal className="relative">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/15 bg-cyan-300/10 px-3 py-2 text-sm text-cyan-100">
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(103,199,255,0.8)]" />
            IA para produtividade e documentos
          </div>

          <div className="max-w-2xl">
            <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[4.4rem] lg:leading-[1.02]">
              Converse com seus documentos. Automatize seu trabalho.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
              O Dochat entende contexto, organiza informação e acelera decisões com uma experiência clara, elegante e pronta para uso real.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#precos"
              className="button-primary inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 px-6 py-3.5 text-base font-semibold text-slate-950 transition hover:-translate-y-0.5"
            >
              Testar Dochat
            </a>
            <a
              href="#cta"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.03] px-6 py-3.5 text-base font-semibold text-white transition hover:border-white/20 hover:bg-white/[0.06]"
            >
              Solicitar demo
            </a>
          </div>

          <div className="mt-8 grid gap-3 sm:max-w-xl">
            {heroBullets.map((bullet) => (
              <div
                key={bullet}
                className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-slate-200"
              >
                <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-cyan-300/12 text-cyan-100">
                  <CheckIcon />
                </span>
                <span>{bullet}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3 text-sm text-slate-400">
            <span className="rounded-full border border-white/10 px-4 py-2">Contexto contínuo</span>
            <span className="rounded-full border border-white/10 px-4 py-2">Busca com ação</span>
            <span className="rounded-full border border-white/10 px-4 py-2">Automação com clareza</span>
          </div>
        </Reveal>

        <Reveal delay={120} className="relative">
          <ProductMockup />
        </Reveal>
      </div>
    </section>
  );
}

function SocialProof() {
  return (
    <section className="section-divider px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <Reveal className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <SectionEyebrow>Credibilidade</SectionEyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Projetado para fluxos de trabalho modernos.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Feito para equipes que precisam de contexto, velocidade e controle, sem abrir mão de uma experiência limpa e confiável.
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5 text-sm text-slate-400">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Espaço para logos de clientes</p>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {companyLogos.map((logo) => (
                <div
                  key={logo}
                  className="flex h-14 items-center justify-center rounded-2xl border border-white/8 bg-slate-950/40 font-display text-sm tracking-[0.28em] text-slate-300"
                >
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {proofMetrics.map((item, index) => (
            <Reveal key={item.label} delay={index * 80}>
              <div className="panel rounded-[28px] p-6">
                <div className="font-display text-3xl font-semibold text-white">{item.value}</div>
                <p className="mt-3 text-sm leading-6 text-slate-300">{item.label}</p>
                <div className="mt-6 h-px bg-gradient-to-r from-cyan-300/0 via-cyan-300/30 to-cyan-300/0" />
                <p className="mt-4 text-xs uppercase tracking-[0.22em] text-slate-500">Indicadores ilustrativos</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="produto" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <SectionEyebrow>Como funciona</SectionEyebrow>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Um fluxo direto entre conteúdo, contexto e ação.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">
            O Dochat foi desenhado para reduzir atrito operacional: reunir material, responder com contexto e transformar resultado em próxima etapa.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 70}>
              <div className="panel rounded-[28px] p-6">
                <div className="flex items-center justify-between">
                  <IconBadge icon={step.icon} />
                  <span className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section id="recursos" className="section-divider px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <SectionEyebrow>Recursos principais</SectionEyebrow>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Recursos pensados para uso intenso, não para parecer impressionante apenas em uma demo.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">
            Cada parte da experiência foi desenhada para apoiar leitura, decisão, organização e execução com o mínimo de ruído visual.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => (
            <Reveal
              key={feature.title}
              delay={index * 55}
              className={feature.highlight ? 'md:col-span-2' : ''}
            >
              <div
                className={`group h-full rounded-[30px] p-[1px] transition duration-300 ${
                  feature.highlight
                    ? 'bg-gradient-to-br from-cyan-300/30 via-indigo-300/20 to-white/8'
                    : 'bg-gradient-to-br from-white/12 via-white/6 to-white/0'
                }`}
              >
                <div className="panel h-full rounded-[29px] p-6 transition duration-300 group-hover:-translate-y-1">
                  <div className="flex items-center justify-between gap-4">
                    <IconBadge icon={feature.icon} large={feature.highlight} />
                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-500">
                      {feature.highlight ? 'Destaque' : 'Recurso'}
                    </span>
                  </div>

                  <h3 className={`mt-6 font-semibold text-white ${feature.highlight ? 'text-2xl' : 'text-xl'}`}>
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-[15px]">{feature.description}</p>
                  <div className="mt-6 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-slate-400">
                    {feature.detail}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function UseCasesSection() {
  return (
    <section id="casos" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <SectionEyebrow>Casos de uso</SectionEyebrow>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Aplicações práticas para trabalho real.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">
            O valor do Dochat aparece quando informação deixa de ser um problema operacional e passa a sustentar respostas, alinhamento e avanço.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {useCases.map((useCase, index) => (
            <Reveal key={useCase.title} delay={index * 60}>
              <div className="panel-soft h-full rounded-[28px] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/14">
                <IconBadge icon={useCase.icon} />
                <h3 className="mt-5 text-xl font-semibold text-white">{useCase.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{useCase.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function DifferentialsSection() {
  return (
    <section className="section-divider px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="panel-strong outline-glow overflow-hidden rounded-[32px] px-6 py-8 sm:px-8 sm:py-10">
            <SectionEyebrow>Diferenciais</SectionEyebrow>
            <h2 className="mt-4 max-w-xl font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Menos busca cega. Mais contexto acionável.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              O Dochat combina IA, organização e execução em uma experiência só. Não é apenas uma camada de consulta. É uma base mais útil para trabalhar.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                <div className="font-display text-3xl font-semibold text-white">1</div>
                <p className="mt-3 text-sm leading-6 text-slate-300">Experiência única para buscar, entender e agir.</p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                <div className="font-display text-3xl font-semibold text-white">360°</div>
                <p className="mt-3 text-sm leading-6 text-slate-300">Visão do trabalho com histórico, conteúdo e próxima etapa.</p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                <div className="font-display text-3xl font-semibold text-white">Real</div>
                <p className="mt-3 text-sm leading-6 text-slate-300">Desenhado para rotina profissional, não só para apresentação.</p>
              </div>
            </div>

            <div className="mt-8 grid gap-3">
              {differentials.map((item) => (
                <div key={item.title} className="rounded-[24px] border border-white/8 bg-slate-950/35 px-5 py-4">
                  <div className="flex items-start gap-4">
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-300/12 text-cyan-100">
                      <CheckIcon />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="grid gap-4">
            <Reveal delay={80}>
              <div className="panel rounded-[30px] p-6">
                <SectionEyebrow>Fluxo</SectionEyebrow>
                <h3 className="mt-4 text-2xl font-semibold text-white">Da informação dispersa à execução organizada.</h3>
                <div className="mt-6 space-y-4">
                  <FlowRow label="Conteúdo" description="Documentos, arquivos, histórico e conhecimento interno." />
                  <FlowRow label="Contexto" description="Perguntas, intenção e relações entre fontes." />
                  <FlowRow label="Ação" description="Respostas úteis, automações e próximos passos claros." />
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div className="panel-soft rounded-[28px] p-6">
                  <IconBadge icon={BrainIcon} />
                  <h3 className="mt-5 text-xl font-semibold text-white">Precisão com nuance</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    O sistema entende a pergunta dentro do fluxo, em vez de reagir a termos isolados.
                  </p>
                </div>
                <div className="panel-soft rounded-[28px] p-6">
                  <IconBadge icon={WorkflowIcon} />
                  <h3 className="mt-5 text-xl font-semibold text-white">Menos atrito operacional</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    Uma camada única para consultar, organizar e avançar com segurança.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function SecuritySection() {
  return (
    <section id="seguranca" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <Reveal className="max-w-2xl">
            <SectionEyebrow>Segurança e confiança</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Estrutura séria para uso profissional.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">
              O Dochat comunica solidez desde a arquitetura da experiência: privacidade, controle de acesso, confiabilidade e clareza operacional.
            </p>

            <div className="mt-8 grid gap-4">
              {securityItems.map((item, index) => (
                <Reveal key={item.title} delay={index * 80}>
                  <div className="panel-soft rounded-[26px] p-5">
                    <div className="flex items-start gap-4">
                      <IconBadge icon={item.icon} />
                      <div>
                        <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-300">{item.description}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="panel-strong overflow-hidden rounded-[32px] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Visão institucional</p>
                  <h3 className="mt-3 text-2xl font-semibold text-white">Controles visíveis, experiência tranquila.</h3>
                </div>
                <span className="hidden rounded-full border border-emerald-300/20 bg-emerald-300/10 px-4 py-2 text-sm text-emerald-200 sm:inline-flex">
                  Ambiente seguro
                </span>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[26px] border border-white/8 bg-white/[0.03] p-5">
                  <div className="text-sm text-slate-400">Camadas</div>
                  <div className="mt-4 space-y-3">
                    <SecurityLayer label="Acesso" value="Permissões e espaços bem definidos" />
                    <SecurityLayer label="Conteúdo" value="Organização por contexto e origem" />
                    <SecurityLayer label="Operação" value="Rotina previsível e auditável" />
                  </div>
                </div>
                <div className="rounded-[26px] border border-white/8 bg-white/[0.03] p-5">
                  <div className="text-sm text-slate-400">Princípios</div>
                  <div className="mt-4 space-y-3">
                    <Pill text="Privacidade por padrão" />
                    <Pill text="Controle com simplicidade" />
                    <Pill text="Confiabilidade no dia a dia" />
                    <Pill text="Arquitetura pensada para equipes" />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="precos" className="section-divider px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <SectionEyebrow>Preços</SectionEyebrow>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Planos claros para entrar rápido e crescer com segurança.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">
            Uma estrutura simples para começar, escalar uso e adaptar governança conforme a maturidade da operação.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 xl:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 80}>
              <div
                className={`h-full rounded-[30px] p-[1px] ${
                  plan.featured
                    ? 'bg-gradient-to-br from-cyan-300/35 via-sky-400/20 to-indigo-300/28'
                    : 'bg-gradient-to-br from-white/12 via-white/4 to-white/0'
                }`}
              >
                <div
                  className={`h-full rounded-[29px] p-6 sm:p-7 ${
                    plan.featured ? 'panel-strong outline-glow' : 'panel'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-semibold text-white">{plan.name}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-300">{plan.description}</p>
                    </div>
                    {plan.featured && (
                      <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-100">
                        Principal
                      </span>
                    )}
                  </div>

                  <div className="mt-8 flex items-end gap-2">
                    <span className="font-display text-4xl font-semibold text-white">{plan.price}</span>
                    {plan.period && <span className="pb-1 text-sm text-slate-400">{plan.period}</span>}
                  </div>

                  <div className="mt-8 space-y-3">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3 text-sm text-slate-200">
                        <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-cyan-300/12 text-cyan-100">
                          <CheckIcon />
                        </span>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="#cta"
                    className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${
                      plan.featured
                        ? 'button-primary bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 text-slate-950 hover:-translate-y-0.5'
                        : 'border border-white/10 bg-white/[0.03] text-white hover:border-white/20 hover:bg-white/[0.06]'
                    }`}
                  >
                    {plan.cta}
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section id="faq" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.86fr_1.14fr]">
        <Reveal className="max-w-2xl">
          <SectionEyebrow>FAQ</SectionEyebrow>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Perguntas frequentes.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">
            Respostas objetivas para ajudar a entender a proposta do produto sem ruído comercial.
          </p>
        </Reveal>

        <div className="space-y-4">
          {faqs.map((item, index) => (
            <Reveal key={item.question} delay={index * 60}>
              <FaqItem item={item} defaultOpen={index === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="cta" className="section-divider px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="panel-strong outline-glow overflow-hidden rounded-[34px] px-6 py-10 sm:px-8 lg:px-12 lg:py-14">
            <div className="hero-glow left-[5%] top-[30%] h-48 w-48 bg-cyan-300/10" />
            <div className="hero-glow right-[10%] top-[18%] h-56 w-56 bg-indigo-400/10" />

            <div className="relative z-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <SectionEyebrow>Comece agora</SectionEyebrow>
                <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Menos tempo procurando. Mais tempo decidindo.
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                  Leve contexto, organização e ação para o seu fluxo de trabalho com uma plataforma de IA desenhada para clareza, produtividade e controle.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <a
                  href="#precos"
                  className="button-primary inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 px-6 py-4 text-base font-semibold text-slate-950 transition hover:-translate-y-0.5"
                >
                  Começar agora
                </a>
                <a
                  href="mailto:contato@dochat.ai"
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-6 py-4 text-base font-semibold text-white transition hover:border-white/20 hover:bg-white/[0.06]"
                >
                  Solicitar demo
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-4 pb-10 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-[28px] border border-white/8 bg-slate-950/40 px-6 py-8 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="font-display text-2xl font-semibold text-white">Dochat</div>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">
            Plataforma de IA para produtividade, interação com documentos e automação contextual.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-slate-400">
          <a href="#produto" className="transition hover:text-white">
            Produto
          </a>
          <a href="#precos" className="transition hover:text-white">
            Preços
          </a>
          <a href="#seguranca" className="transition hover:text-white">
            Segurança
          </a>
          <a href="#faq" className="transition hover:text-white">
            FAQ
          </a>
          <a href="/" className="transition hover:text-white">
            Termos
          </a>
          <a href="/" className="transition hover:text-white">
            Privacidade
          </a>
          <a href="mailto:contato@dochat.ai" className="transition hover:text-white">
            Contato
          </a>
        </div>

        <div className="text-sm text-slate-500">© 2026 Dochat. Todos os direitos reservados.</div>
      </div>
    </footer>
  );
}

function ProductMockup() {
  const sources = ['Contrato Mestre.pdf', 'Playbook Operacional', 'Base de processos', 'Análise trimestral'];
  const highlights = [
    { title: 'Riscos encontrados', value: '3 itens com prioridade alta' },
    { title: 'Resumo executivo', value: '4 decisões recomendadas' },
    { title: 'Automação pronta', value: 'Enviar tarefa para Operações' }
  ];

  return (
    <div className="relative mx-auto max-w-[720px]">
      <div className="floating absolute -left-6 top-8 hidden h-28 w-28 rounded-[28px] border border-cyan-300/18 bg-cyan-300/8 blur-[1px] lg:block" />
      <div className="floating-delayed absolute -right-4 bottom-10 hidden h-24 w-24 rounded-full bg-indigo-400/12 blur-3xl lg:block" />

      <div className="rounded-[34px] p-[1px] bg-gradient-to-br from-cyan-300/40 via-white/8 to-indigo-300/28">
        <div className="panel-strong overflow-hidden rounded-[33px] p-3 sm:p-4">
          <div className="rounded-[28px] border border-white/8 bg-[#07101f]/95 p-3 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[22px] border border-white/6 bg-white/[0.03] px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_16px_rgba(110,231,183,0.85)]" />
                <div>
                  <div className="text-sm font-semibold text-white">Workspace ativo</div>
                  <div className="text-xs text-slate-400">Operações • Documentos • Automação</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="rounded-full border border-white/10 px-3 py-1.5">Contexto preservado</span>
                <span className="rounded-full border border-cyan-300/16 bg-cyan-300/8 px-3 py-1.5 text-cyan-100">
                  IA pronta
                </span>
              </div>
            </div>

            <div className="mt-4 grid gap-4 xl:grid-cols-[0.7fr_1.2fr_0.92fr]">
              <div className="space-y-4">
                <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
                  <div className="text-xs uppercase tracking-[0.22em] text-slate-500">Fontes conectadas</div>
                  <div className="mt-4 space-y-2">
                    {sources.map((source, index) => (
                      <div
                        key={source}
                        className={`rounded-2xl border px-3 py-3 text-sm ${
                          index === 0
                            ? 'border-cyan-300/18 bg-cyan-300/10 text-cyan-50'
                            : 'border-white/6 bg-slate-950/45 text-slate-300'
                        }`}
                      >
                        {source}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
                  <div className="text-xs uppercase tracking-[0.22em] text-slate-500">Status</div>
                  <div className="mt-4 space-y-3">
                    <StatusMeter label="Indexação" value="92%" />
                    <StatusMeter label="Cobertura de contexto" value="Alta" />
                    <StatusMeter label="Ações sugeridas" value="5" />
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs uppercase tracking-[0.22em] text-slate-500">Conversação contextual</div>
                    <div className="mt-2 text-base font-semibold text-white">Pergunte. Resuma. Execute.</div>
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">Sessão 02</span>
                </div>

                <div className="mt-5 space-y-3">
                  <ChatBubble
                    author="Você"
                    content="Quais riscos operacionais aparecem no contrato e o que precisa virar ação ainda hoje?"
                    tone="user"
                  />
                  <ChatBubble
                    author="Dochat"
                    content="Encontrei 3 riscos prioritários, destaquei as cláusulas relevantes e organizei uma lista de ações para Operações e Jurídico."
                    tone="assistant"
                  />
                  <div className="rounded-[22px] border border-white/8 bg-slate-950/55 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-sm font-semibold text-white">Próximos passos sugeridos</div>
                      <span className="text-xs text-slate-500">Automação disponível</span>
                    </div>
                    <div className="mt-4 grid gap-2">
                      <Pill text="Criar checklist de revisão" />
                      <Pill text="Notificar responsáveis" />
                      <Pill text="Gerar resumo executivo" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {highlights.map((item) => (
                  <div key={item.title} className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
                    <div className="text-xs uppercase tracking-[0.22em] text-slate-500">{item.title}</div>
                    <div className="mt-3 text-base font-semibold text-white">{item.value}</div>
                    <div className="mt-4 h-2 rounded-full bg-slate-900">
                      <div className="h-2 rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400" style={{ width: '72%' }} />
                    </div>
                  </div>
                ))}

                <div className="rounded-[24px] border border-white/8 bg-gradient-to-br from-cyan-300/10 via-white/[0.03] to-indigo-300/10 p-4">
                  <div className="text-xs uppercase tracking-[0.22em] text-slate-500">Linha do tempo</div>
                  <div className="mt-4 space-y-4">
                    <TimelineItem title="Documento analisado" subtitle="Resumo e riscos organizados automaticamente" />
                    <TimelineItem title="Responsáveis identificados" subtitle="Equipe sugerida com base no conteúdo" />
                    <TimelineItem title="Fluxo preparado" subtitle="Checklist pronto para seguir execução" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FaqItem({ item, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="panel rounded-[26px]">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
      >
        <span className="text-base font-semibold text-white sm:text-lg">{item.question}</span>
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] transition ${
            open ? 'rotate-180 text-cyan-100' : 'text-slate-400'
          }`}
        >
          <ChevronDownIcon />
        </span>
      </button>

      <div className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="min-h-0 overflow-hidden">
          <div className="border-t border-white/8 px-5 py-5 text-sm leading-7 text-slate-300 sm:px-6">{item.answer}</div>
        </div>
      </div>
    </div>
  );
}

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
      <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
      {children}
    </div>
  );
}

function IconBadge({ icon: Icon, large = false }) {
  return (
    <span
      className={`flex items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-300/14 via-white/[0.03] to-indigo-300/12 text-cyan-50 ${
        large ? 'h-14 w-14' : 'h-12 w-12'
      }`}
    >
      <Icon className={large ? 'h-6 w-6' : 'h-5 w-5'} />
    </span>
  );
}

function FlowRow({ label, description }) {
  return (
    <div className="flex items-start gap-4 rounded-[22px] border border-white/8 bg-white/[0.03] px-4 py-4">
      <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-cyan-300/12 text-cyan-100">
        <ArrowUpRightIcon />
      </span>
      <div>
        <div className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">{label}</div>
        <p className="mt-2 text-sm leading-6 text-slate-300">{description}</p>
      </div>
    </div>
  );
}

function SecurityLayer({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-slate-950/45 px-4 py-3">
      <div className="text-xs uppercase tracking-[0.22em] text-slate-500">{label}</div>
      <div className="mt-2 text-sm text-slate-200">{value}</div>
    </div>
  );
}

function Pill({ text }) {
  return (
    <div className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200">
      {text}
    </div>
  );
}

function StatusMeter({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-slate-950/45 px-4 py-3">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="text-slate-400">{label}</span>
        <span className="font-semibold text-white">{value}</span>
      </div>
    </div>
  );
}

function ChatBubble({ author, content, tone }) {
  const shellClass =
    tone === 'assistant'
      ? 'border-cyan-300/14 bg-cyan-300/8'
      : 'border-white/8 bg-slate-950/55';

  return (
    <div className={`rounded-[22px] border px-4 py-4 ${shellClass}`}>
      <div className="text-xs uppercase tracking-[0.22em] text-slate-500">{author}</div>
      <p className="mt-2 text-sm leading-6 text-slate-200">{content}</p>
    </div>
  );
}

function TimelineItem({ title, subtitle }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-1 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(103,199,255,0.7)]" />
      <div>
        <div className="text-sm font-semibold text-white">{title}</div>
        <div className="mt-1 text-sm leading-6 text-slate-300">{subtitle}</div>
      </div>
    </div>
  );
}

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.16,
        rootMargin: '0px 0px -48px 0px'
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-block ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function IconBase({ children, className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function SparkIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3z" />
      <path d="M19 3l.7 1.8L21.5 5.5l-1.8.7L19 8l-.7-1.8-1.8-.7 1.8-.7L19 3z" />
    </IconBase>
  );
}

function UploadIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M12 16V5" />
      <path d="M8 9l4-4 4 4" />
      <path d="M5 19h14" />
    </IconBase>
  );
}

function ChatIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M4 6.5A2.5 2.5 0 016.5 4h11A2.5 2.5 0 0120 6.5v7A2.5 2.5 0 0117.5 16H9l-4 4v-4H6.5A2.5 2.5 0 014 13.5v-7z" />
      <path d="M8 9h8" />
      <path d="M8 12h5" />
    </IconBase>
  );
}

function BrainIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M9.5 4.5a3 3 0 014.5 0 3 3 0 014.5 2.5 2.8 2.8 0 01-.7 1.9 3.2 3.2 0 01.7 2 3 3 0 01-2.5 3 3 3 0 01-2 4.6 3 3 0 01-4 0A3 3 0 016 14a3 3 0 01-2.5-3 3.2 3.2 0 01.7-2A2.8 2.8 0 013.5 7a3 3 0 013-3 3 3 0 013 0z" />
      <path d="M12 8v8" />
      <path d="M9 10.5h3" />
      <path d="M12 13.5h3" />
    </IconBase>
  );
}

function WorkflowIcon({ className }) {
  return (
    <IconBase className={className}>
      <rect x="3.5" y="4" width="6" height="6" rx="1.5" />
      <rect x="14.5" y="14" width="6" height="6" rx="1.5" />
      <rect x="14.5" y="4" width="6" height="6" rx="1.5" />
      <path d="M9.5 7h5" />
      <path d="M17.5 10v4" />
      <path d="M9.5 7v9h5" />
    </IconBase>
  );
}

function DocumentIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M8 3.5h6l4 4v13H8a2 2 0 01-2-2v-13a2 2 0 012-2z" />
      <path d="M14 3.5v4h4" />
      <path d="M9.5 12h5" />
      <path d="M9.5 15.5h5" />
    </IconBase>
  );
}

function SearchIcon({ className }) {
  return (
    <IconBase className={className}>
      <circle cx="10.5" cy="10.5" r="5.5" />
      <path d="M15 15l4.5 4.5" />
    </IconBase>
  );
}

function SummaryIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M5 6.5h14" />
      <path d="M5 11.5h14" />
      <path d="M5 16.5h9" />
      <path d="M18 16.5h1" />
    </IconBase>
  );
}

function LayersIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M12 4l8 4-8 4-8-4 8-4z" />
      <path d="M4 12l8 4 8-4" />
      <path d="M4 16l8 4 8-4" />
    </IconBase>
  );
}

function TargetIcon({ className }) {
  return (
    <IconBase className={className}>
      <circle cx="12" cy="12" r="7.5" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M19.5 4.5L15 9" />
    </IconBase>
  );
}

function BoltIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M13 2.5L6 13h5l-1 8.5 8-11h-5l0-8z" />
    </IconBase>
  );
}

function LayoutIcon({ className }) {
  return (
    <IconBase className={className}>
      <rect x="3.5" y="4" width="17" height="16" rx="2.5" />
      <path d="M3.5 9h17" />
      <path d="M9 9v11" />
    </IconBase>
  );
}

function ShieldIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M12 3.5l7 3v5.7c0 4.2-2.8 7.9-7 9.8-4.2-1.9-7-5.6-7-9.8V6.5l7-3z" />
      <path d="M9.5 12l1.7 1.7 3.8-4" />
    </IconBase>
  );
}

function LockIcon({ className }) {
  return (
    <IconBase className={className}>
      <rect x="5" y="10" width="14" height="10" rx="2.2" />
      <path d="M8 10V7.8A4 4 0 0112 4a4 4 0 014 3.8V10" />
    </IconBase>
  );
}

function TeamIcon({ className }) {
  return (
    <IconBase className={className}>
      <circle cx="9" cy="9" r="3" />
      <circle cx="16.5" cy="10.5" r="2.5" />
      <path d="M4.5 19a4.5 4.5 0 019 0" />
      <path d="M13.5 19a3.5 3.5 0 017 0" />
    </IconBase>
  );
}

function CheckIcon({ className }) {
  return (
    <IconBase className={className ?? 'h-4 w-4'}>
      <path d="M5.5 12.5l4 4 9-9" />
    </IconBase>
  );
}

function ChevronDownIcon({ className }) {
  return (
    <IconBase className={className ?? 'h-4 w-4'}>
      <path d="M6 9l6 6 6-6" />
    </IconBase>
  );
}

function ArrowUpRightIcon({ className }) {
  return (
    <IconBase className={className ?? 'h-4 w-4'}>
      <path d="M7 17L17 7" />
      <path d="M9 7h8v8" />
    </IconBase>
  );
}

function MenuIcon({ className }) {
  return (
    <IconBase className={className ?? 'h-5 w-5'}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </IconBase>
  );
}

function CloseIcon({ className }) {
  return (
    <IconBase className={className ?? 'h-5 w-5'}>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </IconBase>
  );
}

export default App;
