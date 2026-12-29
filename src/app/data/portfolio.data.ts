/**
 * Single content layer for the whole site.
 * Source of truth: Prathamesh_Parmar_DotNet_FullStack_Resume.pdf.
 * Edit this file to update every page, card and filter at once.
 */
import {
  Achievement,
  Certification,
  Education,
  Experience,
  NavItem,
  Profile,
  Project,
  Skill,
  SocialLink,
  Source,
  Training,
} from '../models/portfolio.models';

export const profile: Profile = {
  fullName: 'Prathamesh Chandan Parmar',
  shortName: 'Prathamesh Parmar',
  designation: '.NET Full-Stack Developer',
  headline: 'Building enterprise logistics software with .NET, Angular and SQL Server.',
  intro:
    'I build and maintain the systems container depots and yards run on: ASP.NET Core services, Angular screens and the SQL Server queries underneath them. Two years in, I work at Envecon Software on container maintenance and repair, and on yard management.',
  location: 'Pune,Bangalore,Mumbai',
  email: 'prathameshcparmar@gmail.com',
  phone: '+919325262841',
  phoneDisplay: '+91 93252 62841',
  noticePeriod: '15 days (negotiable)',
  experienceLabel: '2 years',
  lookingFor: '.NET full-stack or backend developer roles',
  resumeFile: 'resume/Prathamesh_Parmar_DotNet_FullStack_Resume.pdf',
  resumeFileName: 'Prathamesh_Parmar_DotNet_FullStack_Resume.pdf',
  photo: 'profile.jpg',
  siteUrl: 'https://prathamesh1417.github.io/Portfolio_Angular',
  contactFormEndpoint: '',
  specializations: ['C# and ASP.NET Core Web API', 'Angular and TypeScript', 'SQL Server tuning', 'Docker-based microservices'],
};

export const socialLinks: SocialLink[] = [
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/prathamesh-parmar-3427841b2',
    display: 'linkedin.com/in/prathamesh-parmar-3427841b2',
  },
  // Add GitHub here when available, e.g.
  // { label: 'GitHub', url: 'https://github.com/your-username', display: 'github.com/your-username' },
];

export const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Experience', path: '/experience' },
  { label: 'Projects', path: '/projects' },
  { label: 'Achievements', path: '/achievements' },
  { label: 'Education', path: '/education' },
  { label: 'Resume', path: '/resume' },
  { label: 'Contact', path: '/contact' },
];

/** Where a skill or achievement comes from. */
export const sources: Record<string, Source> = {
  envecon: { label: 'Envecon Software, Associate Software Engineer', route: '/experience' },
  sevysis: { label: 'Sevysis Software, Web Developer internship', route: '/experience' },
  training: { label: 'Fortune Cloud, .NET Full-Stack Certification Program', route: '/education' },
  mnr: { label: 'Container Maintenance and Repair (MNR)', route: '/projects/container-maintenance-repair' },
  yard: { label: 'Yard Management and Cargo Visualization', route: '/projects/yard-management' },
  'erp-modules': { label: 'Healthcare and School ERP Modules', route: '/projects/healthcare-school-erp' },
  'erp-capstone': { label: 'ERP Capstone Project', route: '/projects/erp-capstone' },
  az900: { label: 'Microsoft Certified: Azure Fundamentals (AZ-900)', route: '/education' },
};

