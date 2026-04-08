import { useEffect, useRef, useState } from 'react';

const demoEmailHref = 'mailto:contato.dochat@epilogos.eu';

const navigation = [
  { label: 'Dochat', href: '#produto' },
  { label: 'Filosofia', href: '#filosofia' },
  { label: 'Acervo', href: '#/acervo' },
  { label: 'Fluxos', href: '#/fluxos' },
  { label: 'Segurança', href: '#/seguranca' },
  { label: 'Institucional', href: '#/institucional' },
  { label: 'FAQ', href: '#/faq' }
];

const heroBullets = [
  'Operação self-hosted com processamento local no ambiente da própria organização.',
  'Arquitetura desenhada para funcionar offline, inclusive em contextos mais restritos.',
  'Origem, histórico e rastreabilidade continuam visíveis durante toda a consulta.'
];

const institutionPlaceholders = Array.from({ length: 5 }, (_, index) => index);

const proofMetrics = [
  { value: 'Offline', label: 'Arquitetura self-hosted desenhada para operar inteiramente offline.' },
  { value: '9 bancos vetoriais', label: 'Suporte a RAG local com 9 opções de banco vetorial.' },
  { value: 'PWA em localhost', label: 'Acesso offline em localhost para uso local e contínuo.' }
];

const philosophyParagraphs = [
  'O Dochat, produto da Epílogos, parte de uma ideia simples: informação só ganha valor quando pode ser compreendida, relacionada e usada com clareza. Guardar conteúdo é importante, mas não basta. É preciso conseguir voltar a ele, interpretar o que está ali e transformá-lo em conhecimento útil.',
  'O nome Dochat concentra essa proposta. Há uma aproximação ao termo grego doxa, no sentido de entendimento ou juízo que nasce da leitura e da interpretação, e há também a junção direta entre documento e chat. A plataforma existe precisamente para isso: fazer do conteúdo um espaço de diálogo e construção de sentido. A pronúncia correta é dôchá.',
  'A Epílogos inspira-se em ἐπίλογος, palavra grega ligada ao que vem depois do texto principal: o momento em que se retoma o que foi dito, se esclarecem relações e se projeta um significado mais amplo. Essa imagem ajuda a definir a empresa e a tecnologia que ela quer desenvolver.',
  'Por isso, a Epílogos trabalha com sistemas de inteligência artificial voltados para documentos, reuniões, repositórios de informação e outros conteúdos estruturados ou não estruturados. O objetivo não é apenas processar dados, mas produzir inteligibilidade: dar forma ao que está disperso, contexto ao que está fragmentado e utilidade ao que, de outro modo, ficaria apenas arquivado.',
  'Nesse desenho, segurança, rastreabilidade e processamento offline não são acessórios. São parte da própria arquitetura de confiança do Dochat. Em muitos contextos institucionais, compreender a informação depende também de saber onde ela está, como é processada e sob que critérios permanece protegida.',
  'No Dochat, um documento pode tornar-se conversa, uma reunião pode converter-se em memória estruturada e um conjunto de conteúdos pode evoluir para uma base viva de conhecimento. Mais do que responder a perguntas, o sistema procura criar condições para que o conhecimento permaneça acessível, consistente e disponível para decisão.'
];

const supportPageMeta = {
  acervo: {
    title: 'Acervo e organização',
    description: 'Detalhes sobre ingestão, estrutura, metadados, consulta contextual e organização documental.'
  },
  fluxos: {
    title: 'Fluxos e aplicações',
    description: 'Casos de uso, continuidade institucional e formas de incorporar o Dochat na rotina.'
  },
  seguranca: {
    title: 'Segurança e confiança',
    description: 'Como o Dochat aborda acesso, rastreabilidade, governança e processamento local.'
  },
  institucional: {
    title: 'Modelo institucional',
    description: 'Visão comercial e de implantação para organizações que precisam de operação local e ambiente controlado.'
  },
  faq: {
    title: 'Perguntas frequentes',
    description: 'Respostas diretas sobre implantação, operação offline, uso institucional e contexto documental.'
  }
};

const steps = [
  {
    icon: ArchiveIcon,
    title: 'Reúna o acervo',
    description: 'Envie documentos, conecte repositórios e concentre o material que sustenta a rotina.'
  },
  {
    icon: TagIcon,
    title: 'Aplique estrutura',
    description: 'Organize metadados, coleções, versões e relações para manter o contexto preservado.'
  },
  {
    icon: SearchIcon,
    title: 'Consulte com linguagem natural',
    description: 'Pergunte, compare, peça resumos e localize evidências sem percorrer arquivos na mão.'
  },
  {
    icon: WorkflowIcon,
    title: 'Registre e avance',
    description: 'Transforme respostas em encaminhamentos, revisões, notas e próximos passos claros.'
  }
];

const features = [
  {
    icon: ChatIcon,
    title: 'Acervo conversável',
    description: 'Converse com documentos, dossiês e conjuntos documentais sem perder a referência do que foi usado.',
    detail: 'A consulta acontece com fonte, contexto e continuidade.',
    wide: true
  },
  {
    icon: ProvenanceIcon,
    title: 'Metadados e proveniência',
    description: 'Estruture origem, data, responsável, revisão e relações entre materiais em uma camada legível.',
    detail: 'Bom para arquivos vivos que exigem leitura responsável.',
    wide: true
  },
  {
    icon: ClockIcon,
    title: 'Linha do tempo documental',
    description: 'Reconstrua mudanças, decisões e versões relevantes em sequência lógica.',
    detail: 'Útil para histórico institucional.'
  },
  {
    icon: SummaryIcon,
    title: 'Resumos de dossiês',
    description: 'Condense conjuntos extensos em sínteses claras, sem abrir mão de referência.',
    detail: 'Resumo executivo ou técnico.'
  },
  {
    icon: LayersIcon,
    title: 'Coleções e contexto',
    description: 'Agrupe materiais por tema, área, projeto ou responsabilidade com uma estrutura mais estável.',
    detail: 'Menos dispersão entre pastas e chats.'
  },
  {
    icon: TargetIcon,
    title: 'Recuperação precisa',
    description: 'Localize cláusulas, fatos, decisões e eventos com menos ruído e mais utilidade.',
    detail: 'Perguntas objetivas com resposta rastreável.'
  },
  {
    icon: WorkflowIcon,
    title: 'Fluxos de revisão',
    description: 'Passe do documento à ação com notas, pendências, encaminhamentos e rotinas de acompanhamento.',
    detail: 'Da leitura à execução.'
  },
  {
    icon: LockIcon,
    title: 'Processamento local e offline',
    description: 'O Dochat foi pensado para rodar localmente, inclusive em cenários offline e com infraestrutura própria.',
    detail: 'Compatível com runners locais e RAG no próprio ambiente.'
  }
];

