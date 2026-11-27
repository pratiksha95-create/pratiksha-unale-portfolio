const SKILLS_DATA = [
  {
    category: "genai",
    title: "Agentic AI & LLMs",
    items: [
      "LangChain",
      "LangGraph",
      "LlamaIndex",
      "Retrieval-Augmented Generation (RAG)",
      "Multimodal RAG",
      "Ragas Evaluation",
      "Prompt Engineering",
      "LLM Fine-Tuning",
      "Prompt Tuning",
      "ReAct / Plan-and-Execute / Reflection",
      "Multi-Agent Orchestration",
      "Model Context Protocol (MCP)",
      "OpenAI API",
      "Gemini 2.5 Pro",
      "DeepSeek",
      "LLAMA",
      "Hugging Face Transformers",
      "Milvus",
      "FAISS",
      "Pinecone",
      "Chroma",
      "Semantic Search",
      "Unstructured"
    ]
  },
  {
    category: "ml",
    title: "Machine Learning",
    items: [
      "PySpark",
      "scikit-learn",
      "Pandas",
      "NumPy",
      "PyTorch",
      "Decision Trees",
      "Linear & Logistic Regression",
      "Classification & Clustering",
      "Ensemble Models (Bagging, Boosting)",
      "Random Forest",
      "Feature Engineering",
      "Predictive Maintenance",
      "Dimensionality Reduction (PCA, t-SNE)"
    ]
  },
  {
    category: "dl",
    title: "Deep Learning & NLP",
    items: [
      "TensorFlow",
      "Keras",
      "BERT",
      "Transformers",
      "Attention Models",
      "LSTMs",
      "RNNs",
      "Encoder-Decoder Models",
      "Word Embeddings",
      "Tokenization & Stemming",
      "Lemmatization",
      "NLTK"
    ]
  },
  {
    category: "cloud",
    title: "Cloud & MLOps",
    items: [
      "AWS S3",
      "AWS EC2",
      "AWS SageMaker",
      "GCP BigQuery",
      "GCP Vertex AI",
      "Docker",
      "Kubernetes",
      "CI/CD Pipelines",
      "GitLab",
      "Model Deployment",
      "Monitoring & Automation",
      "Versioning & Reproducibility"
    ]
  },
  {
    category: "data",
    title: "Programming, Data & Tools",
    items: [
      "Python",
      "SQL",
      "RDBMS",
      "Data Processing & Cleaning",
      "Data Analytics & Mining",
      "Feature Store Management",
      "MSTR Dashboard",
      "Agile",
      "JIRA"
    ]
  }
];

const ARCHITECTURES = {
  ibm: {
    kicker: "IBM · Sept 2024 – Present",
    title: "Healthcare Document Intelligence — Multimodal RAG",
    summary:
      "End-to-end Multimodal RAG pipeline for natural-language search and Q&A across clinical notes, lab reports, discharge summaries, and tabular medical records.",
    steps: [
      {
        stage: "1. Document Parsing & Large-Context Chunking",
        detail: "Ingested semi-structured healthcare PDFs, clinical notes, and tables using Unstructured with large-context chunking."
      },
      {
        stage: "2. Embedding & Multi-Vector Indexing",
        detail: "Generated dense embeddings with OpenAI text-embedding-3-large and indexed clinical text + tabular medical data in Milvus."
      },
      {
        stage: "3. Multi-Vector Retrieval, Reranking & Generation",
        detail: "Evaluated reranking strategies alongside DeepSeek and Gemini 2.5 Pro to optimize retrieval quality, accuracy, and latency."
      },
      {
        stage: "4. Systematic Evaluation with Ragas",
        detail: "Measured context relevancy, context recall, faithfulness, and answer relevancy to ensure grounded responses and reduce manual review effort."
      }
    ]
  },
  forescout: {
    kicker: "Forescout Pvt. Ltd · Feb 2023 – Jun 2024",
    title: "Critical Notification Detection — Cybersecurity NLP & LSTM",
    summary:
      "Automated cybersecurity log classification pipeline identifying high-risk critical events from large volumes of system and application logs.",
    steps: [
      {
        stage: "1. Log Ingestion & Normalization",
        detail: "Built an end-to-end preprocessing pipeline for log collection, cleaning, normalization, transformation, and labeling."
      },
      {
        stage: "2. NLP Feature Extraction",
        detail: "Applied tokenization, stemming, lemmatization, vectorization, and text embeddings to extract patterns from complex log messages."
      },
      {
        stage: "3. Deep Learning & ML Modeling",
        detail: "Trained and evaluated LSTM-based deep learning models alongside traditional ML classifiers."
      },
      {
        stage: "4. Recall-Focused Evaluation & Alert Prioritization",
        detail: "Evaluated precision, recall, F1-score, and confusion matrix with emphasis on maximizing recall for business-critical alerts."
      }
    ]
  },
  foray: {
    kicker: "Foray Software Pvt. Ltd · Nov 2021 – Nov 2022",
    title: "Boarding House Price Prediction — Predictive ML",
    summary:
      "Structured machine learning pipeline for estimating boarding house prices using feature engineering and regression/ensemble models.",
    steps: [
      {
        stage: "1. Data Cleaning & EDA",
        detail: "Handled missing values, outliers, and exploratory statistical analysis across property and location features."
      },
      {
        stage: "2. Feature Engineering",
        detail: "Transformed raw property attributes into structured predictive features."
      },
      {
        stage: "3. Model Training & Benchmarking",
        detail: "Trained and compared regression and ensemble models (Random Forest, Bagging/Boosting) for pricing accuracy."
      }
    ]
  }
};

