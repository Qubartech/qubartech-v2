const faqList = [
  {
    id: 1,
    question: "What AI solutions and services does Qubartech build?",
    answer: `At Qubartech, we specialize in end-to-end Enterprise AI Engineering. Our core competencies include Autonomous AI Multi-Agent Systems (LangGraph, CrewAI), Zero-Hallucination Enterprise RAG over private corporate knowledge bases, Custom LLM Fine-Tuning (Llama 3.3, DeepSeek, Mistral), Computer Vision & Document OCR Extraction (IDP), Predictive Machine Learning, and Full-Stack AI-Native Web & Mobile SaaS applications.`,
  },
  {
    id: 2,
    question: "How do you protect our proprietary data and prevent AI training leakage?",
    answer: `Data security and confidentiality are our highest priorities. We architect strictly isolated, zero-data-retention AI pipelines. When using commercial models (like OpenAI, Anthropic, or Gemini), we enforce enterprise zero-retention API policies where your data is never used for training. For sensitive healthcare (HIPAA), financial, or defense workflows, we deploy self-hosted open-weight models (Llama 3, DeepSeek) inside your private cloud VPC (AWS, GCP, or Azure) or air-gapped on-premise servers.`,
  },
  {
    id: 3,
    question: "How long does it take to launch an AI solution from concept to production?",
    answer: `We follow rapid agile sprints. An AI Proof of Concept (PoC) or custom MVP typically ships within 3 to 4 weeks. Full-scale enterprise multi-agent platforms and private fine-tuned systems are delivered and hardened for production in 6 to 10 weeks, complete with automated evals, observability, CI/CD, and SOC2-compliant access controls.`,
  },
  {
    id: 4,
    question: "What is your engagement and pricing model for AI projects?",
    answer: `We offer transparent, milestone-driven pricing models: (1) Fixed-Price AI MVP Sprints for defined deliverables, (2) Dedicated AI Engineering Pods (Senior AI/ML Architects, Python backend engineers, and Full-Stack developers embedded with your team), and (3) Long-term SLA support and continuous model optimization. You can use our interactive AI ROI Calculator on this page for instant estimates.`,
  },
  {
    id: 5,
    question: "Do you offer post-launch AI monitoring, evaluation, and fine-tuning?",
    answer: `Yes! AI models require active observability. We integrate comprehensive telemetry, token usage tracking, latency monitoring, and automated hallucination/eval pipelines (using tools like LangSmith, Arize, and custom eval suites) to ensure your AI maintains 99%+ accuracy as your data evolves.`,
  },
];

export default faqList;