export const skills: Skill[] = [
  // Languages
  { name: 'C#', badge: 'C#', category: 'Languages', core: true, description: 'Main language for back-end services and APIs.', usedIn: ['envecon', 'mnr', 'sevysis', 'training'] },
  { name: 'TypeScript', badge: 'TS', category: 'Languages', core: true, description: 'Language of the Angular front ends.', usedIn: ['envecon', 'sevysis'] },
  { name: 'JavaScript', badge: 'JS', category: 'Languages', description: 'Browser scripting alongside TypeScript.', usedIn: [] },
  { name: 'Dart', badge: 'Dt', category: 'Languages', description: 'Language of the Flutter mobile app.', usedIn: ['mnr'] },
  { name: 'SQL', badge: 'SQL', category: 'Languages', core: true, description: 'Queries, joins and stored procedures on SQL Server and MySQL.', usedIn: ['envecon', 'mnr'] },

  // Backend
  { name: '.NET Core', badge: '.N', category: 'Backend', core: true, description: 'Runtime for the back-end services.', usedIn: ['envecon', 'yard'] },
  { name: 'ASP.NET Core Web API', badge: 'API', category: 'Backend', core: true, description: 'REST APIs for logistics and ERP applications.', usedIn: ['envecon', 'mnr', 'sevysis', 'training'] },
  { name: 'ASP.NET MVC', badge: 'MVC', category: 'Backend', description: 'Model-view-controller web framework.', usedIn: [] },
  { name: 'Entity Framework Core', badge: 'EF', category: 'Backend', core: true, description: 'ORM for data access in the ERP work.', usedIn: ['sevysis', 'training'] },
  { name: 'LINQ', badge: 'LQ', category: 'Backend', description: 'Querying data in C#.', usedIn: ['sevysis'] },
  { name: 'Microservices', badge: 'MS', category: 'Backend', core: true, description: 'Developed and maintained 2 ASP.NET Core microservices.', usedIn: ['envecon'] },
  { name: 'Object-oriented programming and SOLID', badge: 'OOP', category: 'Backend', description: 'Design principles for maintainable C# code.', usedIn: [] },
  { name: 'async/await', badge: 'As', category: 'Backend', description: 'Asynchronous programming in .NET.', usedIn: [] },
  { name: 'Dependency Injection', badge: 'DI', category: 'Backend', description: 'Built-in ASP.NET Core service container.', usedIn: [] },
  { name: 'Repository pattern', badge: 'Rp', category: 'Backend', description: 'Separating data access from business logic.', usedIn: [] },
  { name: 'CQRS', badge: 'CQ', category: 'Backend', description: 'Separating reads from writes.', usedIn: [] },

  // Frontend and mobile
  { name: 'Angular', badge: 'NG', category: 'Frontend and mobile', core: true, description: 'Front-end modules for logistics and ERP applications.', usedIn: ['envecon', 'mnr', 'sevysis', 'training'] },
  { name: 'Reactive forms', badge: 'RF', category: 'Frontend and mobile', description: 'Angular forms with input validation.', usedIn: ['sevysis'] },
  { name: 'HTML5 and CSS3', badge: 'H5', category: 'Frontend and mobile', description: 'Page structure and styling.', usedIn: [] },
  { name: 'Flutter', badge: 'Fl', category: 'Frontend and mobile', core: true, description: 'Mobile app in the MNR system.', usedIn: ['mnr'] },
  { name: '2D/3D visualization', badge: '3D', category: 'Frontend and mobile', description: 'Cargo and storage layout views.', usedIn: ['yard'] },

  // Databases
  { name: 'SQL Server', badge: 'SS', category: 'Databases', core: true, description: 'Main relational database; query tuning for 5,000+ daily transactions.', usedIn: ['envecon', 'mnr', 'sevysis', 'training'] },
  { name: 'MySQL', badge: 'My', category: 'Databases', description: 'Second database in the MNR application.', usedIn: ['mnr'] },
  { name: 'Stored procedures', badge: 'SP', category: 'Databases', description: 'Part of the SQL Server optimization work.', usedIn: ['envecon'] },
  { name: 'Query optimization', badge: 'QO', category: 'Databases', core: true, description: 'Indexing and join rewrites, cutting execution time by 30%.', usedIn: ['envecon'] },
  { name: 'Redis caching', badge: 'Rd', category: 'Databases', description: 'In-memory caching.', usedIn: [] },

  // APIs and security
  { name: 'RESTful APIs', badge: 'RE', category: 'APIs and security', core: true, description: 'Designing, building and integrating REST endpoints.', usedIn: ['envecon', 'mnr', 'yard', 'sevysis'] },
  { name: 'External API integration', badge: 'EX', category: 'APIs and security', description: 'Integrated an AI-based damage detection API.', usedIn: ['mnr'] },
  { name: 'JWT', badge: 'JWT', category: 'APIs and security', core: true, description: 'Token authentication with role-based authorization.', usedIn: ['mnr'] },
  { name: 'OAuth2 and OpenID Connect', badge: 'OA', category: 'APIs and security', description: 'Delegated authorization and sign-in standards.', usedIn: [] },
  { name: 'Swagger/OpenAPI', badge: 'SW', category: 'APIs and security', description: 'API documentation and testing.', usedIn: [] },
  { name: 'Postman', badge: 'PM', category: 'APIs and security', description: 'Testing CRUD APIs.', usedIn: ['sevysis'] },

  // Cloud and DevOps
  { name: 'Docker', badge: 'Dk', category: 'Cloud and DevOps', core: true, description: 'Containerized the ASP.NET Core microservices.', usedIn: ['envecon'] },
  { name: 'Microsoft Azure', badge: 'Az', category: 'Cloud and DevOps', description: 'Certified in Azure Fundamentals (AZ-900).', usedIn: ['az900'] },
  { name: 'Azure DevOps Pipelines and CI/CD', badge: 'CI', category: 'Cloud and DevOps', description: 'Continuous integration and delivery.', usedIn: [] },
  { name: 'Kubernetes', badge: 'K8', category: 'Cloud and DevOps', description: 'Container orchestration.', usedIn: [] },
  { name: 'Git', badge: 'Git', category: 'Cloud and DevOps', description: 'Version control.', usedIn: [] },

  // Testing and debugging
  { name: 'Cross-layer debugging', badge: 'Db', category: 'Testing and debugging', core: true, description: 'Tracing defects through APIs, Angular UI and SQL, cutting fix time by 40%.', usedIn: ['envecon', 'sevysis'] },
  { name: 'Exception handling and logging', badge: 'Lg', category: 'Testing and debugging', description: 'Cut API error rates by 15%.', usedIn: ['envecon'] },
  { name: 'Unit, integration and regression testing', badge: 'UT', category: 'Testing and debugging', description: 'Testing at different levels.', usedIn: [] },
];

