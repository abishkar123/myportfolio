export const site = {
  name: "Abishkar Rai",
  role: "Software Engineer",
  location: "Sydney, NSW",
  email: "raiabishkar0.5@gmail.com",
  phone: "0416 881 277",
  phoneHref: "tel:+61416881277",
  github: "https://github.com/abishkar123",
  linkedin: "https://www.linkedin.com/in/abishkar-rai",
  resume: "/assets/resume.pdf",
};

export const experience = [
  {
    role: "Software Engineer",
    company: "Mortgage House",
    location: "Sydney, NSW",
    period: "Now",
    points: [
      "Building full-stack and cloud applications with TypeScript and C#.",
      "Developing AI-assisted features and automating CI/CD pipelines with GitHub Actions.",
      "Deploying and operating services on Azure and Vercel.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "BizVision",
    location: "Sydney, NSW",
    period: "Sep 2023 to 2025",
    points: [
      "Built responsive real estate UIs with TypeScript, React, Next.js, Redux, and Tailwind CSS.",
      "Optimized Node.js/Express REST APIs handling thousands of daily requests with pagination, caching, and rate limiting, secured with JWT and OAuth.",
      "Created an AI-powered customer service agent with LangChain, AWS, vector DB, and Gemini LLMs.",
      "Deployed apps on AWS (S3, Lambda, Elastic Beanstalk, CodePipeline, IAM) with CI/CD.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Rebb Teach",
    location: "Sydney, NSW",
    period: "Mar 2023 to Aug 2023",
    points: [
      "Delivered EdTech features using PHP, Laravel, React, and MySQL to enhance platform usability.",
      "Participated in the full SDLC from planning through testing and deployment.",
      "Integrated Google Analytics for data-driven marketing and campaign analysis.",
    ],
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "C#", "Python", "HTML", "CSS and Sass"],
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Redux", "Tailwind CSS", "React Bootstrap"],
  },
  {
    group: "Backend and AI",
    items: ["Node.js", "Express", "RESTful APIs", "LangChain", "RAG", "AI Agents", "API Gateway"],
  },
  {
    group: "Databases",
    items: ["MongoDB", "MySQL", "Redis", "Firebase", "Vector DBs"],
  },
  {
    group: "Cloud and DevOps",
    items: ["AWS (S3, Lambda, IAM)", "Azure", "Docker", "CodePipeline", "GitHub Actions", "Vercel"],
  },
  {
    group: "Testing and tools",
    items: ["Jest", "React Testing Library", "Git", "Webpack"],
  },
  {
    group: "AI coding tools",
    items: ["Claude Code", "Copilot", "Codex", "Cursor"],
  },
];

export const education = {
  degree: "Bachelor of IT, Software Development",
  school: "Federation University, Sydney",
  certifications: [
    "Microsoft: Generative AI",
    "AWS: Creating a serverless app using React",
    "AWS: Building dynamic websites using Lambda",
  ],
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
