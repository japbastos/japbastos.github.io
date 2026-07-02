import type { Locale } from '@/lib/i18n';

type LocalizedText = Record<Locale, string>;
type LocalizedList = Record<Locale, string[]>;

export type ExperienceEntry = {
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  context: LocalizedText;
  bullets: LocalizedList;
  stack: string[];
};

export const experienceEntries: ExperienceEntry[] = [
  {
    company: 'Confiax Seguros',
    role: {
      en: 'Technical Lead',
      pt: 'Líder Técnico'
    },
    period: {
      en: 'Oct 2024 – Present',
      pt: 'Out 2024 – Atual'
    },
    location: {
      en: 'Remote, Brazil',
      pt: 'Remoto, Brasil'
    },
    context: {
      en: 'Led the renewal of a platform over six years old that faced maintenance and scalability challenges.',
      pt: 'Liderei a renovação de uma plataforma com mais de seis anos que enfrentava desafios de manutenção e escalabilidade.'
    },
    bullets: {
      en: [
        'Structured a new project in Next.js 15, defining modern architecture and quality standards',
        'Standardized unit testing with Jest and technical documentation to ensure longevity',
        'Established componentization guidelines with Shadcn UI, Storybook, and TailwindCSS',
        'Implemented React Hook Form + Zod for validations and Zustand for state management',
        'Led the migration from MySQL to PostgreSQL, ensuring greater scalability and performance',
        'Maintained legacy system built with NestJS and React during the transition'
      ],
      pt: [
        'Estruturei um novo projeto em Next.js 15, definindo arquitetura moderna e padrões de qualidade',
        'Padronizei testes unitários com Jest e documentação técnica para garantir longevidade',
        'Estabeleci diretrizes de componentização com Shadcn UI, Storybook e TailwindCSS',
        'Implementei React Hook Form + Zod para validações e Zustand para gerenciamento de estado',
        'Liderei a migração de MySQL para PostgreSQL, garantindo mais escalabilidade e performance',
        'Mantive o sistema legado feito em NestJS e React durante a transição'
      ]
    },
    stack: [
      'Next.js 15',
      'React',
      'NestJS',
      'TypeScript',
      'PostgreSQL',
      'Jest',
      'Shadcn UI',
      'Zustand',
      'TailwindCSS'
    ]
  },
  {
    company: 'Rede ConfiaX',
    role: {
      en: 'Senior Full-Stack Developer',
      pt: 'Desenvolvedor Full-Stack Sênior'
    },
    period: {
      en: 'Oct 2021 – Oct 2024',
      pt: 'Out 2021 – Out 2024'
    },
    location: {
      en: 'Remote, Brazil',
      pt: 'Remoto, Brasil'
    },
    context: {
      en: 'Developed and maintained the 4Seg API, creating efficient and scalable endpoints for multiple features.',
      pt: 'Desenvolvi e mantive a API 4Seg, criando endpoints eficientes e escaláveis para diferentes funcionalidades.'
    },
    bullets: {
      en: [
        'Implemented integrations with partners, including insurance quote queues with Bull and webhooks',
        'Built authorization and permissions systems using CASL in NestJS and React',
        'Designed the OAuth 2.0 authentication API, strengthening user management and security',
        'Optimized workflows and UX, helping triple the number of daily analyses on the platform'
      ],
      pt: [
        'Implementei integrações com parceiros, incluindo filas de cotação de seguros com Bull e webhooks',
        'Construí sistemas de autorização e permissões usando CASL em NestJS e React',
        'Projetei a API de autenticação OAuth 2.0, fortalecendo a gestão de usuários e a segurança',
        'Otimizei fluxos e UX, ajudando a triplicar o número de análises diárias na plataforma'
      ]
    },
    stack: ['NestJS', 'React', 'TypeScript', 'Node.js', 'Bull', 'CASL', 'MySQL']
  },
  {
    company: 'Japbastos',
    role: {
      en: 'Senior Software Engineer (Freelance)',
      pt: 'Engenheiro de Software Sênior (Freelance)'
    },
    period: {
      en: 'Oct 2018 – Present',
      pt: 'Out 2018 – Atual'
    },
    location: {
      en: 'Remote, Brazil',
      pt: 'Remoto, Brasil'
    },
    context: {
      en: 'Worked on freelance projects helping companies modernize their digital presence and build custom web solutions.',
      pt: 'Atuei em projetos freelance ajudando empresas a modernizar sua presença digital e criar soluções web personalizadas.'
    },
    bullets: {
      en: [
        'Developed front-end layout for a US real estate AI platform using React and Tailwind CSS (VAL Property AI)',
        'Built initial front-end for an e-commerce platform using Next.js and MedusaJS (Mercado Único)',
        'Contributed to a web ordering portal using PHP and developed a Node.js chat microservice (Pede.ai)'
      ],
      pt: [
        'Desenvolvi o layout front-end de uma plataforma de IA imobiliária dos EUA usando React e Tailwind CSS (VAL Property AI)',
        'Criei o front-end inicial de uma plataforma de e-commerce usando Next.js e MedusaJS (Mercado Único)',
        'Contribuí com um portal de pedidos web em PHP e desenvolvi um microserviço de chat em Node.js (Pede.ai)'
      ]
    },
    stack: ['Next.js', 'React', 'Tailwind CSS', 'MedusaJS', 'Node.js', 'PHP']
  },
  {
    company: 'Catskillet',
    role: {
      en: 'Mid-level Backend Developer',
      pt: 'Desenvolvedor Backend Pleno'
    },
    period: {
      en: 'March 2021 – October 2021',
      pt: 'Mar 2021 – Out 2021'
    },
    location: {
      en: 'Remote, Brazil',
      pt: 'Remoto, Brasil'
    },
    context: {
      en: 'Worked on fintech and telemedicine solutions, focusing on service segmentation and real-time communication.',
      pt: 'Atuei em soluções de fintech e telemedicina, com foco em segmentação de serviços e comunicação em tempo real.'
    },
    bullets: {
      en: [
        'Segmented card management systems at Hub Fintech enabling white-label solutions',
        'Documented APIs with Swagger and ensured quality with Jest unit tests',
        'Implemented real-time communication with medical equipment using WebSocket and audio streaming (H.ai)'
      ],
      pt: [
        'Segmentei sistemas de gestão de cartões na Hub Fintech, viabilizando soluções white-label',
        'Documentei APIs com Swagger e garanti qualidade com testes unitários em Jest',
        'Implementei comunicação em tempo real com equipamentos médicos usando WebSocket e streaming de áudio (H.ai)'
      ]
    },
    stack: ['Node.js', 'Express', 'Jest', 'Swagger', 'WebSocket']
  },
  {
    company: 'AGRODAN',
    role: {
      en: 'Junior Full-Stack Developer',
      pt: 'Desenvolvedor Full-Stack Júnior'
    },
    period: {
      en: 'August 2020 – March 2021',
      pt: 'Ago 2020 – Mar 2021'
    },
    location: {
      en: 'Belém de São Francisco - PE, Brazil',
      pt: 'Belém de São Francisco - PE, Brasil'
    },
    context: {
      en: 'Contributed to internal management and modular georeferenced agricultural planning systems.',
      pt: 'Contribuí com sistemas internos de gestão e planejamento agrícola georreferenciado modular.'
    },
    bullets: {
      en: [
        'Developed backend with Node.js/Express and Sequelize/Oracle',
        'Built frontend in React and integrated external services',
        'Led the creation of a georeferenced system resulting in significant financial gains'
      ],
      pt: [
        'Desenvolvi o backend com Node.js/Express e Sequelize/Oracle',
        'Criei o frontend em React e integrei serviços externos',
        'Liderei a criação de um sistema georreferenciado que gerou ganhos financeiros significativos'
      ]
    },
    stack: ['React', 'Node.js', 'Express', 'Sequelize', 'Oracle']
  },
  {
    company: 'CIn/Motorola',
    role: {
      en: 'Software Engineer Resident',
      pt: 'Residente em Engenharia de Software'
    },
    period: {
      en: 'Jan 2018 – Nov 2018',
      pt: 'Jan 2018 – Nov 2018'
    },
    location: {
      en: 'Recife - PE, Brazil',
      pt: 'Recife - PE, Brasil'
    },
    context: {
      en: 'Worked and completed the coursework in a software engineering residency focused on QA and testing within a globally distributed Agile team, but did not formally complete the postgraduate program.',
      pt: 'Trabalhei e concluí as disciplinas de uma residência em engenharia de software focada em QA e testes em um time Ágil distribuído globalmente, mas não concluí formalmente a pós-graduação.'
    },
    bullets: {
      en: [
        'Worked in an international Scrum-based team with strict scope and deadlines, strengthening autonomy and delivery discipline',
        'Fixed and maintained automated test suites using an internal Python testing framework, improving regression reliability',
        'Executed manual and automated testing on mobile devices (smartphones and headphones) for Brazilian and US markets',
        'Supported test automation using Selenium and JUnit, combining Java and Python development',
        'Contributed to process improvement practices aligned with quality models such as CMMI'
      ],
      pt: [
        'Atuei em um time internacional baseado em Scrum com escopo e prazos rígidos, fortalecendo autonomia e disciplina de entrega',
        'Corrigi e mantive suítes de testes automatizados usando um framework interno em Python, melhorando a confiabilidade de regressões',
        'Executei testes manuais e automatizados em dispositivos móveis (smartphones e fones) para mercados brasileiro e norte-americano',
        'Apoiei automação de testes com Selenium e JUnit, combinando desenvolvimento em Java e Python',
        'Contribuí com práticas de melhoria de processo alinhadas a modelos de qualidade como CMMI'
      ]
    },
    stack: ['Python', 'Java', 'Android', 'Selenium', 'JUnit', 'Scrum', 'CMMI']
  }
];

export const cvFiles = {
  en: '/cv/JoaoBastos_SoftwareEngineer.pdf',
  pt: '/cv/JoaoBastos_EngSoftware.pdf'
} as const;