export const experiences: Experience[] = [
  {
    id: 'envecon',
    company: 'Envecon Software Pvt. Ltd.',
    role: 'Associate Software Engineer',
    type: 'Full-time',
    start: 'Feb 2025',
    end: 'Present',
    domain: 'Enterprise logistics and container management',
    summary:
      'Build and maintain .NET Core back-end services and Angular modules for enterprise logistics and container-management applications.',
    highlights: [
      'Reduced average production issue resolution time by 40% by debugging cross-layer defects across RESTful APIs, Angular UI and SQL queries.',
      'Optimized SQL Server queries through indexing, join rewrites and stored procedures, cutting execution time by 30% for 5,000+ daily transactions.',
      'Developed and maintained 2 ASP.NET Core microservices containerized with Docker, reducing API error rates by 15% through better exception handling and logging.',
      'Built and maintained .NET Core back-end services and Angular modules for enterprise logistics and container-management applications.',
    ],
    caseNotes: [
      {
        problem: 'Slow SQL Server queries on a workload of 5,000+ daily transactions.',
        approach: 'Added indexes, rewrote joins and moved logic into stored procedures.',
        result: 'Execution time cut by 30%.',
      },
      {
        problem: 'API errors in the ASP.NET Core microservices.',
        approach: 'Improved exception handling and logging in 2 Docker-containerized services.',
        result: 'API error rates reduced by 15%.',
      },
      {
        problem: 'Production defects that crossed the API, UI and database layers.',
        approach: 'Debugged each issue through RESTful APIs, the Angular UI and SQL queries.',
        result: 'Average resolution time reduced by 40%.',
      },
    ],
    tech: ['C#', '.NET Core', 'ASP.NET Core Web API', 'Angular', 'SQL Server', 'Docker', 'Microservices'],
    projectSlugs: ['container-maintenance-repair', 'yard-management'],
  },
  {
    id: 'sevysis',
    company: 'Sevysis Software Pvt. Ltd.',
    role: 'Web Developer (Internship)',
    type: 'Internship',
    start: 'Jan 2024',
    end: 'Jun 2024',
    domain: 'ERP software for healthcare and schools',
    summary: 'Developed ERP module features for healthcare and school management with ASP.NET Core and Angular, as part of the development team.',
    highlights: [
      'Developed ERP module features for healthcare and school management with ASP.NET Core and Angular, as part of the development team.',
      'Created and tested RESTful APIs for create, read, update and delete (CRUD) operations on ERP records, using ASP.NET Core Web API and Postman.',
      'Engineered Angular components and reactive forms with input validation, connected to back-end APIs, with Entity Framework Core, LINQ and SQL Server for data access.',
    ],
    caseNotes: [],
    tech: ['ASP.NET Core Web API', 'Angular', 'Entity Framework Core', 'LINQ', 'SQL Server', 'Postman'],
    projectSlugs: ['healthcare-school-erp'],
  },
];

