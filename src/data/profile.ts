// All site content lives here. Edit this file to update the portfolio.
export const profile = {
  name: "Sivaraju Mani",
  title: "Senior Laravel Developer",
  location: "Doha, Qatar",
  email: "leoshiva8760@gmail.com",
  github: "https://github.com/leoshiva8760",
  linkedin: "https://www.linkedin.com/in/sivaraju-mani-35a1a885/",
  rotating: ["websites", "APIs", "AI assistants", "payment flows"],
  summary:
    "I build web platforms for government and enterprise clients with Laravel and Azure, and now add AI to them.",
};

export const stats = [
  { value: 9, suffix: "+", label: "years building software" },
  { value: 4, suffix: "+", label: "years onsite in Qatar" },
  { value: 7, suffix: "", label: "payment gateways integrated" },
  { value: 9, suffix: "", label: "key projects" },
];

type AiWork = { name: string; tag: string; text: string; stack: string[]; inside?: string[]; video?: string; poster?: string };

export const aiWork: AiWork[] = [
  {
    name: "Sanad AI, bilingual support assistant",
    video: "/sanad.webm",
    poster: "/shots/sanad.jpg",
    tag: "Laravel + Foundry",
    text: "Answers in Arabic and English from documents with citations, says when it doesn't know, and needs staff approval before any payment link. Demo with a made-up club.",
    stack: ["Laravel 13", "Microsoft Foundry", "RAG", "Tool calling", "SkipCash package"],
    inside: ["25 of 25 on a small hand-written test set", "Payment amount comes from the order, not the model", "Code at github.com/leoshiva8760/sanad-ai"],
  },
  {
    name: "AI call-centre assistant, admin platform",
    tag: "Client work",
    text: "Contributed to the back office of a chatbot: knowledge-base documents, analytics, review of unanswered questions and access control.",
    stack: ["Laravel 12", "Vue 3", "Cosmos DB", "Blob Storage"],
  },
  {
    name: "Source-grounded chat",
    video: "/demo.webm",
    poster: "/shots/demo.jpg",
    tag: "Azure AI",
    text: "A chat where the model picks what to look up and the code builds the answer only from source records, so unsupported facts are refused.",
    stack: ["Python", "Azure Functions", "Microsoft Foundry", "Managed identity", "Azure DevOps Pipelines"],
    inside: ["Foundry project endpoint with a deployed model, no API key in code", "Build and deploy pipeline; only the main branch reaches production", "Telemetry and a model performance dashboard"],
  },
  {
    name: "Foundry agents",
    tag: "Learning lab",
    text: "Practice agents built in Microsoft Foundry: an IT help desk agent and a web search agent.",
    stack: ["Microsoft Foundry", "Agents", "gpt-5.4"],
  },
  {
    name: "Sales assistant agent",
    tag: "Laravel AI",
    text: "A product chat that looks up price, description and stock, with failover between AI providers.",
    stack: ["Laravel 13", "OpenAI", "DeepSeek", "Gemini"],
  },
  {
    name: "AI-assisted development",
    tag: "Daily practice",
    text: "I use Claude and Cursor to ship faster, and write reusable skills for security hardening, responsive testing and test repair.",
    stack: ["Claude Code", "Cursor"],
  },
];

// The animated example in the AI section.
export const chatDemo = [
  { from: "user", text: "Is the blue backpack in stock?" },
  { from: "step", text: "Agent looks up the product database" },
  { from: "bot", text: "Yes. I found it, with its price and stock count." },
];

type Project = {
  name: string;
  client: string;
  text: string;
  featured?: boolean;
  image?: string;
  link?: string;
  stack?: string[];
  inside?: string[];
};