// Theme toggle
const themeBtn = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  themeIcon.textContent = next === "dark" ? "☀️" : "🌙";
});

// Skills rendering & filtering
const skillsGrid = document.getElementById("skills-grid");
const skillSearch = document.getElementById("skill-search");
const filterTabs = document.querySelectorAll(".filter-tab");
let activeCategory = "all";

function renderSkills() {
  const query = skillSearch.value.trim().toLowerCase();
  const groups = SKILLS_DATA.filter(
    (g) => activeCategory === "all" || g.category === activeCategory
  );

  skillsGrid.innerHTML = "";
  groups.forEach((group) => {
    const matched = group.items.filter((item) =>
      item.toLowerCase().includes(query)
    );
    if (!matched.length) return;

    const card = document.createElement("article");
    card.className = "skill-group";
    card.innerHTML = `
      <h3>${group.title}</h3>
      <div class="skill-items">
        ${matched.map((s) => `<span class="skill-chip">${s}</span>`).join("")}
      </div>
    `;
    skillsGrid.appendChild(card);
  });

  if (!skillsGrid.children.length) {
    skillsGrid.innerHTML = `<p style="color: var(--text-muted);">No matching skills found for "${skillSearch.value}".</p>`;
  }
}

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    filterTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    activeCategory = tab.dataset.category;
    renderSkills();
  });
});

skillSearch.addEventListener("input", renderSkills);
renderSkills();

// Architecture Modal
const modal = document.getElementById("arch-modal");
const modalKicker = document.getElementById("modal-kicker");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");

document.querySelectorAll(".arch-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const data = ARCHITECTURES[btn.dataset.project];
    if (!data) return;
    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = `
      <p style="color: var(--text-muted); margin-top: 0;">${data.summary}</p>
      <div class="pipeline-steps">
        ${data.steps
          .map(
            (st) => `
          <div class="pipeline-step">
            <strong>${st.stage}</strong>
            <span>${st.detail}</span>
          </div>`
          )
          .join("")}
      </div>
    `;
    modal.hidden = false;
  });
});

modal.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", () => {
    modal.hidden = true;
  });
});

// Copy to clipboard + toast
const toast = document.getElementById("toast");
function showToast(msg) {
  toast.textContent = msg;
  toast.hidden = false;
  setTimeout(() => {
    toast.hidden = true;
  }, 2200);
}

document.querySelectorAll(".copy-trigger").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      showToast(`Copied: ${value}`);
    } catch {
      showToast(value);
    }
  });
});

