export const profile = {
  name: "Manas Ranjan Lenka",
  role: "Full Stack Software Developer",
  headline: "Building dependable software for complex business problems.",
  intro: "I build and maintain enterprise applications across the .NET stack — from APIs and data layers to user-facing portals, deployment workflows, and production support.",
  location: "Navi Mumbai, Maharashtra, India",
  email: "99manaslenka@gmail.com",
  phone: "+91 9861055264",
  linkedin: "https://www.linkedin.com/in/manas-ranjan-lenka-654740227",
  experience: "5+",
  resume: "/Manas_Ranjan_Lenka_Resume.pdf"
};

export const skillGroups = [
  { title: "Backend & architecture", items: ["C#", ".NET Core", "ASP.NET Core", "MVC", "REST APIs", "Microservices", "Worker Services", "Entity Framework"] },
  { title: "Frontend", items: ["JavaScript", "jQuery", "HTML5", "CSS3", "Angular", "Ionic"] },
  { title: "Data & messaging", items: ["Microsoft SQL Server", "RabbitMQ"] },
  { title: "DevOps & delivery", items: ["Docker", "Git", "GitHub", "Bitbucket", "GitHub Actions", "Jenkins", "ArgoCD", "Grafana"] },
  { title: "Quality & collaboration", items: ["xUnit", "Jira", "Agile / Scrum", "Code reviews"] },
  { title: "Emerging technologies", items: ["Generative AI", "Prompt Engineering", "Python (Core)"] }
];

export const responsibilities = [
  "Developed and maintained enterprise web applications using ASP.NET Core, JavaScript, jQuery, HTML, CSS, and SQL Server.",
  "Built and enhanced portal applications through feature delivery, bug fixes, and performance improvements.",
  "Developed cross-platform mobile applications using Ionic and Angular.",
  "Contributed to REST API development and microservices-based application solutions.",
  "Containerized .NET Core microservices using Docker and supported CI/CD automation.",
  "Managed source repositories, branching, code reviews, and merge activities using Git, GitHub, and Bitbucket.",
  "Supported releases across Development, QA, UAT, and Production environments.",
  "Used Grafana and ArgoCD for monitoring, deployment management, and production troubleshooting.",
  "Developed and optimized SQL Server objects, queries, stored procedures, and data access layers.",
  "Wrote unit tests using xUnit and collaborated in Agile/Scrum ceremonies.",
  "Mentored junior developers and contributed to technical design discussions and production issue resolution."
];

export const projects = [
  {
    title: "Enterprise insurance platforms",
    type: "Insurance domain · Enterprise applications",
    description: "Development and maintenance of enterprise insurance solutions across Health, Life, Motor, and Reinsurance business lines.",
    contributions: ["REST APIs and business workflows", "Third-party system integrations", "Microservices and SQL Server", "Docker, CI/CD, monitoring and release support"],
    technologies: [".NET Core", "SQL Server", "Microservices", "Docker", "GitHub Actions", "ArgoCD", "Grafana"],
    clients: ["Strategic Insurance · Tanzania", "AAR Insurance · Kenya", "HSBC Insurance · Hong Kong", "Pioneer Insurance"]
  },
  {
    title: "Portal application development",
    type: "Web application · Product enhancement",
    description: "Ongoing development and support of enterprise portal applications, delivering product features, fixes, and performance improvements.",
    contributions: ["Frontend and backend feature development", "Database query and stored procedure optimization", "Cross-functional troubleshooting", "Release support across environments"],
    technologies: ["ASP.NET Core", "JavaScript", "jQuery", "HTML", "CSS", "SQL Server"]
  },
  {
    title: "Cross-platform mobile applications",
    type: "Mobile · Application development",
    description: "Development of cross-platform mobile application functionality using the Ionic Framework and Angular.",
    contributions: ["Mobile application feature development", "Frontend integration", "Collaboration with backend services"],
    technologies: ["Ionic", "Angular", "JavaScript", "REST APIs"]
  }
];

export const genAI = {
  tagline: "WHERE SOFTWARE ENGINEERING MEETS MODERN AI",
  intro: "Beyond shipping enterprise applications, I'm actively building hands-on depth in the Generative AI stack that's reshaping how software gets built — from prompting and retrieval to autonomous agents.",
  focusAreas: [
    {
      title: "Prompt Engineering",
      description: "Designing structured, context-aware prompts — few-shot examples, chain-of-thought, and system-level instructions — to get reliable, repeatable output from LLMs.",
      tags: ["System prompts", "Few-shot", "Chain-of-thought"]
    },
    {
      title: "LLM Integration",
      description: "Wiring large language models into real applications through REST APIs and SDKs, handling streaming responses, token limits, and structured output.",
      tags: ["OpenAI API", "Anthropic API", "Streaming"]
    },
    {
      title: "RAG & Vector Search",
      description: "Grounding model responses in real data using embeddings and vector search — reducing hallucination and connecting LLMs to private knowledge bases.",
      tags: ["Embeddings", "Vector DBs", "Semantic search"]
    },
    {
      title: "AI Agents & Automation",
      description: "Exploring agentic workflows that plan, call tools, and chain steps together — applying the same production-delivery mindset from enterprise systems to AI-driven ones.",
      tags: ["Tool calling", "Workflows", "LangChain"]
    }
  ]
};