export const projects: Project[] = [
  {
    name: "Qatar Football Association", client: "Qatar Football Association", featured: true,
    text: "Official website with QMet integration and a dynamic admin page builder.",
    image: "/shots/qfa.jpg", link: "https://www.qfa.qa/en",
    stack: ["Laravel 11", "PHP 8.2", "Tailwind", "Alpine.js", "MySQL", "MongoDB", "Redis", "Horizon", "Azure Blob", "Docker", "nginx"],
    inside: ["Scheduled match, ranking and referee updates", "Queued news import and match jobs", "Tender and supplier registration, synced to Dynamics", "Roles, two-factor login and audit trail"],
  },
  {
    name: "QWeather", client: "Qatar Meteorology Department", featured: true,
    text: "Backend for weather monitoring and live warnings on QMet data.",
    stack: ["Laravel 12", "Vue 3", "Redis", "Cosmos DB", "Azure Blob", "Firebase", "Google Translate", "Docker"],
    inside: ["Scheduled updates for current, marine, tide, radar and UV data", "Weather warning push notifications", "Queued news and notification jobs", "Admin panel and mobile APIs"],
  },
  {
    name: "Qatar Sports for All", client: "Sports and community platform", featured: true,
    text: "Bookings, events and ticketing, with a newer version on Laravel 13.",
    stack: ["Laravel 13", "PHP 8.4", "Vue 3", "Vuetify", "Pinia", "MongoDB", "Redis", "Horizon", "Passport", "Microsoft Graph", "Firebase"],
    inside: ["Venue and summer programme booking", "Event tickets and payments", "OTP, SMS and push notifications", "Microsoft Entra sign-in and calendar sync"],
  },
  {
    name: "BilAraby", client: "Events and summit platform", featured: true,
    text: "Speakers, sessions, event registration and video content in Arabic and English.",
    image: "/shots/bilaraby.jpg", link: "https://bilaraby.qa/en",
    stack: ["Laravel 11", "PHP 8.2", "Tailwind", "Alpine.js", "Redis", "Azure Blob", "Playwright", "Docker"],
    inside: ["YouTube video and chapter sync", "Large file uploads in chunks", "Image conversion and repair tools", "Newsletter, secure headers and content security policy"],
  },
  {
    name: "Bsporty", client: "Sports booking platform", featured: true,
    text: "Court booking, matches and shop, with a mobile API.",
    image: "/shots/bsporty.jpg", link: "https://bsporty.qa/",
    stack: ["Laravel", "REST API", "SkipCash"],
    inside: ["Court and class booking", "Online payments", "API for the mobile app"],
  },
  {
    name: "Hasanat", client: "Charity donation platform", featured: true,
    text: "Online and mobile-billing donations with recurring payments.",
    stack: ["Laravel 5.2", "PHP", "MySQL", "CyberSource", "QPay", "Apple Pay"],
    inside: ["QNB, QPay and Apple Pay checkout", "Vodafone and Timwe mobile billing", "Scheduled recurring charges and status checks", "Reconciliation and SMS receipts"],
  },
  {
    name: "Laravel SkipCash", client: "Open-source package", featured: true,
    text: "My Laravel package for SkipCash payments: create, check and refund, with a safe webhook. Tested with fake responses, not yet on the SkipCash sandbox.",
    link: "https://github.com/leoshiva8760/laravel-skipcash",
    stack: ["Laravel 11–13", "PHP 8.2+", "PHPUnit", "GitHub Actions"],
    inside: ["HMAC-SHA256 signed requests", "Webhook re-checks the payment with SkipCash", "Automated tests on PHP 8.3 and 8.4"],
  },
  { name: "SidePlayR", client: "USA client", text: "Gaming backend for players, purchases, banking and inventory." },
  { name: "Its Your Skills", client: "Job portal", text: "Skill and job matching with Google Maps." },
];

export const experience = [
  {
    role: "Senior Laravel Developer",
    company: "Applab, Qatar (permanent)",
    period: "Jul 2026 – Present",
    points: [
      "Moved to Qatar permanently and joined Applab, building web platforms with Laravel and Azure.",
      "Adding AI: chatbot back office, Microsoft Foundry models and Azure delivery pipelines.",
    ],
  },
  {
    role: "Senior Laravel Developer (from Mar 2025)",
    company: "AppStation, India (onsite at Applab, Qatar from Oct 2022)",
    period: "Dec 2020 – Jun 2026",
    points: [
      "Delivered government and enterprise platforms including QFA, QWeather and Bsporty.",
      "Built Laravel REST APIs with Swagger documentation and API security.",
      "Ran CI/CD to Azure App Service with Docker, plus Redis queues and scheduled jobs.",
    ],
  },
  {
    role: "Software Developer",
    company: "Tranxit Technology",
    period: "Jan 2019 – Jul 2020",
    points: ["Built the backend of a bingo game: transactions, users and reporting."],
  },
  {
    role: "Junior Developer",
    company: "3D Talent Services",
    period: "Sep 2016 – Sep 2018",
    points: ["Built a job platform with profiles, job matching and notifications."],
  },
];

export const skills = [
  { group: "Backend", items: ["PHP 7–8.4", "Laravel 7–13", "REST APIs", "OpenAPI", "Queues"] },
  { group: "Frontend", items: ["JavaScript", "Vue.js", "React (basic)", "HTML5", "CSS3"] },
  { group: "Data", items: ["MySQL", "PostgreSQL", "MongoDB", "Cosmos DB", "Azure Blob", "Redis"] },
  { group: "Cloud and DevOps", items: ["Azure App Service", "Azure Functions", "Azure DevOps Pipelines", "Managed identity", "Docker", "APIM", "WAF", "nginx"] },
  { group: "Payments", items: ["QNB", "Vodafone", "Ooredoo", "Apple Pay", "SkipCash", "QPay", "MPGS"] },
  { group: "AI", items: ["Claude", "Cursor", "Microsoft Foundry", "Foundry agents", "Laravel AI agents"] },
];

export const education = "B.E. Computer Science and Engineering, Knowledge Institute of Technology, 2012 – 2016";
