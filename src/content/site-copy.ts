export const siteCopy = {
  en: {
    nav: {
      home: 'Home',
      experience: 'Experience',
      blog: 'Blog',
      contact: 'Contact'
    },
    header: {
      logoLabel: 'Go to home page',
      languageLabel: 'Language',
      menuLabel: 'Toggle menu'
    },
    home: {
      greeting: "Hi, I'm João Bastos 👋",
      summary:
        'Software Engineer and Technical Lead with 7+ years of experience building scalable web platforms using JavaScript and TypeScript.',
      focus:
        'Focused on system architecture, code quality, and developer experience.',
      cta: 'View my professional experience →',
      sectionTitle: 'What I do? 🤔',
      description:
        'I help teams build scalable and maintainable web applications with a strong focus on usability, clean design, and performance. From frontend UI to backend APIs, I work across the stack to deliver reliable and elegant digital experiences.',
      stackTitle: 'Main Tech Stack ⚡',
      stackSubtitle: 'Technologies I work with daily'
    },
    about: {
      title: 'Resume',
      summary:
        'Software Engineer and Technical Lead with 7+ years of experience building scalable web platforms using JavaScript and TypeScript. Focused on system architecture, code quality, and developer experience.',
      experienceTitle: 'Experience'
    },
    experience: {
      title: 'Experience',
      subtitle: 'My professional journey and technical expertise.',
      downloadCv: 'Download CV',
      cvLabels: {
        en: 'US-EN',
        pt: 'PT-BR'
      }
    },
    blog: {
      title: 'Blog',
      subtitle:
        'My reflections on life, personal and professional development, as well as technology and career.',
      backToBlog: 'Back to Blog',
      emptyState: 'No posts found.'
    },
    contact: {
      title: 'Get in Touch',
      subtitle:
        "Have a project in mind or just want to chat? Send me a message and I'll get back to you soon!",
      form: {
        name: 'Name',
        namePlaceholder: 'How should I call you?',
        email: 'Email',
        emailPlaceholder: 'Where can I reply to?',
        message: 'Message',
        messagePlaceholder: "What's on your mind?",
        submit: 'Send Message',
        sending: 'Sending...',
        successTitle: 'Message Sent!',
        successBody:
          "Thank you for reaching out. I'll get back to you as soon as possible.",
        successAnother: 'Send another message',
        recaptchaPrefix: 'This site is protected by reCAPTCHA and the Google',
        recaptchaAnd: 'and',
        recaptchaSuffix: 'apply.',
        privacyPolicy: 'Privacy Policy',
        termsOfService: 'Terms of Service',
        errorFallback: 'Something went wrong. Please try again.'
      }
    }
  },
  pt: {
    nav: {
      home: 'Início',
      experience: 'Experiência',
      blog: 'Blog',
      contact: 'Contato'
    },
    header: {
      logoLabel: 'Ir para a página inicial',
      languageLabel: 'Idioma',
      menuLabel: 'Alternar menu'
    },
    home: {
      greeting: 'Olá, eu sou João Bastos 👋',
      summary:
        'Engenheiro de Software e Líder Técnico com mais de 7 anos de experiência construindo plataformas web escaláveis com JavaScript e TypeScript.',
      focus:
        'Focado em arquitetura de sistemas, qualidade de código e experiência do desenvolvedor.',
      cta: 'Ver minha experiência profissional →',
      sectionTitle: 'O que eu faço? 🤔',
      description:
        'Ajudo times a construir aplicações web escaláveis e sustentáveis, com foco em usabilidade, design limpo e performance. Da interface frontend às APIs backend, atuo em toda a stack para entregar experiências digitais confiáveis e elegantes.',
      stackTitle: 'Stack principal ⚡',
      stackSubtitle: 'Tecnologias que uso no dia a dia'
    },
    about: {
      title: 'Resumo',
      summary:
        'Engenheiro de Software e Technical Lead com mais de 7 anos de experiência construindo plataformas web escaláveis com JavaScript e TypeScript. Focado em arquitetura de sistemas, qualidade de código e experiência do desenvolvedor.',
      experienceTitle: 'Experiência'
    },
    experience: {
      title: 'Experiência',
      subtitle: 'Minha trajetória profissional e experiência técnica.',
      downloadCv: 'Baixar CV',
      cvLabels: {
        en: 'US-EN',
        pt: 'PT-BR'
      }
    },
    blog: {
      title: 'Blog',
      subtitle:
        'Minhas reflexões sobre vida, desenvolvimento pessoal e profissional, tecnologia e carreira.',
      backToBlog: 'Voltar para o Blog',
      emptyState: 'Nenhum post encontrado.'
    },
    contact: {
      title: 'Entre em Contato',
      subtitle:
        'Tem um projeto em mente ou quer apenas conversar? Me envie uma mensagem e eu respondo em breve!',
      form: {
        name: 'Nome',
        namePlaceholder: 'Como devo te chamar?',
        email: 'E-mail',
        emailPlaceholder: 'Onde posso responder?',
        message: 'Mensagem',
        messagePlaceholder: 'O que você quer me contar?',
        submit: 'Enviar mensagem',
        sending: 'Enviando...',
        successTitle: 'Mensagem enviada!',
        successBody: 'Obrigado pelo contato. Vou responder assim que possível.',
        successAnother: 'Enviar outra mensagem',
        recaptchaPrefix:
          'Este site é protegido pelo reCAPTCHA e as políticas do Google',
        recaptchaAnd: 'e',
        recaptchaSuffix: 'se aplicam.',
        privacyPolicy: 'Política de Privacidade',
        termsOfService: 'Termos de Serviço',
        errorFallback: 'Algo deu errado. Tente novamente.'
      }
    }
  }
} as const;

export type SiteCopy = typeof siteCopy;