const useCases = [
  {
    icon: ArchiveIcon,
    title: 'Gestão de arquivo institucional',
    description: 'Mantenha acervos internos mais consultáveis, organizados e úteis para áreas que dependem de continuidade.'
  },
  {
    icon: ShieldIcon,
    title: 'Jurídico e compliance',
    description: 'Encontre versões, fatos, cláusulas e referências com menos leitura linear e mais consistência.'
  },
  {
    icon: SearchIcon,
    title: 'Pesquisa em conteúdo interno',
    description: 'Resgate decisões, políticas, procedimentos e materiais históricos sem depender de memória informal.'
  },
  {
    icon: TeamIcon,
    title: 'Onboarding e transferência de contexto',
    description: 'Ajude novas pessoas a entender processos, histórico e critérios de trabalho com mais rapidez.'
  },
  {
    icon: DocumentIcon,
    title: 'Dossiês operacionais',
    description: 'Reúna material de suporte, notas, evidências e respostas em um fluxo que não se fragmenta.'
  },
  {
    icon: LockIcon,
    title: 'Ambientes restritos e intranet',
    description: 'Leve consulta inteligente para cenários em que operação local e offline são requisito, não detalhe.'
  }
];

const differentials = [
  {
    title: 'Processamento no próprio ambiente',
    description: 'O valor aqui não depende de uma experiência em nuvem pública. A proposta é operar localmente, com controle e previsibilidade.'
  },
  {
    title: 'Memória institucional que pode ser usada',
    description: 'A proposta é fazer o acervo sustentar trabalho real, não apenas armazenamento passivo.'
  },
  {
    title: 'Clareza visual em vez de excesso tecnológico',
    description: 'A experiência foi desenhada para transmitir método, serenidade e confiança ao lidar com informação crítica.'
  }
];

const securityItems = [
  {
    icon: LockIcon,
    title: 'Acesso com critério',
    description: 'Estruture permissões de forma coerente com áreas, coleções e níveis de responsabilidade.'
  },
  {
    icon: ProvenanceIcon,
    title: 'Rastreabilidade',
    description: 'Preserve vínculo entre resposta, documento, versão e contexto para leitura mais segura.'
  },
  {
    icon: ShieldIcon,
    title: 'Ambiente profissional',
    description: 'Arquitetura e linguagem institucional para cenários onde organização e confiança importam.'
  }
];

const institutionalOffer = {
  name: 'Institucional',
  price: 'Sob consulta',
  description: 'Modelo único para implantação local, operação offline e governança ajustada ao contexto da organização.',
  features: [
    'Implantação self-hosted',
    'Processamento local e operação offline',
    'Suporte a runners locais como Ollama',
    'RAG local para documentos e acervos',
    'Permissões e governança institucional',
    'Acompanhamento de implantação'
  ],
  cta: 'Solicitar demo'
};

const faqs = [
  {
    question: 'O Dochat serve apenas para conversar com arquivos?',
    answer:
      'Não. A conversa é uma parte da experiência. O foco é organizar acervo, preservar contexto, recuperar informação e sustentar fluxo de trabalho com mais clareza.'
  },
  {
    question: 'Posso usar com documentos e bases internas?',
    answer:
      'Sim. A proposta do produto é justamente reunir materiais reais do seu ambiente de trabalho e torná-los mais utilizáveis.'
  },
  {
    question: 'Funciona offline?',
    answer:
      'Sim. A base do produto foi pensada para operar offline, o que faz sentido em ambientes controlados, redes internas e cenários com restrição de conectividade.'
  },
  {
    question: 'O processamento é local?',
    answer:
      'Esta proposta enfatiza implantação self-hosted e processamento local, com suporte a runners locais e RAG no próprio ambiente da organização.'
  },
  {
    question: 'O Dochat ajuda a manter histórico e origem?',
    answer:
      'Sim. A direção desta versão enfatiza metadados, proveniência, contexto e rastreabilidade ao longo da consulta.'
  },
  {
    question: 'Isso funciona para equipes?',
    answer:
      'Funciona muito bem para times que precisam compartilhar memória institucional, reduzir dependência de conhecimento informal e revisar documentos com consistência.'
  },
  {
    question: 'É seguro para uso profissional?',
    answer:
      'A comunicação do produto é institucional e orientada a confiança, com foco em acesso, governança e ambiente apropriado para operações sérias.'
  },
  {
    question: 'Existe teste ou demonstração?',
    answer:
      'Sim. A página prevê uma entrada simples para teste e uma rota clara para solicitar demonstração orientada.'
  },
  {
    question: 'O Dochat substitui um sistema de gestão documental?',
    answer:
      'Ele pode complementar ou se integrar a esse tipo de estrutura. O valor central está em tornar o acervo consultável, contextual e operacionalmente útil.'
  }
];