export const projects: Project[] = [
  {
    slug: 'container-maintenance-repair',
    title: 'Container Maintenance and Repair (MNR) Management',
    shortTitle: 'Container MNR',
    category: 'Container Maintenance and Repair',
    domain: 'Logistics, container depots',
    context: 'Envecon Software',
    featured: true,
    summary:
      'Inspection, damage estimation, repair and approval workflows for shipping containers, with AI-based damage detection.',
    overview:
      'An enterprise application that takes a shipping container from inspection through damage estimation, repair and approval. It has an Angular web front end, a Flutter mobile app and ASP.NET Core Web API services over SQL Server and MySQL.',
    problem:
      'Damage found during inspection has to become an accurate repair estimate, and that estimate has to be approved by the right people before repair work goes ahead.',
    objectives: [
      'Support the inspection, damage estimation, repair and approval workflow.',
      'Turn inspection images into structured damage data on estimates.',
      'Control who can view, change and approve records.',
    ],
    architecture:
      'Angular web client and Flutter mobile app calling ASP.NET Core Web API services over REST, with SQL Server and MySQL for storage and an external AI damage-detection API.',
    tech: ['C#', 'ASP.NET Core Web API', 'Angular', 'Flutter', 'SQL Server', 'MySQL', 'JWT', 'RESTful APIs', 'External API integration'],
    responsibilities: [
      'Delivered API integration and estimate data handling within the inspection, damage estimation, repair and approval workflows.',
      'Integrated an external AI-based damage detection API, handling image submission and mapping damage metadata into estimate records.',
      'Implemented JWT-based authentication and role-based authorization.',
      'Streamlined data handling across the MNR application.',
    ],
    features: [
      'Inspection, damage estimation, repair and approval workflows',
      'AI-based damage detection from inspection images',
      'Estimate records built from returned damage metadata',
      'JWT authentication with role-based authorization',
    ],
    challenges: [
      {
        challenge: 'Damage data from the AI service had to fit the application’s own estimate records.',
        solution: 'Handled image submission to the API and mapped the returned damage metadata into estimate records.',
      },
      {
        challenge: 'Different users need different rights over estimates and approvals.',
        solution: 'Implemented JWT-based authentication with role-based authorization.',
      },
    ],
    results: ['Data processing speed improved by 25% by streamlining data handling across the application.'],
  },
  {
    slug: 'yard-management',
    title: 'Yard Management and Cargo Visualization',
    shortTitle: 'Yard Management',
    category: 'Yard Management',
    domain: 'Logistics, yard and storage operations',
    context: 'Envecon Software',
    featured: true,
    summary: 'Back-end services for yard storage configuration and cargo positions, with bay, row and tier validation and 2D/3D views.',
    overview:
      'Software for configuring a yard’s storage and tracking where cargo sits. My work covered .NET back-end services for storage-point and cargo-position data, placement validation and a 2D/3D view of storage layouts.',
    problem: 'Every storage slot needs a reliable address, cargo must only be placed where the rules allow, and operators need to see the layout clearly.',
    objectives: [
      'Store yard and storage configuration, including storage points and cargo positions.',
      'Validate cargo placement by bay, row and tier.',
      'Make storage layouts easier to read with 2D/3D visualization.',
    ],
    tech: ['.NET', 'RESTful APIs', 'API and database integration', '2D/3D visualization'],
    responsibilities: [
      'Programmed .NET back-end services for yard and storage configurations, covering storage-point and cargo-position data.',
      'Validated cargo placement across bay, row and tier levels.',
      'Integrated 2D/3D visualization to clarify storage layouts.',
    ],
    features: ['Storage-point and cargo-position configuration', 'Bay, row and tier placement validation', '2D/3D storage layout visualization'],
    challenges: [
      {
        challenge: 'Cargo placement has to respect the yard’s bay, row and tier structure.',
        solution: 'Validated placement at each of the three levels in the back-end services.',
      },
    ],
    results: [],
  },
  {
    slug: 'healthcare-school-erp',
    title: 'Healthcare and School ERP Modules',
    shortTitle: 'Healthcare and School ERP',
    category: 'Enterprise ERP',
    domain: 'Healthcare and education ERP',
    context: 'Sevysis Software (internship)',
    featured: false,
    summary: 'ERP module features for healthcare and school management, with CRUD APIs and validated Angular forms.',
    overview: 'ERP modules for healthcare and school management, built as part of the Sevysis development team during my internship.',
    problem: 'ERP users need to create, read, update and delete records reliably, with input checked before it reaches the database.',
    objectives: ['Build ERP module features end to end.', 'Provide tested CRUD APIs.', 'Validate user input in the UI.'],
    tech: ['ASP.NET Core Web API', 'Angular', 'Entity Framework Core', 'LINQ', 'SQL Server', 'Postman'],
    responsibilities: [
      'Developed ERP module features for healthcare and school management with ASP.NET Core and Angular.',
      'Created and tested RESTful APIs for CRUD operations on ERP records, using ASP.NET Core Web API and Postman.',
      'Engineered Angular components and reactive forms with input validation, connected to back-end APIs.',
      'Used Entity Framework Core, LINQ and SQL Server for data access.',
    ],
    features: ['CRUD APIs for ERP records', 'Angular reactive forms with validation', 'Entity Framework Core data access'],
    challenges: [],
    results: [],
  },
  {
    slug: 'erp-capstone',
    title: 'ERP Capstone Project',
    shortTitle: 'ERP Capstone',
    category: 'Enterprise ERP',
    domain: 'ERP',
    context: 'Fortune Cloud Technology training',
    featured: false,
    summary: 'ERP-based capstone project for the .NET Full-Stack Certification Program.',
    overview: 'The ERP-based capstone project that completed the .NET Full-Stack Certification Program at Fortune Cloud Technology (Jul 2024 to Jan 2025).',
    problem: 'Apply the full .NET and Angular stack from the program to one complete ERP-style application.',
    objectives: ['Build a full-stack application across API, database and UI.'],
    tech: ['C#', 'ASP.NET Core Web API', 'Entity Framework Core', 'SQL Server', 'Angular'],
    responsibilities: ['Built the ERP-based capstone project for the certification program.'],
    features: [],
    challenges: [],
    results: [],
  },
];

