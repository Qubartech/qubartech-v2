export async function POST(request) {
  try {
    const body = await request.json();
    const { message, conversationHistory = [] } = body;

    if (!message || typeof message !== "string") {
      return Response.json(
        { error: "A valid message string is required." },
        { status: 400 }
      );
    }

    const trimmedMsg = message.trim().toLowerCase();

    // Check for contact / lead submission intent
    const isContactIntent =
      trimmedMsg.includes("hire") ||
      trimmedMsg.includes("quote") ||
      trimmedMsg.includes("estimate") ||
      trimmedMsg.includes("call") ||
      trimmedMsg.includes("contact") ||
      trimmedMsg.includes("meeting") ||
      trimmedMsg.includes("pricing") ||
      trimmedMsg.includes("cost");

    // Dynamic response generator with high domain expertise in AI & Software Engineering
    let reply = "";
    let suggestedActions = [];
    let leadTrigger = false;

    if (
      trimmedMsg.includes("rag") ||
      trimmedMsg.includes("retrieval") ||
      trimmedMsg.includes("knowledge base") ||
      trimmedMsg.includes("internal docs")
    ) {
      reply = `**Enterprise RAG & Hybrid Knowledge Systems** are one of Qubartech's primary AI specialties! 🚀

Here is how we build zero-hallucination, secure knowledge architectures:
1. **Hybrid Retrieval**: Dense vector embeddings (OpenAI / Cohere / BAAI) + BM25 keyword search for 99.8% precision.
2. **Vector Infrastructure**: Pinecone, Qdrant, Weaviate, or PGVector with multi-tenant data isolation.
3. **Advanced Reranking & Context Compression**: Cohere Rerank + LangChain/LlamaIndex chunk refinement.
4. **Strict Security & Compliance**: Role-based access control (RBAC), private cloud deployment (AWS/GCP VPC), and zero model data training retention.

**Typical Timeline:** 3 to 6 weeks from data audit to production launch.
Would you like a custom architecture blueprint for your company's documents?`;
      suggestedActions = [
        "Request RAG Architecture Blueprint",
        "Estimate Project Cost & Timeline",
        "Book AI Strategy Session",
      ];
    } else if (
      trimmedMsg.includes("agent") ||
      trimmedMsg.includes("autonomous") ||
      trimmedMsg.includes("workflow") ||
      trimmedMsg.includes("crewai") ||
      trimmedMsg.includes("langgraph")
    ) {
      reply = `**Autonomous AI Agents & Multi-Agent Workflows** are revolutionizing business operations. At Qubartech, we design multi-agent systems that autonomously plan, execute, verify, and report complex tasks. 🤖

**Our Core Agent Capabilities:**
- **LangGraph & CrewAI Orchestration**: State machines with human-in-the-loop validation and fallback mechanisms.
- **Enterprise Tool Use**: Live API integrations with CRMs (Salesforce, HubSpot), databases (PostgreSQL, BigQuery), ERPs, and communications (Slack, Teams, Email).
- **Self-Correcting Execution**: Multi-step reasoning loops with automated unit testing and sanity verification.

**Real-world Impact:** We recently built an automated underwriting & risk evaluation agent that reduced manual review time by **82%**.

Would you like to explore how an AI Agent can automate your specific business workflows?`;
      suggestedActions = [
        "See Agent Use Cases",
        "Calculate Agent ROI",
        "Schedule 30-Min AI Discovery Call",
      ];
    } else if (
      trimmedMsg.includes("cost") ||
      trimmedMsg.includes("pricing") ||
      trimmedMsg.includes("estimate") ||
      trimmedMsg.includes("rate") ||
      trimmedMsg.includes("how much")
    ) {
      reply = `**Qubartech AI Engagement & Cost Framework** 💡

We offer transparent, milestone-driven, and highly ROI-focused pricing models:

1. **AI MVP Sprint (3-4 Weeks)**:
   - *Scope:* Proof of Concept (PoC) / Production-ready AI prototype (Custom RAG, AI Copilot, or specialized Agent).
   - *Includes:* Architecture design, model tuning, frontend UI, vector setup, and cloud deployment.
2. **Full-Scale Enterprise AI System (6-10 Weeks)**:
   - *Scope:* Production-grade multi-agent platform, fine-tuned LLMs, RBAC, high-throughput streaming, and automated pipelines.
   - *Includes:* CI/CD, SOC2/GDPR compliance hardening, monitoring, and telemetry.
3. **Dedicated AI Engineering Pod**:
   - *Scope:* Fractional or dedicated Senior AI/ML Engineers & Full-stack Developers embedded with your team.

💡 Try our interactive **AI Project ROI Calculator** on this page or book a quick 20-minute scoping call for an instant fixed-price quote!`;
      leadTrigger = true;
      suggestedActions = [
        "Open AI Project Calculator",
        "Book Free AI Discovery Call",
        "Contact AI Solutions Team",
      ];
    } else if (
      trimmedMsg.includes("fine-tun") ||
      trimmedMsg.includes("model") ||
      trimmedMsg.includes("llama") ||
      trimmedMsg.includes("deepseek") ||
      trimmedMsg.includes("mistral") ||
      trimmedMsg.includes("private ai")
    ) {
      reply = `**Custom LLM Fine-Tuning & Private Local AI** 🧠

When off-the-shelf APIs don't meet your privacy, latency, or domain accuracy requirements, we train and deploy bespoke models:

- **Open-Source Excellence**: Fine-tuning Llama 3.3, DeepSeek-V3/R1, Mistral, and specialized SLMs using LoRA / QLoRA techniques.
- **On-Premise & Private Cloud**: Self-hosted deployments using vLLM, TensorRT-LLM, and Ollama in your AWS/GCP/Azure VPC with zero external data leaks.
- **Domain Adaptation**: Specialized in Legal, Healthcare (HIPAA), Finance, and Proprietary Technical documentation.

Would you like to discuss running a private, secure AI model for your company?`;
      suggestedActions = [
        "Book Private AI Consultation",
        "Request Fine-Tuning Scoping",
        "Talk to an AI Architect",
      ];
    } else if (
      trimmedMsg.includes("vision") ||
      trimmedMsg.includes("ocr") ||
      trimmedMsg.includes("document") ||
      trimmedMsg.includes("image")
    ) {
      reply = `**Computer Vision & Multimodal AI Solutions** 👁️

We build high-speed vision pipelines that extract actionable intelligence from visual data:
- **Intelligent Document Processing (IDP)**: Automated extraction from invoices, medical records, ID cards, and handwritten documents with 99.4% accuracy.
- **Visual Defect & Quality Control**: Real-time image classification and object detection for manufacturing and retail.
- **Multimodal Video & Image Analytics**: Automated tagging, facial verification, and contextual analysis.

Would you like to see a live document extraction demo?`;
      suggestedActions = [
        "Try Live AI Sandbox",
        "Get OCR Extraction Quote",
        "Book Strategy Call",
      ];
    } else if (
      trimmedMsg.includes("hello") ||
      trimmedMsg.includes("hi") ||
      trimmedMsg.includes("hey") ||
      trimmedMsg.includes("who are you") ||
      trimmedMsg.includes("help")
    ) {
      reply = `👋 **Welcome to Qubartech AI!** I am your **AI Solutions Advisor**.

We help businesses, startups, and enterprises design, build, and deploy production-grade AI systems that generate tangible revenue and slash operational costs:

✨ **What we build for our clients:**
- 🤖 **Autonomous AI Agents & Multi-Agent Workflows**
- 🔍 **Enterprise RAG & Private Knowledge Engines**
- 🧠 **Custom LLM Fine-Tuning & Private Local Models**
- 📈 **Predictive AI & Deep Learning Systems**
- 🚀 **Full-Stack AI Web & Mobile SaaS Products**

How can I help accelerate your AI roadmap today?`;
      suggestedActions = [
        "Estimate AI Project Cost",
        "Explore Enterprise RAG",
        "Test Live AI Demos",
        "Book Free AI Discovery Call",
      ];
    } else {
      reply = `Thank you for your message! At **Qubartech**, our senior AI engineering team specializes in architecting scalable, enterprise-grade AI solutions tailored to your unique workflows. 

Whether you need **Autonomous Agents**, **Enterprise RAG**, **Custom LLMs**, or **AI-native Web/Mobile applications**, we guarantee rapid delivery (launching in 4–8 weeks) with enterprise security and measurable business ROI.

Would you like to schedule a free 30-minute AI strategy call with our lead AI architect or estimate your project's timeline and cost?`;
      suggestedActions = [
        "Book Free AI Strategy Call",
        "Calculate AI Project ROI",
        "Explore AI Services",
      ];
    }

    return Response.json({
      success: true,
      reply,
      suggestedActions,
      leadTrigger,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("AI Chat API Error:", error);
    return Response.json(
      {
        success: false,
        error: "Failed to process AI chat request.",
        reply:
          "I'm temporarily having trouble connecting to the AI brain. Please reach out directly to our team via the contact form or book a call!",
      },
      { status: 500 }
    );
  }
}
