import { ChangeDetectionStrategy, Component, signal, computed, ViewChild, ElementRef, AfterViewInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

type Language = 'pt' | 'en';

const RESUME_DATA = {
  pt: {
    header: {
      name: 'Johnatan Quenes dos Santos',
      title: 'AI-Native Developer',
      role: 'Estudante em Engenharia de Software Full-Stack especializado em AI-Assisted Development e arquiteturas modernas de microsserviços.',
      location: 'Embu das Artes, SP – Brasil',
      email: 'johnatan.quenes@gmail.com',
      linkedin: 'linkedin.com/in/johnatan-quenes',
      github: 'github.com/Johnatan-boot',
    },
    summaryTitle: 'Resumo Profissional',
    summary: 'Estudante em Engenharia de Software Full-Stack especializado em <strong class="text-transparent bg-clip-text bg-gradient-to-r from-[#8257e5] to-[#996dff]">AI-Assisted Development</strong> e arquiteturas modernas de microsserviços. Possuo sólida experiência na construção de APIs RESTful de alta performance (Node.js/Fastify) e interfaces modulares e reativas (React.js/Next.js/Angular). Especialista em automação de processos empresariais utilizando <strong class="text-[#04d361]">n8n</strong>, conectando ecossistemas complexos para maximizar a eficiência operacional. Como um desenvolvedor <em class="text-[#8257e5] not-italic font-medium">AI-Native</em>, utilizo Inteligência Artificial para acelerar todo o ciclo de vida do software (SDLC), entregando código limpo, escalável e com alto ROI.',
    experienceTitle: 'Experiência Profissional',
    experiences: [
      {
        company: 'Kingstar Colchões',
        role: 'Auxiliar de Logística (Atuando em Projetos & Desenvolvimento)',
        period: '23/02/2026 – Atual',
        description: 'Atuando como Auxiliar de Logística com foco no desenvolvimento de Produto na área de Projetos, criando um software de Inteligência Operacional para o setor de logística.',
        responsibilities: [
            'Inteligência Operacional: Desenvolvimento de software estratégico para monitoramento e otimização de fluxos logísticos.',
            'Arquitetura de Microfrontends: Liderança na integração de módulos independentes (Shell e Estoque) utilizando Vite e Module Federation, reduzindo o tempo de carregamento e otimizando a escalabilidade.',
            'Engenharia de Automação (n8n): Arquitetura e desenvolvimento de fluxos de trabalho escaláveis e agentes de IA, integrando APIs JSON e sistemas legados.',
            'Desenvolvimento de APIs: Construção de ecossistemas robustos em Node.js e TypeScript, aplicando padrões Controllers/Services, autenticação JWT e Webhooks.',
            'Visualização de Dados: Desenvolvimento de interfaces de core business e painéis administrativos (MySQL/MongoDB), transformando dados brutos em métricas acionáveis.',
            'Soluções de Mensageria: Criação de bots inteligentes para WhatsApp integrados via Webhooks, automatizando fluxos de atendimento e funis de vendas.',
        ]
      }
    ],
    projectsTitle: 'Projeto de Destaque',
    projects: [
      {
         name: 'Kingstar Intelligence',
         subtitle: 'Tela de Core',
         description: 'Desenvolvimento da tela de core business analítica e multidimensional para monitoramento de fluxos logísticos críticos (Recebimento, Processamento, Expedição e Inventário) e distribuição regional.',
         impact: 'Criação de uma interface UI/UX de alta fidelidade com gráficos interativos e indicadores de eficiência, consolidando os dados vitais da operação em uma única tela para facilitar a tomada de decisão estratégica.',
         tags: ['React.js', 'Tailwind CSS', 'Recharts', 'Lucide Icons']
      }
    ],
    aiWorkflowTitle: 'AI-Native Workflow',
    aiWorkflows: [
        { title: 'Produtividade Exponencial', description: 'Domínio de Cursor AI e ferramentas avançadas para refatoração, testes e debugging assistido.' },
        { title: 'Qualidade & Segurança', description: 'Uso de IA (Pair Programming) para validação lógica, análise de vulnerabilidades e documentação.' },
        { title: 'Engenharia de Prompts', description: 'Tradução de requisitos complexos em prompts para arquiteturas escaláveis e Clean Code.' }
    ],
    techStackTitle: 'Stack Tecnológica',
    techStack: [
        { category: 'Frontend', items: ['React.js', 'Next.js', 'Angular', 'TypeScript', 'Vite', 'Microfrontends', 'Tailwind CSS'] },
        { category: 'Backend', items: ['Node.js', 'Fastify', 'Express.js', 'NestJS', 'RESTful APIs', 'Webhooks', 'JWT'] },
        { category: 'Bancos de Dados', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite'] },
        { category: 'Automação & IA', items: ['n8n', 'Prompt Engineering', 'Agentes de IA', 'LangChain', 'AI Code Review'] }
    ],
    educationTitle: 'Formação Acadêmica',
    education: [
        {
            course: 'Engenharia de Software',
            institution: 'Anhanguera',
            status: 'Cursando',
            degree: 'Bacharelado'
        },
        {
            course: 'Análise e Desenv. de Sistemas',
            institution: 'ETEC',
            status: 'Em andamento',
            degree: 'Tecnólogo'
        }
    ],
    footer: '© 2026 Johnatan Quenes dos Santos. Todos os direitos reservados. Construído com AI-Assisted Development.',
    translateBtn: 'Translate to English'
  },
  en: {
    header: {
      name: 'Johnatan Quenes dos Santos',
      title: 'AI-Native Developer',
      role: 'Full-Stack Software Engineering Student specialized in AI-Assisted Development and modern microservices architectures.',
      location: 'Embu das Artes, SP – Brazil',
      email: 'johnatan.quenes@gmail.com',
      linkedin: 'linkedin.com/in/johnatan-quenes',
      github: 'github.com/Johnatan-boot',
    },
    summaryTitle: 'Professional Summary',
    summary: 'Full-Stack Software Engineering Student specialized in <strong class="text-transparent bg-clip-text bg-gradient-to-r from-[#8257e5] to-[#996dff]">AI-Assisted Development</strong> and modern microservices architectures. Solid experience in building high-performance RESTful APIs (Node.js/Fastify) and modular, reactive interfaces (React.js/Next.js/Angular). Expert in business process automation using <strong class="text-[#04d361]">n8n</strong>, connecting complex ecosystems to maximize operational efficiency. As an <em class="text-[#8257e5] not-italic font-medium">AI-Native</em> developer, I leverage Artificial Intelligence to accelerate the entire Software Development Life Cycle (SDLC), delivering clean, scalable code with high ROI.',
    experienceTitle: 'Professional Experience',
    experiences: [
      {
        company: 'Kingstar Colchões',
        role: 'Logistics Assistant (Working on Operational Intelligence & Projects)',
        period: '02/23/2026 – Present',
        description: 'Working as a Logistics Assistant focusing on Product development in the Projects area, creating an Operational Intelligence software for the logistics sector.',
        responsibilities: [
            'Operational Intelligence: Development of strategic software for monitoring and optimizing logistics flows.',
            'Microfrontends Architecture: Led the integration of independent modules (Shell and Inventory) using Vite and Module Federation, reducing load times and optimizing scalability.',
            'Automation Engineering (n8n): Architecture and development of scalable workflows and AI agents, integrating JSON APIs and legacy systems.',
            'API Development: Built robust ecosystems in Node.js and TypeScript, applying Controllers/Services patterns, JWT authentication, and Webhooks.',
            'Data Visualization: Developed core business interfaces and administrative dashboards (MySQL/MongoDB), transforming raw data into actionable metrics.',
            'Messaging Solutions: Created intelligent WhatsApp bots integrated via Webhooks, automating customer service workflows and sales funnels.',
        ]
      }
    ],
    projectsTitle: 'Featured Project',
    projects: [
      {
         name: 'Kingstar Intelligence',
         subtitle: 'Core Dashboard',
         description: 'Development of an analytical, multidimensional core business screen to monitor critical logistics flows (Receiving, Processing, Shipping, and Inventory) and regional distribution.',
         impact: 'Created a high-fidelity UI/UX interface with interactive charts and efficiency indicators, consolidating vital operations data onto a single screen to facilitate strategic decision-making.',
         tags: ['React.js', 'Tailwind CSS', 'Recharts', 'Lucide Icons']
      }
    ],
    aiWorkflowTitle: 'AI-Native Workflow',
    aiWorkflows: [
        { title: 'Exponential Productivity', description: 'Mastery of Cursor AI and advanced tools for refactoring, testing, and assisted debugging.' },
        { title: 'Quality & Security', description: 'Use of AI (Pair Programming) for logical validation, vulnerability analysis, and documentation.' },
        { title: 'Prompt Engineering', description: 'Translating complex requirements into prompts for scalable architectures and Clean Code.' }
    ],
    techStackTitle: 'Tech Stack',
    techStack: [
        { category: 'Frontend', items: ['React.js', 'Next.js', 'Angular', 'TypeScript', 'Vite', 'Microfrontends', 'Tailwind CSS'] },
        { category: 'Backend', items: ['Node.js', 'Fastify', 'Express.js', 'NestJS', 'RESTful APIs', 'Webhooks', 'JWT'] },
        { category: 'Databases', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite'] },
        { category: 'Automation & AI', items: ['n8n', 'Prompt Engineering', 'AI Agents', 'LangChain', 'AI Code Review'] }
    ],
    educationTitle: 'Education',
    education: [
        {
            course: 'Software Engineering',
            institution: 'Anhanguera',
            status: 'Pursuing',
            degree: 'Bachelor\'s Degree'
        },
        {
            course: 'Systems Analysis and Development',
            institution: 'ETEC',
            status: 'In progress',
            degree: 'Associate\'s Degree'
        }
    ],
    footer: '© 2026 Johnatan Quenes dos Santos. All rights reserved. Built with AI-Assisted Development.',
    translateBtn: 'Traduzir para Português'
  }
};

@Component({
  selector: 'app-matrix-rain',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  template: '<canvas #canvas class="fixed inset-0 z-0 opacity-40 pointer-events-none"></canvas>'
})
export class MatrixRain implements AfterViewInit, OnDestroy {
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  private intervalId: any;
  private resizeListener: any;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId)) return;
    
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=~[]{}|;:,.<>/?ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ'.split('');
    const fontSize = 14;
    let columns = width / fontSize;
    
    let drops: number[] = [];
    for (let x = 0; x < columns; x++) {
      drops[x] = Math.random() * -100;
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#00FF41';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        
        if (Math.random() > 0.9) {
            ctx.fillStyle = '#FFF';
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            ctx.fillStyle = '#00FF41';
        } else {
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        }

        if (drops[i] * fontSize > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    this.intervalId = setInterval(draw, 33);

    this.resizeListener = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      columns = width / fontSize;
      drops = [];
      for (let x = 0; x < columns; x++) {
        drops[x] = Math.random() * -100;
      }
    };

    window.addEventListener('resize', this.resizeListener);
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
    if (this.resizeListener) window.removeEventListener('resize', this.resizeListener);
  }
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [MatIconModule, MatrixRain],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  language = signal<Language>('pt');
  theme = signal<'modern' | 'matrix'>('modern');
  
  data = computed(() => RESUME_DATA[this.language()]);

  toggleLanguage() {
    this.language.update(l => l === 'pt' ? 'en' : 'pt');
  }

  toggleTheme() {
    this.theme.update(t => t === 'modern' ? 'matrix' : 'modern');
  }
}