export const achievements: Achievement[] = [
  {
    metric: '40%',
    metricLabel: 'faster issue resolution',
    title: 'Production issue resolution',
    problem: 'Production defects spanning APIs, UI and database.',
    approach: 'Debugged cross-layer defects across RESTful APIs, Angular UI and SQL queries.',
    result: 'Average production issue resolution time reduced by 40%.',
    sourceKey: 'envecon',
  },
  {
    metric: '30%',
    metricLabel: 'faster SQL execution',
    title: 'SQL Server query optimization',
    problem: 'Query performance on 5,000+ daily transactions.',
    approach: 'Indexing, join rewrites and stored procedures.',
    result: 'Execution time cut by 30%.',
    sourceKey: 'envecon',
  },
  {
    metric: '15%',
    metricLabel: 'fewer API errors',
    title: 'Microservice reliability',
    problem: 'API errors in 2 ASP.NET Core microservices containerized with Docker.',
    approach: 'Better exception handling and logging.',
    result: 'API error rates reduced by 15%.',
    sourceKey: 'envecon',
  },
  {
    metric: '25%',
    metricLabel: 'faster data processing',
    title: 'MNR data handling',
    problem: 'Data handling across the MNR application.',
    approach: 'Streamlined data handling processes.',
    result: 'Data processing speed improved by 25%.',
    sourceKey: 'mnr',
  },
  {
    title: 'AI damage detection integration',
    problem: 'Inspection images needed to become structured damage data.',
    approach: 'Integrated an external AI-based damage detection API, handling image submission.',
    result: 'Returned damage metadata is mapped into estimate records.',
    sourceKey: 'mnr',
  },
  {
    title: 'Authentication and authorization',
    problem: 'Users need different rights in the MNR workflows.',
    approach: 'JWT-based authentication.',
    result: 'Role-based authorization in place.',
    sourceKey: 'mnr',
  },
];

export const education: Education[] = [
  {
    degree: 'B.E. in Artificial Intelligence and Data Science',
    institution: 'Savitribai Phule Pune University',
    year: '2024',
    score: 'CGPA 8.14 / 10',
  },
];

export const certifications: Certification[] = [
  { name: 'Microsoft Certified: Azure Fundamentals', issuer: 'Microsoft', code: 'AZ-900' },
];

export const trainings: Training[] = [
  {
    name: '.NET Full-Stack Certification Program',
    provider: 'Fortune Cloud Technology',
    start: 'Jul 2024',
    end: 'Jan 2025',
    description: 'Full-stack .NET program completed with an ERP-based capstone project.',
    topics: ['C#', 'ASP.NET Core Web API', 'Entity Framework Core', 'SQL Server', 'Angular'],
  },
];