// Grounded AI Profile Assistant
const aiDrawer = document.getElementById("ai-drawer");
const aiMessages = document.getElementById("ai-messages");
const aiForm = document.getElementById("ai-form");
const aiInput = document.getElementById("ai-input");

function openAiDrawer() {
  aiDrawer.hidden = false;
  aiInput.focus();
}

document.getElementById("open-ai-btn").addEventListener("click", openAiDrawer);
document.getElementById("hero-ai-btn").addEventListener("click", openAiDrawer);
document.getElementById("close-ai-btn").addEventListener("click", () => {
  aiDrawer.hidden = true;
});

function answerProfileQuestion(q) {
  const text = q.toLowerCase();
  if (text.includes("ibm") || text.includes("rag") || text.includes("healthcare") || text.includes("milvus")) {
    return "At IBM (Sept 2024 – Present), Pratiksha designed an end-to-end Multimodal RAG solution for healthcare document intelligence. She used Unstructured for parsing & large-context chunking, OpenAI text-embedding-3-large, Milvus for multi-vector retrieval, evaluated reranking with DeepSeek and Gemini 2.5 Pro, and measured quality using Ragas.";
  }
  if (text.includes("ragas") || text.includes("eval")) {
    return "She implemented systematic RAG evaluation using Ragas across four metrics: context relevancy, context recall, faithfulness, and answer relevancy—improving groundedness while reducing manual document review effort.";
  }
  if (text.includes("agent") || text.includes("llm") || text.includes("langchain") || text.includes("langgraph")) {
    return "Her Agentic AI & LLM stack includes LangChain, LangGraph, LlamaIndex, RAG, ReAct / Plan-and-Execute / Reflection agent patterns, Multi-Agent Orchestration, Model Context Protocol (MCP), OpenAI API, Hugging Face Transformers, and vector DBs (Milvus, FAISS, Pinecone, Chroma).";
  }
  if (text.includes("forescout") || text.includes("cyber") || text.includes("lstm") || text.includes("log")) {
    return "At Forescout Pvt. Ltd (Feb 2023 – Jun 2024), she built an ML/NLP cybersecurity log classification solution using tokenization, lemmatization, text embeddings, LSTM deep learning models, and traditional ML classifiers—prioritizing high recall for critical security alerts.";
  }
  if (text.includes("foray") || text.includes("price") || text.includes("house")) {
    return "At Foray Software Pvt. Ltd (Nov 2021 – Nov 2022), she worked on Boarding House Price Prediction using Python, Pandas, feature engineering, regression, and ensemble models.";
  }
  if (text.includes("cloud") || text.includes("mlops") || text.includes("aws") || text.includes("gcp")) {
    return "Her Cloud & MLOps experience covers AWS (S3, EC2, SageMaker), GCP (BigQuery, Vertex AI), PySpark, Docker, Kubernetes, CI/CD pipelines, GitLab, model deployment, and monitoring.";
  }
  if (text.includes("education") || text.includes("degree") || text.includes("contact") || text.includes("email")) {
    return "Pratiksha holds a B.E. (First Class, Savitribai Phule Pune University) and a Diploma (First Class, Shivaji University). You can reach her at pratikshaunale74@gmail.com or +91 92710 15566.";
  }
  return "Pratiksha Unale is a Data Scientist in Pune, India with 5+ years of experience across IBM (Multimodal RAG), Forescout (Cybersecurity NLP/LSTM), and Foray Software (Predictive ML). Try asking about her IBM RAG pipeline, Ragas evaluation, Agentic AI stack, or Forescout project!";
}

function appendMessage(text, role) {
  const div = document.createElement("div");
  div.className = `ai-msg ${role}`;
  div.textContent = text;
  aiMessages.appendChild(div);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

aiForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = aiInput.value.trim();
  if (!q) return;
  appendMessage(q, "user");
  aiInput.value = "";
  setTimeout(() => {
    appendMessage(answerProfileQuestion(q), "bot");
  }, 180);
});

document.querySelectorAll(".prompt-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const q = chip.dataset.q;
    appendMessage(q, "user");
    setTimeout(() => {
      appendMessage(answerProfileQuestion(q), "bot");
    }, 150);
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