function getViewFromHash() {
  if (typeof window === 'undefined') {
    return { page: 'home', anchor: 'produto' };
  }

  const hash = window.location.hash;

  if (hash.startsWith('#/')) {
    const slug = hash.slice(2).split('/')[0];
    if (supportPageMeta[slug]) {
      return { page: slug, anchor: null };
    }
  }

  const anchor = hash.replace(/^#/, '') || 'produto';
  return { page: 'home', anchor };
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [view, setView] = useState(getViewFromHash);

  const isHome = view.page === 'home';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setView(getViewFromHash());
      setMenuOpen(false);
    };

    if (!window.location.hash) {
      window.history.replaceState(null, '', '#produto');
    }

    onHashChange();
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (view.page !== 'home') {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const targetId = view.anchor || 'produto';
    requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    });
  }, [view]);

  return (
    <div className="shell">
      <div className="paper-orb pulse-soft left-[-8rem] top-[7rem] h-[20rem] w-[20rem] bg-[#bfd0b7]/45" />
      <div className="paper-orb drift-soft right-[-6rem] top-[16rem] h-[22rem] w-[22rem] bg-[#e4d5bc]/45" />

      <Header
        menuOpen={menuOpen}
        scrolled={scrolled}
        onToggleMenu={() => setMenuOpen((value) => !value)}
        onCloseMenu={() => setMenuOpen(false)}
      />

      <main className="relative z-10">
        {isHome ? (
          <>
            <DochatSection />
            <PhilosophySection />
          </>
        ) : (
          <SupportPage page={view.page} />
        )}
      </main>

      <Footer />
    </div>
  );
}

