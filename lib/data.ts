export const site = {
  name: "Abishkar Rai",
  role: "Software Engineer",
  location: "Sydney, NSW",
  email: "raiabishkar@gmail.com",
  phone: "0416 881 277",
  phoneHref: "tel:+61416881277",
  github: "https://github.com/abishkar123",
  linkedin: "https://www.linkedin.com/in/abishkar-rai",
  resume: "/assets/resume.pdf",
};

export const experience = [
  {
    role: "DevOps Engineer",
    company: "Mortgage House",
    period: "Aug 2026 to now",
    points: [
      "Moved 30+ pipelines from GitLab to GitHub Actions. Failed releases fell by 80% and manual deployment effort by 90%.",
      "Removed stored cloud credentials from those pipelines by adding OIDC federation.",
      "Added SBOM generation, Cosign signing and SonarCloud scanning to every build before release.",
      "Defined matching development, staging and production environments on Azure with Terraform.",
      "Set up Azure Monitor alerts and release holds that flag 90% of failures before users report them.",
    ],
  },
  {
    role: "Software Developer",
    company: "Mortgage House",
    period: "June 2025 to Aug 2026",
    points: [
      "Built and launched a RAG agent that gives credit assessors cited answers from 500+ policy and lender documents. It cut research time by 30%.",
      "Launched 4+ FinTech partner integrations, building each REST API in C# and ASP.NET Core.",
      "Migrated 15+ APIs to Microsoft Entra ID.",
      "Automated credit assessment for home, personal and business loans, saving 4+ hours a week.",
    ],
  },
  {
    role: "Full Stack Developer, contract",
    company: "BizVision",
    period: "Mar 2024 to June 2025",
    points: [
      "Built a FinTech interface in React, Next.js and TypeScript for 2,000+ daily users, with 25% faster page loads.",
      "Built Node.js, Express and MongoDB services handling 10,000+ requests a day, with Redis caching and rate limiting.",
      "Automated CI/CD on AWS CodePipeline, cutting deployment time by 60%.",
      "Deployed a RAG support chatbot with Gemini and AWS Lambda that deflected 10%+ of support tickets.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Rebb Teach",
    period: "Mar 2024 to Aug 2024",
    points: [
      "Shipped 5+ EdTech features in PHP, Laravel, React and MySQL, and took part in code reviews.",
      "Integrated Google Analytics for marketing and campaign analysis.",
    ],
  },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "C#"] },
  {
    group: "Frameworks",
    items: ["React", "Next.js", "Angular", "Redux", "Node.js", "ASP.NET Core (.NET 9)"],
  },
  {
    group: "APIs",
    items: ["REST API design", "Partner integrations", "OAuth 2.0", "JWT"],
  },
  {
    group: "AI",
    items: ["RAG", "Agentic workflows", "MCP", "LangChain", "Microsoft Agent Framework", "Azure Foundry", "Gemini", "Claude Code", "Codex", "GitHub Copilot"],
  },
  {
    group: "Azure",
    items: ["App Service", "AKS", "Key Vault", "Monitor", "Virtual networks", "Azure DevOps"],
  },
  {
    group: "AWS",
    items: ["Lambda", "API Gateway", "S3", "CodePipeline", "EC2", "EKS", "ECR", "VPC"],
  },
  { group: "Delivery", items: ["GitHub Actions", "Terraform", "Docker", "Kubernetes"] },
  { group: "Data", items: ["PostgreSQL", "SQL Server", "MongoDB", "Redis", "Vector databases"] },
  { group: "Testing", items: ["Jest", "React Testing Library", "NUnit"] },
];

export const education = {
  degree: "Bachelor of Information Technology (Software Development)",
  school: "Federation University Australia, Sydney",
  certifications: ["Microsoft Certified: Azure AI Fundamentals (AI-900), 2024"],
};

export const mortgageIQ = {
  live: "https://agentic-agent-mortgage-iq.vercel.app",
  code: "https://github.com/abishkar123/agentic-agent-MortgageIQ",
  decisions: [
    {
      title: "The compliance check can't be skipped",
      body: "Code sends every lending answer to a separate review step. The orchestrator doesn't get a say.",
    },
    {
      title: "One failing agent stays contained",
      body: "Each specialist sits behind a circuit breaker that opens after three failures and retries 30 seconds later.",
    },
    {
      title: "It still works without the main model",
      body: "If the orchestrator is down, a rule-based workflow classifies the enquiry and carries on.",
    },
    {
      title: "Routing is tested",
      body: "An eval harness asks known questions and checks that each one reaches the right agent and tool.",
    },
  ],
  stack: "TypeScript, Mastra, Next.js, GPT-4o for routing, Llama 3 on Groq for the specialists",
};

export const projects = [
  {
    title: "AI Video Compliance",
    description:
      "Paste a YouTube link and get a list of possible advertising-rule breaches. It reads the transcript and on-screen text, finds the relevant rules in a document index, and asks GPT-4o to audit the video against them.",
    stops: ["YouTube link", "Transcript and text", "Matching rules", "GPT-4o audit", "Report"],
    color: "var(--color-line-magenta)",
    stack: "TypeScript, Express, Azure OpenAI, Azure Video Indexer, Azure AI Search",
    links: [
      { label: "Live app", href: "https://ai-video-compliance-frontend.vercel.app" },
      { label: "Frontend code", href: "https://github.com/abishkar123/AI-Video-compliance-frontend" },
      { label: "Backend code", href: "https://github.com/abishkar123/AI-Video-compliance-backend" },
      { label: "Python version", href: "https://github.com/abishkar123/AI-Video-compliance" },
    ],
  },
  {
    title: "Resume Optimization",
    description:
      "Upload a resume, name the role you want, and get a rewritten version that suits applicant tracking systems.",
    stops: ["Resume upload", "Text extraction", "Gemini rewrite", "New resume"],
    color: "var(--color-line-green)",
    stack: "React, TypeScript, Node.js, LangChain, Gemini, AWS S3, Firebase",
    links: [
      { label: "Live app", href: "https://resume-optimizaton-client.vercel.app" },
      { label: "Frontend code", href: "https://github.com/abishkar123/resume-optimizaton-client" },
      { label: "API code", href: "https://github.com/abishkar123/Resume-optimization-api" },
    ],
  },
  {
    title: "Image to Text",
    description: "Upload an image, ask a question about it, and get the answer as text.",
    stops: ["Image and question", "Gemini", "Text"],
    color: "var(--color-line-blue)",
    stack: "JavaScript, Express, Gemini",
    links: [
      { label: "Live app", href: "https://image-text-ai.vercel.app" },
      { label: "Frontend code", href: "https://github.com/abishkar123/-Image-Text-AI" },
      { label: "API code", href: "https://github.com/abishkar123/image-to-text.ai-api" },
    ],
  },
];

export const dsaRepo = "https://github.com/abishkar123/DSA-solutions";