export const azure = {
  tagline: "CLOUD-NATIVE DELIVERY ON MICROSOFT AZURE",
  intro: "Extending Full Stack delivery into Microsoft Azure — hosting, automating, and securing .NET applications end to end, from app hosting and serverless compute to CI/CD and observability.",
  services: [
    { title: "Azure App Service", description: "Hosting and deploying ASP.NET Core applications with managed scaling, deployment slots, and zero-downtime releases.", tags: ["App hosting", "Auto-scaling"] },
    { title: "Azure Functions", description: "Building serverless, event-driven backend processing for background jobs and lightweight service integrations.", tags: ["Serverless", "Event-driven"] },
    { title: "Azure SQL Database", description: "Designing and maintaining cloud-hosted relational databases as the data layer for enterprise applications.", tags: ["Relational data", "Cloud DB"] },
    { title: "Azure Blob Storage", description: "Storing and serving application files, documents, and media through scalable object storage.", tags: ["Object storage", "File delivery"] },
    { title: "Azure DevOps", description: "Setting up CI/CD pipelines for automated builds, testing, and deployment across environments.", tags: ["CI/CD", "Pipelines"] },
    { title: "Azure Key Vault", description: "Managing secrets, connection strings, and configuration securely, outside of application source code.", tags: ["Secrets", "Secure config"] },
    { title: "Azure Application Insights", description: "Monitoring application performance, tracking exceptions, and diagnosing production issues in near real time.", tags: ["APM", "Diagnostics"] },
    { title: "Azure API Management", description: "Exposing, securing, and versioning backend APIs consumed by web and mobile clients.", tags: ["API gateway", "Versioning"] }
  ]
};

export const aws = {
  tagline: "CLOUD INFRASTRUCTURE & DOCUMENT INTELLIGENCE ON AWS",
  intro: "Working across core AWS infrastructure and automation, with hands-on focus on integrating intelligent image and document processing into production applications.",
  core: [
    { title: "Amazon EC2", description: "Hosting and managing application workloads on configurable, scalable cloud compute instances.", tags: ["Compute", "Hosting"] },
    { title: "AWS Lambda", description: "Running serverless backend logic for event-driven processing without managing infrastructure.", tags: ["Serverless", "Event-driven"] },
    { title: "Amazon S3", description: "Storing application files, images, and documents with durable, scalable object storage.", tags: ["Object storage", "Durability"] },
    { title: "Amazon RDS", description: "Managing relational databases with automated backups, scaling, and maintenance.", tags: ["Relational data", "Managed DB"] },
    { title: "Amazon CloudWatch", description: "Monitoring application logs, metrics, and alarms across cloud infrastructure.", tags: ["Monitoring", "Alarms"] },
    { title: "AWS IAM", description: "Defining fine-grained access policies and roles for secure service-to-service communication.", tags: ["Access control", "Security"] },
    { title: "Amazon API Gateway", description: "Creating and managing RESTful APIs that front Lambda functions and backend services.", tags: ["API gateway", "REST"] },
    { title: "AWS CodeBuild / CodePipeline", description: "Automating build, test, and deployment workflows for continuous delivery.", tags: ["CI/CD", "Automation"] }
  ],
  intelligence: {
    label: "AI, IMAGE PROCESSING & DOCUMENT INTELLIGENCE",
    items: [
      { title: "Amazon Rekognition", subtitle: "FACIAL RECOGNITION", description: "Integrating facial recognition into applications for face detection, facial analysis, and image-based identification workflows.", tags: ["Face detection", "Image analysis"] },
      { title: "Amazon Textract", subtitle: "OCR & DOCUMENT INTELLIGENCE", description: "Implementing OCR to extract and process text from scanned documents, images, and PDF files.", tags: ["Text extraction", "Document parsing"] },
      { title: "AWS S3 Integration", description: "Storing and routing image and document files through S3 as part of processing pipelines.", tags: ["File pipelines", "Storage"] },
      { title: "AWS SDK Integration", description: "Integrating AWS services into backend applications through official APIs and SDKs.", tags: ["APIs", "SDKs"] }
    ]
  }
};

export const education = {
  degree: "Master of Computer Science",
  institution: "Biju Patnaik University of Technology",
  period: "2020 – 2022",
  summary: "Coursework centered on software architecture, data structures, database systems, and distributed computing — the theoretical foundation behind the production engineering work that followed.",
  highlights: ["Software Architecture & Design", "Data Structures & Algorithms", "Database Systems", "Distributed Computing"]
};

export const beyondCode = {
  intro: "Outside of delivery work, I like staying close to the craft itself — the habits, tools, and communities that quietly shape better engineers over time.",
  items: [
    {
      title: "Continuous learning",
      description: "Regularly exploring new frameworks, languages, and engineering practices to stay effective as the stack keeps evolving — Generative AI being the latest focus.",
      tags: ["Reading", "Online courses", "Experimentation"]
    },
    {
      title: "Developer tooling & craft",
      description: "Drawn to the tooling layer — CI/CD, observability, and automation — that quietly makes teams faster and systems more reliable in production.",
      tags: ["CI/CD", "Automation", "Observability"]
    },
    {
      title: "Open source & community",
      description: "Following open-source projects and developer communities to see how other engineers reason about and solve real, production-grade problems.",
      tags: ["GitHub", "Tech communities", "Code reading"]
    }
  ]
};