function Header({ menuOpen, scrolled, onToggleMenu, onCloseMenu }) {
  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div
        className={`mx-auto max-w-7xl rounded-[28px] transition-all duration-300 ${
          scrolled
            ? 'border border-[#d8cfbf] bg-[rgba(248,243,234,0.82)] shadow-[0_24px_70px_-52px_rgba(88,85,63,0.35)] backdrop-blur-xl'
            : 'border border-transparent bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-5">
          <a href="#produto" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-[18px] border border-[#d8cfbf] bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(243,236,225,0.9))] text-[#5c7057]">
              <ArchiveIcon />
            </span>
            <div>
              <div className="font-display text-[1.35rem] leading-none text-stone-900">Dochat</div>
              <div className="mt-1 text-xs text-stone-500">Acervo, contexto e memória institucional</div>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-stone-600 lg:flex">
            {navigation.map((item) => (
              <a key={item.label} href={item.href} className="transition hover:text-stone-900">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="#/faq"
              className="rounded-full border border-[#d6cec0] bg-white/60 px-4 py-2 text-sm text-stone-700 transition hover:border-[#c8bea9] hover:bg-white"
            >
              Entender melhor
            </a>
            <a
              href={demoEmailHref}
              className="button-primary rounded-full bg-[linear-gradient(180deg,#8ea183,#6e8268)] px-5 py-2.5 text-sm font-semibold text-[#f8f4ec] transition hover:-translate-y-0.5"
            >
              Solicitar demo
            </a>
          </div>

          <button
            type="button"
            aria-label="Abrir navegação"
            aria-expanded={menuOpen}
            onClick={onToggleMenu}
            className="flex h-11 w-11 items-center justify-center rounded-[18px] border border-[#d6cec0] bg-white/70 text-stone-800 lg:hidden"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        <div
          className={`grid overflow-hidden transition-all duration-300 lg:hidden ${
            menuOpen ? 'grid-rows-[1fr] border-t border-[#ddd4c5]' : 'grid-rows-[0fr]'
          }`}
        >
          <div className="min-h-0">
            <nav className="flex flex-col gap-1 px-4 py-4 text-sm text-stone-600">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={onCloseMenu}
                  className="rounded-2xl px-3 py-3 transition hover:bg-white hover:text-stone-900"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={demoEmailHref}
                onClick={onCloseMenu}
                className="button-primary mt-2 rounded-2xl bg-[linear-gradient(180deg,#8ea183,#6e8268)] px-4 py-3 text-center text-sm font-semibold text-[#f8f4ec]"
              >
                Solicitar demo
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

function DochatSection() {
  return (
    <section id="produto" className="px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(560px,0.95fr)] lg:items-center">
          <Reveal className="relative">
            <SectionEyebrow>Dochat para acervos e documentos vivos</SectionEyebrow>

            <div className="mt-6 max-w-2xl">
              <h1 className="font-display text-[3rem] leading-[0.98] text-stone-900 sm:text-[4rem] lg:text-[4.9rem]">
                Seu acervo, com contexto.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-stone-600 sm:text-xl">
                Organize documentos, preserve memória institucional e processe tudo localmente, inclusive offline, com uma experiência mais serena, clara e útil para o trabalho real.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={demoEmailHref}
                className="button-primary inline-flex items-center justify-center rounded-full bg-[linear-gradient(180deg,#8ea183,#6e8268)] px-6 py-3.5 text-base font-semibold text-[#f8f4ec] transition hover:-translate-y-0.5"
              >
                Solicitar demonstração
              </a>
              <a
                href="#/institucional"
                className="inline-flex items-center justify-center rounded-full border border-[#d5ccbd] bg-white/70 px-6 py-3.5 text-base font-semibold text-stone-800 transition hover:border-[#c6baa6] hover:bg-white"
              >
                Modelo institucional
              </a>
            </div>

            <div className="mt-8 grid gap-3 sm:max-w-2xl">
              {heroBullets.map((bullet) => (
                <div
                  key={bullet}
                  className="flex items-start gap-3 rounded-[22px] border border-[#ddd4c6] bg-[rgba(255,251,245,0.82)] px-4 py-3 text-sm text-stone-700"
                >
                  <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#dde7d6] text-[#5d735c]">
                    <CheckIcon />
                  </span>
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3 text-sm text-stone-500">
              <span className="rounded-full border border-[#d5ccbd] bg-white/70 px-4 py-2">Processamento local</span>
              <span className="rounded-full border border-[#d5ccbd] bg-white/70 px-4 py-2">Operação offline</span>
              <span className="rounded-full border border-[#d5ccbd] bg-white/70 px-4 py-2">Self-hosted</span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <ArchiveMockup />
          </Reveal>
        </div>

        <div className="section-divider mt-16 pt-16 lg:mt-20 lg:pt-20">
          <Reveal className="grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-end">
            <div className="max-w-3xl">
              <SectionEyebrow>Credibilidade</SectionEyebrow>
              <h2 className="mt-4 font-display text-3xl text-stone-900 sm:text-4xl">
                Desenhado para equipes que tratam documento como patrimônio.
              </h2>
              <p className="mt-4 text-base leading-7 text-stone-600 sm:text-lg">
                O Dochat aproxima organização arquivística, consulta inteligente e fluidez operacional com implantação local, operação offline e uma camada de processamento que fica sob controle da instituição.
              </p>
            </div>

            <div className="rounded-[28px] border border-[#ddd4c6] bg-[rgba(255,251,245,0.82)] p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-stone-500">Espaço para instituições e equipes</p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
                {institutionPlaceholders.map((placeholder) => (
                  <div
                    key={placeholder}
                    className="flex h-14 items-center justify-center rounded-[20px] border border-[#e1d9cd] bg-white/80 px-3"
                  >
                    <span className="block h-2 w-16 rounded-full bg-[#e6ddd1]" />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {proofMetrics.map((item, index) => (
              <Reveal key={item.label} delay={index * 70}>
                <div className="panel rounded-[28px] p-6">
                  <div className="font-display text-3xl text-stone-900">{item.value}</div>
                  <p className="mt-3 text-sm leading-6 text-stone-600">{item.label}</p>
                  <div className="mt-6 h-px bg-[linear-gradient(90deg,rgba(126,150,113,0),rgba(126,150,113,0.4),rgba(126,150,113,0))]" />
                  <p className="mt-4 text-xs uppercase tracking-[0.2em] text-stone-500">Capacidades reais do produto</p>
                </div>
              </Reveal>
            ))}
          </div>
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
          <h2 className="mt-4 font-display text-3xl text-stone-900 sm:text-4xl">
            Um fluxo mais calmo entre acervo, contexto e ação.
          </h2>
          <p className="mt-4 text-base leading-7 text-stone-600 sm:text-lg">
            A proposta é reduzir o esforço de localizar, interpretar e encaminhar informação importante sem perder método nem referência.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 60}>
              <div className="panel rounded-[28px] p-6">
                <div className="flex items-center justify-between">
                  <IconBadge icon={step.icon} />
                  <span className="text-xs uppercase tracking-[0.24em] text-stone-500">0{index + 1}</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-stone-900">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-stone-600">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PhilosophySection() {
  return (
    <section id="filosofia" className="section-divider px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.68fr_1.32fr]">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionEyebrow>Nossa filosofia</SectionEyebrow>
          <h2 className="mt-4 max-w-xl font-display text-3xl text-stone-900 sm:text-4xl">
            Informação ganha valor quando pode ser interpretada, relacionada e mobilizada.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-stone-600 sm:text-lg">
            A Epílogos e o Dochat partem de uma mesma convicção: documentos não devem permanecer como arquivo inerte, mas tornar-se base viva de sentido, continuidade e decisão.
          </p>
          <div className="mt-8 rounded-[26px] border border-[#ddd4c6] bg-white/72 p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-stone-500">Leitura do nome</p>
            <p className="mt-3 font-display text-2xl text-stone-900">Dochat pronuncia-se dôchá</p>
            <p className="mt-3 text-sm leading-6 text-stone-600">
              Entre doxa, documento e chat, a plataforma afirma sua vocação: converter conteúdo em diálogo, consulta e construção de sentido.
            </p>
          </div>
          <div className="mt-4 grid gap-4">
            <PhilosophyHighlight
              icon={ShieldIcon}
              title="Segurança como premissa"
              description="Controle de acesso, rastreabilidade e governança entram no desenho do produto desde o início, não como camada acrescentada depois."
            />
            <PhilosophyHighlight
              icon={LockIcon}
              title="Offline por arquitetura"
              description="O Dochat pode operar localmente, em redes internas e ambientes mais restritos, preservando autonomia técnica e previsibilidade."
            />
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="panel-strong outline-glow rounded-[34px] p-6 sm:p-8 lg:p-10">
            <div className="space-y-7">
              {philosophyParagraphs.map((paragraph, index) => (
                <p
                  key={`${paragraph.slice(0, 24)}-${index}`}
                  className={`max-w-4xl text-sm leading-7 text-stone-700 sm:text-base sm:leading-8 ${
                    index === 0 ? 'font-medium text-stone-800' : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SupportPage({ page }) {
  const meta = supportPageMeta[page] ?? supportPageMeta.acervo;

  return (
    <>
      <InternalPageIntro title={meta.title} description={meta.description} />
      {page === 'acervo' && (
        <>
          <HowItWorks />
          <FeaturesSection />
        </>
      )}
      {page === 'fluxos' && (
        <>
          <UseCasesSection />
          <DifferentialsSection />
        </>
      )}
      {page === 'seguranca' && <SecuritySection />}
      {page === 'institucional' && (
        <>
          <PricingSection />
          <FinalCta />
        </>
      )}
      {page === 'faq' && <FaqSection />}
    </>
  );
}

function InternalPageIntro({ title, description }) {
  return (
    <section className="px-4 pb-6 pt-10 sm:px-6 lg:px-8 lg:pb-8 lg:pt-12">
      <div className="mx-auto max-w-7xl">
        <Reveal className="panel rounded-[32px] px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <SectionEyebrow>Página interna</SectionEyebrow>
              <h1 className="mt-4 font-display text-4xl text-stone-900 sm:text-5xl">{title}</h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg">{description}</p>
            </div>
            <a
              href="#produto"
              className="inline-flex items-center justify-center rounded-full border border-[#d5ccbd] bg-white/80 px-5 py-3 text-sm font-semibold text-stone-800 transition hover:border-[#c7bca8] hover:bg-white"
            >
              Voltar à entrada
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PhilosophyHighlight({ icon, title, description }) {
  return (
    <div className="rounded-[26px] border border-[#ddd4c6] bg-white/72 p-5">
      <div className="flex items-start gap-4">
        <IconBadge icon={icon} />
        <div>
          <h3 className="text-lg font-semibold text-stone-900">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-stone-600">{description}</p>
        </div>
      </div>
    </div>
  );
}

function FeaturesSection() {
  return (
    <section id="recursos" className="section-divider px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <SectionEyebrow>Acervo e organização</SectionEyebrow>
          <h2 className="mt-4 font-display text-3xl text-stone-900 sm:text-4xl">
            Recursos para quem precisa guardar bem e consultar melhor.
          </h2>
          <p className="mt-4 text-base leading-7 text-stone-600 sm:text-lg">
            A interface foi redesenhada para parecer menos tecnológica e mais editorial, sem esconder que o produto opera localmente e foi pensado para cenários offline.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 50} className={feature.wide ? 'md:col-span-2' : ''}>
              <div
                className={`h-full rounded-[30px] p-[1px] ${
                  feature.wide
                    ? 'bg-[linear-gradient(135deg,rgba(130,151,120,0.26),rgba(225,213,191,0.7),rgba(255,255,255,0.8))]'
                    : 'bg-[linear-gradient(135deg,rgba(130,151,120,0.18),rgba(255,255,255,0.8),rgba(225,213,191,0.45))]'
                }`}
              >
                <div className="panel h-full rounded-[29px] p-6">
                  <div className="flex items-center justify-between gap-4">
                    <IconBadge icon={feature.icon} large={feature.wide} />
                    <span className="rounded-full border border-[#d5ccbd] bg-white/70 px-3 py-1 text-xs uppercase tracking-[0.22em] text-stone-500">
                      {feature.wide ? 'Destaque' : 'Recurso'}
                    </span>
                  </div>

                  <h3 className={`mt-6 text-stone-900 ${feature.wide ? 'text-2xl font-semibold' : 'text-xl font-semibold'}`}>
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-stone-600 sm:text-[15px]">{feature.description}</p>
                  <div className="mt-6 rounded-[22px] border border-[#dfd6c9] bg-white/75 px-4 py-3 text-sm text-stone-600">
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
          <SectionEyebrow>Fluxos de uso</SectionEyebrow>
          <h2 className="mt-4 font-display text-3xl text-stone-900 sm:text-4xl">
            Aplicações práticas para arquivos, áreas técnicas e equipes.
          </h2>
          <p className="mt-4 text-base leading-7 text-stone-600 sm:text-lg">
            O Dochat foi reposicionado aqui para comunicar utilidade arquivística, organização documental e continuidade institucional.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {useCases.map((item, index) => (
            <Reveal key={item.title} delay={index * 60}>
              <div className="panel-soft h-full rounded-[28px] p-6 transition duration-300 hover:-translate-y-1">
                <IconBadge icon={item.icon} />
                <h3 className="mt-5 text-xl font-semibold text-stone-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-stone-600">{item.description}</p>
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
        <div className="grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
          <Reveal className="panel-strong outline-glow overflow-hidden rounded-[34px] px-6 py-8 sm:px-8 sm:py-10">
            <SectionEyebrow>Diferenciais</SectionEyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-3xl text-stone-900 sm:text-4xl">
              Menos efeito de produto. Mais linguagem de arquivo, contexto e método.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg">
              Esta nova versão privilegia clareza editorial, ritmo mais silencioso e uma relação mais direta com a ideia de acervo local, infraestrutura própria e operação sob controle da instituição.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <MiniMetric title="Offline" description="Pensado para operar sem depender de conectividade externa." />
              <MiniMetric title="Local-first" description="Processamento e runners podem ficar no próprio ambiente." />
              <MiniMetric title="Infra própria" description="Mais previsibilidade, privacidade e autonomia operacional." />
            </div>

            <div className="mt-8 space-y-3">
              {differentials.map((item) => (
                <div key={item.title} className="rounded-[24px] border border-[#ddd4c6] bg-white/70 px-5 py-4">
                  <div className="flex items-start gap-4">
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#dde7d6] text-[#5d735c]">
                      <CheckIcon />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-stone-900">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-stone-600">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="grid gap-4">
            <Reveal delay={80}>
              <div className="panel rounded-[30px] p-6">
                <SectionEyebrow>Memória institucional</SectionEyebrow>
                <h3 className="mt-4 text-2xl font-semibold text-stone-900">O acervo deixa de ser depósito e volta a ser referência.</h3>
                <div className="mt-6 space-y-4">
                  <FlowRow label="Coleção" description="Conjuntos documentais organizados por propósito e responsabilidade." />
                  <FlowRow label="Leitura" description="Perguntas, resumos e comparações com referência e método." />
                  <FlowRow label="Continuidade" description="Histórico acessível para equipes que precisam retomar contexto." />
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <CalmCard
                  icon={ClockIcon}
                  title="Tempo preservado"
                  description="Menos retrabalho para redescobrir decisões, versões e fatos que já existem."
                />
                <CalmCard
                  icon={LayersIcon}
                  title="Estrutura legível"
                  description="Uma experiência mais próxima de um catálogo vivo do que de um painel excessivamente técnico."
                />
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
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal className="max-w-2xl">
            <SectionEyebrow>Segurança e confiança</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl text-stone-900 sm:text-4xl">
              Estrutura confiável para documentos sensíveis e uso profissional.
            </h2>
            <p className="mt-4 text-base leading-7 text-stone-600 sm:text-lg">
              A camada visual ficou mais suave, mas a mensagem continua séria: acesso com critério, contexto preservado e processamento local para organizações que preferem manter tudo no próprio ambiente.
            </p>

            <div className="mt-8 grid gap-4">
              {securityItems.map((item, index) => (
                <Reveal key={item.title} delay={index * 70}>
                  <div className="panel-soft rounded-[26px] p-5">
                    <div className="flex items-start gap-4">
                      <IconBadge icon={item.icon} />
                      <div>
                        <h3 className="text-lg font-semibold text-stone-900">{item.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-stone-600">{item.description}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="panel-strong overflow-hidden rounded-[34px] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-stone-500">Governança</p>
                  <h3 className="mt-3 text-2xl font-semibold text-stone-900">Controle visível sem poluir a experiência.</h3>
                </div>
                <span className="hidden rounded-full border border-[#cdd8c8] bg-[#edf4ea] px-4 py-2 text-sm text-[#5d735c] sm:inline-flex">
                  Uso institucional
                </span>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[26px] border border-[#ddd4c6] bg-white/75 p-5">
                  <div className="text-sm text-stone-500">Camadas de organização</div>
                  <div className="mt-4 space-y-3">
                    <MetaRow label="Acesso" value="Papéis, coleções e contextos bem delimitados" />
                    <MetaRow label="Documento" value="Fonte, versão, revisão e relação entre materiais" />
                    <MetaRow label="Operação" value="Consulta, nota, revisão e encaminhamento" />
                  </div>
                </div>

                <div className="rounded-[26px] border border-[#ddd4c6] bg-white/75 p-5">
                  <div className="text-sm text-stone-500">Princípios</div>
                  <div className="mt-4 space-y-3">
                    <Pill text="Privacidade e responsabilidade" />
                    <Pill text="Rastreabilidade de resposta" />
                    <Pill text="Memória institucional organizada" />
                    <Pill text="Clareza para uso profissional" />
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
    <section id="institucional" className="section-divider px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <SectionEyebrow>Modelo institucional</SectionEyebrow>
          <h2 className="mt-4 font-display text-3xl text-stone-900 sm:text-4xl">
            Um único modelo para implantação institucional.
          </h2>
          <p className="mt-4 text-base leading-7 text-stone-600 sm:text-lg">
            Em vez de múltiplos planos, a proposta comercial fica concentrada em uma oferta institucional, alinhada a operação local, offline e governança documental.
          </p>
        </Reveal>

        <Reveal delay={70} className="mt-10">
          <div className="rounded-[32px] bg-[linear-gradient(135deg,rgba(130,151,120,0.3),rgba(225,213,191,0.85),rgba(255,255,255,0.9))] p-[1px]">
            <div className="panel-strong outline-glow rounded-[31px] p-6 sm:p-8">
              <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
                <div>
                  <span className="rounded-full border border-[#cdd8c8] bg-[#edf4ea] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[#5d735c]">
                    {institutionalOffer.name}
                  </span>
                  <div className="mt-6 font-display text-5xl text-stone-900">{institutionalOffer.price}</div>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">{institutionalOffer.description}</p>
                  <a
                    href={demoEmailHref}
                    className="button-primary mt-8 inline-flex items-center justify-center rounded-full bg-[linear-gradient(180deg,#8ea183,#6e8268)] px-6 py-3.5 text-sm font-semibold text-[#f8f4ec] transition hover:-translate-y-0.5"
                  >
                    {institutionalOffer.cta}
                  </a>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {institutionalOffer.features.map((feature) => (
                    <div key={feature} className="rounded-[22px] border border-[#ddd4c6] bg-white/75 px-4 py-4 text-sm text-stone-700">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#dde7d6] text-[#5d735c]">
                          <CheckIcon />
                        </span>
                        <span>{feature}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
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
          <h2 className="mt-4 font-display text-3xl text-stone-900 sm:text-4xl">
            Perguntas frequentes.
          </h2>
          <p className="mt-4 text-base leading-7 text-stone-600 sm:text-lg">
            Respostas diretas para explicar como o Dochat pode apoiar organização documental e memória institucional.
          </p>
        </Reveal>

        <div className="space-y-4">
          {faqs.map((item, index) => (
            <Reveal key={item.question} delay={index * 50}>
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
          <div className="panel-strong outline-glow overflow-hidden rounded-[36px] px-6 py-10 sm:px-8 lg:px-12 lg:py-14">
            <div className="paper-orb left-[8%] top-[28%] h-40 w-40 bg-[#dfe8d7]/70" />
            <div className="paper-orb right-[8%] top-[16%] h-44 w-44 bg-[#e7dcc7]/70" />

            <div className="relative z-10 grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
              <div>
                <SectionEyebrow>Fechamento</SectionEyebrow>
                <h2 className="mt-4 max-w-2xl font-display text-3xl text-stone-900 sm:text-4xl lg:text-5xl">
                  Menos procura dispersa. Mais contexto preservado.
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg">
                  Leve organização, proveniência e consulta contextual para o centro do seu fluxo de trabalho com implantação local, operação offline e uma interface mais humana, editorial e confiável.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <a
                  href={demoEmailHref}
                  className="button-primary inline-flex items-center justify-center rounded-full bg-[linear-gradient(180deg,#8ea183,#6e8268)] px-6 py-4 text-base font-semibold text-[#f8f4ec] transition hover:-translate-y-0.5"
                >
                  Solicitar demo
                </a>
                <a
                  href="#/institucional"
                  className="inline-flex items-center justify-center rounded-full border border-[#d5ccbd] bg-white/80 px-6 py-4 text-base font-semibold text-stone-800 transition hover:border-[#c7bca8] hover:bg-white"
                >
                  Ver modelo institucional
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
      <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-[30px] border border-[#ddd4c6] bg-[rgba(255,251,245,0.78)] px-6 py-8 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="font-display text-2xl text-stone-900">Dochat</div>
          <p className="mt-2 max-w-md text-sm leading-6 text-stone-600">
            Plataforma de IA para acervos, organização documental, memória institucional e fluxos de consulta com contexto.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-stone-600">
          <a href="#produto" className="transition hover:text-stone-900">
            Dochat
          </a>
          <a href="#filosofia" className="transition hover:text-stone-900">
            Filosofia
          </a>
          <a href="#/acervo" className="transition hover:text-stone-900">
            Acervo
          </a>
          <a href="#/fluxos" className="transition hover:text-stone-900">
            Fluxos
          </a>
          <a href="#/seguranca" className="transition hover:text-stone-900">
            Segurança
          </a>
          <a href="#/institucional" className="transition hover:text-stone-900">
            Institucional
          </a>
          <a href="#/faq" className="transition hover:text-stone-900">
            FAQ
          </a>
          <a href="/" className="transition hover:text-stone-900">
            Termos
          </a>
          <a href="/" className="transition hover:text-stone-900">
            Privacidade
          </a>
          <a href={demoEmailHref} className="transition hover:text-stone-900">
            Contato
          </a>
        </div>

        <div className="text-sm text-stone-500">© 2026 Dochat. Todos os direitos reservados.</div>
      </div>
    </footer>
  );
}

function ArchiveMockup() {
  const collections = ['Fundo institucional', 'Políticas e normas', 'Histórico de decisões', 'Dossiês operacionais'];
  const notes = [
    { label: 'Origem', value: 'Arquivo central • revisão interna' },
    { label: 'Versão ativa', value: 'Atualizada em 12 mar 2026' },
    { label: 'Responsável', value: 'Governança documental' }
  ];

  return (
    <div className="relative mx-auto max-w-[760px]">
      <div className="drift-soft absolute -left-8 top-12 hidden h-28 w-28 rounded-[32px] border border-[#d8cfbf] bg-white/45 lg:block" />
      <div className="paper-orb right-0 top-12 hidden h-32 w-32 bg-[#dce6d4]/70 lg:block" />

      <div className="rounded-[36px] border border-[#ddd4c6] bg-[linear-gradient(180deg,rgba(255,253,248,0.9),rgba(246,239,229,0.95))] p-3 shadow-[0_30px_80px_-55px_rgba(83,79,57,0.28)] sm:p-4">
        <div className="rounded-[30px] border border-[#e2d9cc] bg-[rgba(255,251,245,0.86)] p-3 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[24px] border border-[#e1d9cd] bg-white/80 px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#7e9775] shadow-[0_0_10px_rgba(126,151,117,0.45)]" />
              <div>
                <div className="text-sm font-semibold text-stone-900">Acervo ativo</div>
                <div className="text-xs text-stone-500">Memória institucional • coleções • processamento local</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-stone-500">
              <span className="rounded-full border border-[#d7cdbd] bg-white/70 px-3 py-1.5">Rastreabilidade visível</span>
              <span className="rounded-full border border-[#cfdbca] bg-[#edf4ea] px-3 py-1.5 text-[#5d735c]">Offline / local</span>
            </div>
          </div>

          <div className="mt-4 grid gap-4 xl:grid-cols-[0.72fr_1.18fr_0.9fr]">
            <div className="space-y-4">
              <div className="rounded-[24px] border border-[#e1d9cd] bg-white/78 p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-stone-500">Coleções</div>
                <div className="mt-4 space-y-2">
                  {collections.map((item, index) => (
                    <div
                      key={item}
                      className={`rounded-[18px] border px-3 py-3 text-sm ${
                        index === 0
                          ? 'border-[#cbd8c7] bg-[#edf4ea] text-[#4e6353]'
                          : 'border-[#e6ddd1] bg-[#faf6ef] text-stone-700'
                      }`}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[24px] border border-[#e1d9cd] bg-white/78 p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-stone-500">Operação local</div>
                <div className="mt-4 space-y-3">
                  <MiniDataPoint label="Modo de operação" value="Offline" />
                  <MiniDataPoint label="Inferência" value="Local / self-hosted" />
                  <MiniDataPoint label="Base de consulta" value="RAG local" />
                </div>
              </div>
            </div>

            <div className="rounded-[24px] border border-[#e1d9cd] bg-white/78 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-stone-500">Consulta contextual</div>
                  <div className="mt-2 text-base font-semibold text-stone-900">Pergunte pelo histórico e preserve a referência.</div>
                </div>
                <span className="rounded-full border border-[#d7cdbd] bg-[#faf6ef] px-3 py-1 text-xs text-stone-500">Sessão 04</span>
              </div>

              <div className="mt-5 space-y-3">
                <DialogueBubble
                  author="Você"
                  content="Quais documentos registram a atualização da política de retenção e qual foi a revisão mais recente?"
                  tone="user"
                />
                <DialogueBubble
                  author="Dochat"
                  content="Encontrei 3 registros relacionados. A revisão mais recente está no dossiê 'Políticas e normas', com atualização de março de 2026 e vínculo direto com a ata de aprovação."
                  tone="assistant"
                />
                <div className="rounded-[22px] border border-[#e1d9cd] bg-[#faf6ef] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm font-semibold text-stone-900">Encadeamento sugerido</div>
                    <span className="text-xs text-stone-500">Ação disponível</span>
                  </div>
                  <div className="mt-4 grid gap-2">
                    <Pill text="Abrir dossiê da política" />
                    <Pill text="Comparar com versão anterior" />
                    <Pill text="Registrar nota de revisão" />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-[24px] border border-[#e1d9cd] bg-white/78 p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-stone-500">Metadados</div>
                <div className="mt-4 space-y-3">
                  {notes.map((item) => (
                    <MetaRow key={item.label} label={item.label} value={item.value} />
                  ))}
                </div>
              </div>

              <div className="rounded-[24px] border border-[#e1d9cd] bg-white/78 p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-stone-500">Linha do tempo</div>
                <div className="mt-4 space-y-4">
                  <TimelineItem title="Documento localizado" subtitle="Política de retenção associada à ata de aprovação" />
                  <TimelineItem title="Versões relacionadas" subtitle="Mudanças e revisão recente já organizadas" />
                  <TimelineItem title="Próximo passo" subtitle="Encaminhar nota e abrir revisão complementar" />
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
        <span className="text-base font-semibold text-stone-900 sm:text-lg">{item.question}</span>
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d8cfbf] bg-white/80 transition ${
            open ? 'rotate-180 text-[#5d735c]' : 'text-stone-500'
          }`}
        >
          <ChevronDownIcon />
        </span>
      </button>

      <div className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="min-h-0 overflow-hidden">
          <div className="border-t border-[#e1d9cd] px-5 py-5 text-sm leading-7 text-stone-600 sm:px-6">{item.answer}</div>
        </div>
      </div>
    </div>
  );
}

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#d8cfbf] bg-white/75 px-3 py-2 text-xs uppercase tracking-[0.22em] text-stone-500">
      <span className="h-1.5 w-1.5 rounded-full bg-[#7e9775]" />
      {children}
    </div>
  );
}

function IconBadge({ icon: Icon, large = false }) {
  return (
    <span
      className={`flex items-center justify-center rounded-[20px] border border-[#ddd4c6] bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(244,238,228,0.95))] text-[#5d735c] ${
        large ? 'h-14 w-14' : 'h-12 w-12'
      }`}
    >
      <Icon className={large ? 'h-6 w-6' : 'h-5 w-5'} />
    </span>
  );
}

function MiniMetric({ title, description }) {
  return (
    <div className="rounded-[24px] border border-[#ddd4c6] bg-white/72 p-5">
      <div className="font-display text-3xl text-stone-900">{title}</div>
      <p className="mt-3 text-sm leading-6 text-stone-600">{description}</p>
    </div>
  );
}

function CalmCard({ icon, title, description }) {
  return (
    <div className="panel-soft rounded-[28px] p-6">
      <IconBadge icon={icon} />
      <h3 className="mt-5 text-xl font-semibold text-stone-900">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-stone-600">{description}</p>
    </div>
  );
}

function FlowRow({ label, description }) {
  return (
    <div className="flex items-start gap-4 rounded-[22px] border border-[#ddd4c6] bg-white/72 px-4 py-4">
      <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#dde7d6] text-[#5d735c]">
        <ArrowUpRightIcon />
      </span>
      <div>
        <div className="text-sm uppercase tracking-[0.22em] text-stone-500">{label}</div>
        <p className="mt-2 text-sm leading-6 text-stone-600">{description}</p>
      </div>
    </div>
  );
}

function MetaRow({ label, value }) {
  return (
    <div className="rounded-[18px] border border-[#e2d9cc] bg-[#faf6ef] px-4 py-3">
      <div className="text-xs uppercase tracking-[0.18em] text-stone-500">{label}</div>
      <div className="mt-2 text-sm text-stone-700">{value}</div>
    </div>
  );
}

function Pill({ text }) {
  return (
    <div className="rounded-full border border-[#d8cfbf] bg-white/80 px-4 py-3 text-sm text-stone-700">
      {text}
    </div>
  );
}

function MiniDataPoint({ label, value }) {
  return (
    <div className="rounded-[18px] border border-[#e2d9cc] bg-[#faf6ef] px-4 py-3">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="text-stone-500">{label}</span>
        <span className="font-semibold text-stone-900">{value}</span>
      </div>
    </div>
  );
}

function DialogueBubble({ author, content, tone }) {
  const shellClass = tone === 'assistant' ? 'border-[#cdd8c8] bg-[#edf4ea]' : 'border-[#e2d9cc] bg-[#faf6ef]';

  return (
    <div className={`rounded-[22px] border px-4 py-4 ${shellClass}`}>
      <div className="text-xs uppercase tracking-[0.2em] text-stone-500">{author}</div>
      <p className="mt-2 text-sm leading-6 text-stone-700">{content}</p>
    </div>
  );
}

function TimelineItem({ title, subtitle }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-1 h-3 w-3 rounded-full bg-[#7e9775] shadow-[0_0_10px_rgba(126,151,117,0.35)]" />
      <div>
        <div className="text-sm font-semibold text-stone-900">{title}</div>
        <div className="mt-1 text-sm leading-6 text-stone-600">{subtitle}</div>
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
        threshold: 0.14,
        rootMargin: '0px 0px -32px 0px'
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

function ArchiveIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M4 7.5h16" />
      <path d="M5.5 7.5l1-3h11l1 3" />
      <rect x="5.5" y="7.5" width="13" height="12" rx="2" />
      <path d="M10 12h4" />
    </IconBase>
  );
}

function TagIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M11 4H5v6l8.5 8.5a2 2 0 002.8 0l3.2-3.2a2 2 0 000-2.8L11 4z" />
      <circle cx="8" cy="8" r="1" />
    </IconBase>
  );
}

function ProvenanceIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M8 4.5h8" />
      <path d="M8 9h8" />
      <path d="M8 13.5h5" />
      <path d="M5 4.5h.01" />
      <path d="M5 9h.01" />
      <path d="M5 13.5h.01" />
      <path d="M4 19.5h16" />
    </IconBase>
  );
}

function ClockIcon({ className }) {
  return (
    <IconBase className={className}>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M12 8v4.5l3 1.5" />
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

function SearchIcon({ className }) {
  return (
    <IconBase className={className}>
      <circle cx="10.5" cy="10.5" r="5.5" />
      <path d="M15 15l4.5 4.5" />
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
