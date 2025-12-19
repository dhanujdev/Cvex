\documentclass[11pt, a4paper]{article}

% ---------- Packages ----------
\usepackage[margin=0.5in]{geometry}
\usepackage{enumitem}
\usepackage[hidelinks]{hyperref}
\usepackage{titlesec}
\usepackage{xcolor}
\usepackage{fontawesome5}
\usepackage{setspace}

\renewcommand{\familydefault}{\sfdefault}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\setstretch{0.95}

% ---------- Section formatting ----------
\titleformat{\section}
  {\large\bfseries\color{black}}
  {}{0em}{}[\titlerule]

\titlespacing*{\section}{0pt}{6pt}{4pt}
\setlist[itemize]{leftmargin=1.2em, itemsep=2pt, topsep=2pt}

% ---------- Document ----------
\begin{document}

% ---------- Header ----------
\begin{center}
    {\Huge \textbf{Dhanuj Gumpella}} \\[-2pt]
    \textcolor{gray}{Fullstack Engineer — AI Platforms \& Developer Tools} \\[4pt]
    \faEnvelope\ \href{mailto:dhanujsportfolio@gmail.com}{dhanujsportfolio@gmail.com}
    \quad
    \faPhone\ 551-253-8297
    \quad
    \faMapMarker*\ Brooklyn, NY \\[2pt]
    \faLinkedin\ \href{https://www.linkedin.com/in/dhanujdev}{linkedin.com/in/dhanujdev}
    \quad
    \faGithub\ \href{https://github.com/dhanujdev}{github.com/dhanujdev}
\end{center}

% ---------- Summary ----------
\section*{Summary}
Fullstack Software Engineer with \textbf{3+ years} of experience building \textbf{developer-facing platform products}, data-intensive APIs, and production AI systems. Strong background in \textbf{Python/FastAPI} backends and \textbf{React + TypeScript} frontends, backed by \textbf{PostgreSQL} and cloud-native infrastructure. Hands-on experience shipping \textbf{LLM/RAG applications} using \textbf{LangChain/LangGraph}, improving reliability, performance, and iteration velocity. Known for strong ownership, clean and well-tested code, and close collaboration with product, design, and end users.

% ---------- Skills ----------
\section*{Technical Skills}
\begin{itemize}
  \item \textbf{Backend:} Python, FastAPI, REST APIs, async processing, OAuth2/JWT, background jobs
  \item \textbf{Frontend:} React, Next.js, TypeScript, JavaScript, dashboard and internal tooling UIs
  \item \textbf{Data:} PostgreSQL, SQL performance tuning, pgvector, Supabase/Firebase
  \item \textbf{AI Systems:} LangChain, LangGraph, RAG architectures, transformer NLP, Azure OpenAI (GPT-4), Gemini
  \item \textbf{Platform \& Cloud:} Azure (AKS, AI Search, ML Studio, Databricks), Docker, CI/CD
  \item \textbf{Observability:} AppDynamics, metrics and latency analysis, performance optimization
  \item \textbf{Engineering:} unit testing, code reviews, documentation, Agile delivery
  \item \textbf{Security:} NIST-aligned workflows, TLS, secure API integrations, SOC 2 concepts
\end{itemize}

% ---------- Experience ----------
\section*{Experience}

\textbf{NYC Department of Social Services} \hfill \textit{New York, NY} \\
\textbf{Software Engineer — AI Platforms} \hfill \textit{Jan 2023 – Present}
\begin{itemize}
  \item Shipped and operated AI-enabled backend services supporting \textbf{8M+ NYC residents}, with a focus on reliability, secure data flows, and fast iteration.
  \item Led modernization of production infrastructure across \textbf{Azure ML, Databricks, AKS, IIS, and Active Directory}, sustaining \textbf{99.9\% uptime} while handling \textbf{100K+ daily requests}.
  \item Built a production \textbf{RAG service} using \textbf{Azure AI Search + Azure OpenAI (GPT-4)} to power internal developer and user workflows, reducing lookup latency by \textbf{60\%} and saving \textbf{500+ hours/month}.
  \item Designed automated pipelines from experimentation to \textbf{AKS deployments}, delivering secure NLP document processing that reduced end-to-end processing time by \textbf{75\%}.
  \item Improved platform performance using \textbf{AppDynamics} and custom telemetry, resolving bottlenecks and improving peak response times by \textbf{40\%}.
  \item Built Python-based security automation for patching and compliance checks, reducing manual effort by \textbf{90\%} while maintaining NIST-aligned controls.
\end{itemize}

\textbf{Go Offer Hyperlocal Pvt Ltd} \hfill \textit{India} \\
\textbf{Software Engineer} \hfill \textit{Jul 2018 – Jul 2021}
\begin{itemize}
  \item Built a \textbf{multi-tenant SaaS platform} using \textbf{React/Next.js} frontends and \textbf{Python/Node.js} backend services, backed by \textbf{PostgreSQL}.
  \item Designed and scaled \textbf{REST APIs} supporting real-time inventory synchronization across \textbf{50K+ SKUs} with \textbf{99.9\% data consistency}.
  \item Implemented ML-assisted product categorization using Computer Vision and LLM APIs, classifying \textbf{1,500+ products} with \textbf{95\% accuracy}.
  \item Built a Python-based pricing engine to analyze competitor data and generate dynamic pricing recommendations.
  \item Participated in architecture discussions, code reviews, testing, and production support.
\end{itemize}

% ---------- Projects ----------
\section*{Selected Projects}

\textbf{AI Resume Tailoring SaaS Platform} — \href{https://github.com/dhanujdev/AI-Powered-Resume-Tailor}{GitHub} \\
Built a production \textbf{RAG-backed SaaS} that indexes structured professional data in a \textbf{Supabase vector database} to generate highly relevant resume content. Integrated a Chrome extension that parses live job descriptions and auto-fills tailored outputs, reducing customization time from \textbf{30 minutes to \(\sim\)2 minutes}.

\vspace{4pt}
\textbf{YouTube Content Automation Pipeline} — \href{https://github.com/dhanujdev/ytcookhouse}{GitHub} \\
Built an agentic \textbf{FastAPI} pipeline orchestrating Drive ingestion, FFmpeg processing, metadata generation, and automated uploads via the \textbf{YouTube Data API (OAuth2)}, deployed with a simple UI for non-technical users.

\vspace{4pt}
\textbf{Enterprise Legacy Code Documentation Generator} — \href{https://github.com/dhanujdev/codedocgen-gemini}{GitHub} \\
Built a developer tool to analyze large Java codebases (100K+ LOC) and generate UML diagrams, API documentation, and security reports; packaged via Docker with TLS.

% ---------- Education ----------
\section*{Education}
\textbf{University of North Texas} — Master of Science in Computer Science \hfill \textit{Dec 2022}

\end{document}