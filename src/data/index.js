// Resume Data - All content centralized here for easy maintenance
export const resumeData = {
  // Profile Information
 profile: {
  name: "Harinath Reddy",
  title: "Full-Stack Engineer With AI Expertise",
  location: "Hyderabad, India",
  email: "harinath.codes@gmail.com",
  phone: "+91 9100312367",
  linkedin: "https://www.linkedin.com/in/harinath-akkati/",
  github: "https://github.com/harinath-2022D",
  leetcode: "https://leetcode.com/u/hari2022S/",
  summary: `Results-driven Software Engineer with 2+ years of hands-on experience building AI-powered full-stack applications, scalable SaaS platforms, and enterprise-grade distributed systems. Specialized in integrating Large Language Models (LLMs), Generative AI, and intelligent automation into production-ready applications that solve real business problems.

Proven track record of modernizing legacy systems, leading cloud migrations, and delivering high-performance ERP and expense management solutions. Passionate about using AI and emerging technologies to drive measurable operational efficiency, reduce costs, and accelerate innovation at scale.

Currently exploring the intersection of AI agents, RAG pipelines, and modern web architecture to build the next generation of intelligent software systems.`,
},

  // Skills with proficiency levels
  skills: [
    { name: 'Java', level: 95, category: 'Backend' },
    { name: 'Spring Boot', level: 90, category: 'Backend' },
    { name: 'React JS', level: 85, category: 'Frontend' },
    { name: 'MySQL', level: 85, category: 'Database' },
    { name: 'PostgreSQL', level: 80, category: 'Database' },
    { name: 'REST APIs', level: 90, category: 'Backend' },
    { name: 'Microservices', level: 85, category: 'Architecture' },
    { name: 'Git', level: 90, category: 'DevOps' },
    { name: 'Agile/Scrum', level: 85, category: 'Methodology' },
    { name: 'AWS', level: 75, category: 'Cloud' },
    { name: 'Docker', level: 70, category: 'DevOps' },
    { name: 'ELK Stack', level: 75, category: 'DevOps' }
  ],

  // Professional Experience
  experience: [
    {
      title: 'Software Engineer',
      company: 'SutiSoft Ind - SutiExpense',
      location: 'Hyderabad, India',
      period: '12/2024 - Present',
      description: [
        'Designed and developed automated master data ingestion pipelines using Email servers and secure SFTP for continuous onboarding and updates',
        'Built data validation and normalization services ensuring 99.9% accuracy for master data management across 200+ B2B clients with GDPR compliance',
        'Engineered RESTful and SOAP integrations with QuickBooks and Sage Accounting for reliable synchronization of financial data',
        'Architected SSO microservices using Microsoft, Google, and SAML-based authentication for enterprise-grade access control',
        'Built automation workflows to synchronize employee and organizational data from UKG systems',
        'Integrated expense data with Suti Accounts Payable and other enterprise products for end-to-end financial workflows',
        'Owned bank and card transaction ingestion pipelines processing multi-format files via SFTP with major payment providers',
        'Led legacy system modernization from Struts to Spring Boot, achieving 40% performance improvement',
        'Utilized ELK Stack for centralized logging and Zabbix for application monitoring',
        'Conducted code reviews and mentored junior developers, improving team code quality by 30%'
      ],
      technologies: ['Spring Boot', 'Struts', 'ReactJS', 'MySQL', 'REST/SOAP APIs', 'OAuth2', 'SAML', 'ELK Stack', 'Zabbix', 'SFTP']
    },
    {
      title: 'Software Engineer',
      company: 'ZettaMine Labs Pvt Ltd - VertX – Warehouse Management System',
      location: 'Montgomery, Alabama, USA (Remote)',
      period: '11/2023 - 12/2024',
      description: [
        'Developed Equipment Module for warehouse management system managing inventory movement and maintenance workflows',
        'Collaborated with stakeholders to translate business requirements into technical solutions',
        'Designed and developed React JS UI components for CRUD operations on Equipment Master data',
        'Implemented backend functionalities using Java and Spring Boot for scalable applications',
        'Created comprehensive unit test cases to validate functionality and ensure code quality'
      ],
      technologies: ['Java', 'Spring Boot', 'React JS', 'PostgreSQL', 'JUnit']
    },
    {
      title: 'Java Intern',
      company: 'EIDIKO Systems and Integrations',
      location: 'Hyderabad, India',
      period: '08/2023 - 11/2023',
      description: [
        'Developed and deployed Java and Spring Boot applications on Oracle WebLogic Server',
        'Implemented and consumed RESTful APIs with middleware and ESB concepts',
        'Assisted in WebLogic server configuration, application deployment, and troubleshooting'
      ],
      technologies: ['Java', 'Spring Boot', 'React JS', 'MySQL', 'Oracle WebLogic', 'REST APIs']
    }
  ],

  // Projects (derived from experience)
  projects: [
    {
      title: 'SutiExpense Platform',
      description: 'Enterprise-grade expense management platform with automated workflows, secure integrations, and real-time financial processing serving 200+ B2B clients.',
      technologies: ['Spring Boot', 'ReactJS', 'MySQL', 'REST/SOAP APIs', 'OAuth2', 'SAML'],
      features: ['Automated data ingestion', 'SSO authentication', 'Financial integrations', 'Legacy modernization']
    },
    {
      title: 'VertX Warehouse Management - Equipment Module',
      description: 'Equipment lifecycle management system for automotive parts manufacturer, handling inventory movement, maintenance, and repair workflows.',
      technologies: ['Java', 'Spring Boot', 'React JS', 'PostgreSQL'],
      features: ['CRUD operations', 'Equipment tracking', 'Maintenance workflows', 'User-friendly UI']
    },
    {
      title: 'Enterprise Integration Platform',
      description: 'Full-stack application with secure API integrations, middleware solutions, and enterprise system connectivity deployed on WebLogic Server.',
      technologies: ['Java', 'Spring Boot', 'React JS', 'MySQL', 'Oracle WebLogic'],
      features: ['RESTful APIs', 'ESB integration', 'Server deployment', 'System integration']
    }
  ],

  // Education
  education: [
    {
      degree: 'Bachelor of Computer Applications',
      institution: 'KDC College - Affiliated to KU University',
      location: 'India',
      period: '08/2019 - 07/2022',
      gpa: '8.0/10',
      description: 'Comprehensive program covering computer applications, software development, and information technology fundamentals.'
    }
  ],

  // Certifications
  certifications: [
    {
      title: 'Spring Framework Certification',
      issuer: 'Linkedin Learning',
      year: '2023',
      description: 'Hands-on expertise in core Spring concepts, dependency injection, and enterprise application development.'
    },
    {
      title: 'Apache Kafka Essential Training',
      issuer: 'Apache/Confluent',
      year: '2023',
      description: 'Practical knowledge in event-driven architecture, message streaming, and building scalable distributed applications.'
    },
    {
      title: 'Full Stack Development Program',
      issuer: 'AccioJob',
      year: '2023',
      description: 'Industry-focused program covering DSA, Java, Spring Boot, backend development, APIs, databases, and full-stack application design.'
    }
  ],

  // Areas of Expertise
  expertise: [
    {
      title: 'Full Software Development Life Cycle',
      description: 'Complete SDLC involvement from requirement analysis to post-production support',
      icon: 'Code'
    },
    {
      title: 'Domain-Driven Development',
      description: 'Business-critical applications in FinTech with secure transactions and compliance',
      icon: 'Database'
    },
    {
      title: 'Agile Methodologies',
      description: 'Scrum/Kanban and SAFe experience with cross-functional team collaboration',
      icon: 'Users'
    },
    {
      title: 'Backend & API Development',
      description: 'Java, Spring Boot, Microservices, REST/SOAP APIs, OAuth2, JWT, SAML',
      icon: 'Server'
    },
    {
      title: 'Frontend Integration',
      description: 'React JS, JavaScript ES6+, responsive UI development',
      icon: 'Monitor'
    },
    {
      title: 'DevOps & Observability',
      description: 'ELK Stack, Zabbix, Docker, Git, CI/CD pipelines',
      icon: 'Settings'
    }
  ],

  // Quick Stats
  stats: [
    { label: 'Years Experience', value: '2+' },
    { label: 'Projects Completed', value: '10+' },
    { label: 'Technologies', value: '15+' },
    { label: 'Certifications', value: '3' }
  ],
};