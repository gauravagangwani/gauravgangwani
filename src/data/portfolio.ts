export interface SkillItem {
  name: string;
  evidenceLabel: string;
  evidenceUrl: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: SkillItem[];
}

export type PRStatus = "open" | "closed" | "merged";

export interface PullRequestContribution {
  prNumber: number;
  taskId: string;
  title: string;
  module: string;
  status: PRStatus;
  url: string;
  branch: string;
  createdAt: string;
  additions: number;
  deletions: number;
  changedFilesCount: number;
  filesModified: string[];
  problemAddressed: string;
  codeModifications: string;
  technicalRationale: string;
  supersededByPr?: number;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  overview: string;
  problemStatement: {
    problem: string;
    whoExperiencesIt: string;
    whyItMatters: string;
    priorLimitations: string;
  };
  solutionArchitecture: {
    howItWorks: string;
    mainComponents: string[];
    dataFlow: string;
    technicalDecisions: string;
  };
  techStack: string[];
  individualContribution: string;
  verifiedOutcomes: string[];
  links: {
    github: string;
    readme?: string;
    liveDemo?: string;
    keyCodeFile: { label: string; url: string };
  };
}

export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  startDate?: string;
  currentYear?: string;
  expectedGraduation: string;
  focus: string;
  sourceNote: string;
}

export interface AchievementEntry {
  title: string;
  issuer: string;
  date: string;
  category: "Certification" | "Competition" | "Academic" | "Leadership";
  description: string;
  verificationUrl?: string;
  verificationNote?: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Gaurav Gangwani",
    headline: "B.Tech CS & AI Student · Full-Stack & Edge AI Builder",
    location: "India",
    email: "gaurav.gangwani15@gmail.com",
    githubUsername: "gauravagangwani",
    githubUrl: "https://github.com/gauravagangwani",
    linkedinUrl: "https://www.linkedin.com/in/gauravagangwani/",
    saiForkUrl: "https://github.com/gauravagangwani/edgeai-for-beginners",
    saiUpstreamUrl: "https://github.com/S-AI-Projects/edgeai-for-beginners",
    aboutMeParagraphs: [
      "I am a first-year B.Tech student in Computer Science and Artificial Intelligence at Newton School of Technology (2026–2030), building on a Senior Secondary (Class XII) foundation in Physics, Chemistry, Mathematics, and Artificial Intelligence from Krishna Public School, Raipur (May 2026).",
      "My technical work focuses on edge AI engineering, browser-native language model tooling, and full-stack web applications using Python, TypeScript, React, Next.js, SvelteKit, and Supabase.",
      "During my July 2026 Software Development Internship at Aeternik Consultancy & Technologies Pvt. Ltd., I built an AI-powered dual-side visiting card generator in SvelteKit 5 with drag-and-drop alignment guides, and I have since authored 16 pull requests (Tasks R04-T051 through R04-T060) contributing runnable Python labs and invariant checks to the S&AI Edge AI for Beginners repository.",
      "My objective is to secure software engineering and applied AI internships where I can ship reliable, verifiable systems that connect machine learning fundamentals with practical user-facing products.",
    ],
  },

  experience: [
    {
      role: "Software Development Intern",
      organization: "Aeternik Consultancy & Technologies Pvt. Ltd.",
      period: "Jul 2026 – Jul 2026",
      highlights: [
        "Built a dynamic, AI-powered visiting card generation system for Tapoff using SvelteKit 5, integrating AI to auto-generate card layouts and content.",
        "Implemented drag-and-drop card positioning with smart alignment guides for precise user customization.",
        "Developed dual-side card export functionality and integrated the feature with Tapoff's existing core architecture within a 1-month sprint.",
      ],
    },
    {
      role: "President – ATL Innovation Club (Atal Tinkering Lab), Tech & Planning Head",
      organization: "Krishna Public School, Raipur",
      period: "2023 – 2025",
      highlights: [
        "Organised Explora, a school–state level robotics competition, serving as Head of Management overseeing logistics, participant coordination, and execution.",
        "Drove sponsor acquisition for Startup Fest — approached 30+ companies and retail stores with targeted pitch decks, closing 7–8 partnerships and raising ₹3.5L in cash and in-kind sponsorships (~25% conversion rate).",
      ],
    },
    {
      role: "President – Business Club, Tech & Planning Head",
      organization: "Krishna Public School, Raipur",
      period: "2023 – 2025",
      highlights: [
        "Managed the technology and planning vertical across a full academic year, delegating tasks across a 4-member leadership team.",
        "Designed and executed business-focused events, workshops, and competitions engaging 100+ student members.",
      ],
    },
  ],

  skillCategories: [
    {
      category: "Programming Languages",
      description: "Core languages used across Edge AI labs, web applications, and database schemas.",
      skills: [
        {
          name: "Python",
          evidenceLabel: "EdgeAI PR #116 (R04-T060)",
          evidenceUrl: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/116",
        },
        {
          name: "TypeScript",
          evidenceLabel: "LLM-in-depth (src/engine.ts)",
          evidenceUrl: "https://github.com/gauravagangwani/LLM-in-depth/blob/main/src/engine.ts",
        },
        {
          name: "JavaScript (ES Modules)",
          evidenceLabel: "Perplexity Explorer",
          evidenceUrl: "https://github.com/gauravagangwani/Perplexity-Explorer11/blob/main/index.html",
        },
        {
          name: "SQL (PostgreSQL)",
          evidenceLabel: "Inventory-project- (schema.sql)",
          evidenceUrl: "https://github.com/gauravagangwani/Inventory-project-/blob/main/schema.sql",
        },
        {
          name: "HTML5 & CSS3",
          evidenceLabel: "Perplexity-Explorer11",
          evidenceUrl: "https://github.com/gauravagangwani/Perplexity-Explorer11",
        },
      ],
    },
    {
      category: "Frameworks & Libraries",
      description: "Frontend and UI frameworks substantiated by deployed repositories and internship work.",
      skills: [
        {
          name: "React 19",
          evidenceLabel: "LLM-in-depth (package.json)",
          evidenceUrl: "https://github.com/gauravagangwani/LLM-in-depth/blob/main/package.json",
        },
        {
          name: "Vite",
          evidenceLabel: "LLM-in-depth (README.md)",
          evidenceUrl: "https://github.com/gauravagangwani/LLM-in-depth/blob/main/README.md",
        },
        {
          name: "Transformers.js (v3)",
          evidenceLabel: "Perplexity-Explorer11 (index.html)",
          evidenceUrl: "https://github.com/gauravagangwani/Perplexity-Explorer11/blob/main/README.md",
        },
        {
          name: "SvelteKit 5",
          evidenceLabel: "Aeternik Internship (Tapoff)",
          evidenceUrl: "https://github.com/gauravagangwani",
        },
        {
          name: "Tailwind CSS",
          evidenceLabel: "own-project1 & Portfolio",
          evidenceUrl: "https://github.com/gauravagangwani/own-project1",
        },
      ],
    },
    {
      category: "AI & Edge Computing",
      description: "Applied AI, quantization, preflight validation, and browser-side LLM inference.",
      skills: [
        {
          name: "Symmetric Int8 Quantization",
          evidenceLabel: "EdgeAI PR #87 (R04-T053)",
          evidenceUrl: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/87",
        },
        {
          name: "Tokenization & Attention Math",
          evidenceLabel: "LLM-in-depth (src/engine.ts)",
          evidenceUrl: "https://github.com/gauravagangwani/LLM-in-depth/blob/main/src/engine.ts",
        },
        {
          name: "In-Browser GPT-2 Inference & Perplexity",
          evidenceLabel: "Perplexity-Explorer11",
          evidenceUrl: "https://github.com/gauravagangwani/Perplexity-Explorer11",
        },
        {
          name: "SLM Preflight & Token-Budget Checks",
          evidenceLabel: "EdgeAI PR #83 (R04-T051)",
          evidenceUrl: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/83",
        },
        {
          name: "Agent Capability Negotiation & MCP Memory",
          evidenceLabel: "EdgeAI PR #115 & #85",
          evidenceUrl: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/115",
        },
        {
          name: "Qualcomm QNN Platform Compatibility",
          evidenceLabel: "EdgeAI PR #96 (R04-T055)",
          evidenceUrl: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/96",
        },
      ],
    },
    {
      category: "Databases & Backend",
      description: "Relational schema design, client-side DB adapters, and serverless API routes.",
      skills: [
        {
          name: "Supabase (PostgreSQL)",
          evidenceLabel: "Inventory-project- (supabase-db.jsx)",
          evidenceUrl: "https://github.com/gauravagangwani/Inventory-project-/blob/main/supabase-db.jsx",
        },
        {
          name: "Relational Schema & Triggers",
          evidenceLabel: "Inventory-project- (schema.sql)",
          evidenceUrl: "https://github.com/gauravagangwani/Inventory-project-/blob/main/schema.sql",
        },
        {
          name: "REST API Integration",
          evidenceLabel: "own-project1 (api/intelligence.js)",
          evidenceUrl: "https://github.com/gauravagangwani/own-project1/blob/main/api/intelligence.js",
        },
      ],
    },
    {
      category: "Developer Tools & Testing",
      description: "Version control, automated Python verification, and static/edge deployment.",
      skills: [
        {
          name: "Git & GitHub PR Workflows",
          evidenceLabel: "16 S&AI EdgeAI PRs",
          evidenceUrl: "https://github.com/S-AI-Projects/edgeai-for-beginners/pulls?q=is%3Apr+author%3Agauravagangwani",
        },
        {
          name: "Python Unit Testing & Invariant Checks",
          evidenceLabel: "EdgeAI PR #113 (R04-T058)",
          evidenceUrl: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/113",
        },
        {
          name: "Vercel Deployment",
          evidenceLabel: "LLM-in-depth Live App",
          evidenceUrl: "https://ok-sage-one.vercel.app",
        },
      ],
    },
  ] as SkillCategory[],

  saiContributions: {
    forkRepoUrl: "https://github.com/gauravagangwani/edgeai-for-beginners",
    upstreamRepoUrl: "https://github.com/S-AI-Projects/edgeai-for-beginners",
    authorFilterUrl: "https://github.com/S-AI-Projects/edgeai-for-beginners/pulls?q=is%3Apr+author%3Agauravagangwani",
    summary: {
      totalVerified: 16,
      merged: 0,
      open: 10,
      closed: 6,
      uniqueTasksCovered: "R04-T051 to R04-T060 (10 tasks)",
      note: "All 16 pull requests were authored by gauravagangwani from fork gauravagangwani/edgeai-for-beginners against upstream S-AI-Projects/edgeai-for-beginners. 10 PRs are currently OPEN for review; 6 earlier draft PRs (#95, #97, #110, #111, #112, #114) were CLOSED unmerged and superseded by standardized [ModuleXX] PRs.",
    },
    pullRequests: [
      {
        prNumber: 116,
        taskId: "R04-T060",
        title: "[Module02] Add Phi synthetic manifest selection and applied questions example (R04-T060)",
        module: "Module 02 — Microsoft Phi Model Family",
        status: "open",
        url: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/116",
        branch: "student/e26b07f0741/R04-T060",
        createdAt: "2026-11-10",
        additions: 1156,
        deletions: 0,
        changedFilesCount: 7,
        filesModified: [
          "Module02/01.PhiFamily.md",
          "Module02/applied-labs/r04-t060/README.md",
          "Module02/applied-labs/r04-t060/example.py",
          "Module02/applied-labs/r04-t060/test_example.py",
          "work/R04-T060/evidence.json",
          "work/R04-T060/run_checks.py",
          "work/R04-T060/test_output.txt",
        ],
        problemAddressed:
          "Beginners selecting Microsoft Phi models for edge devices lacked a deterministic way to evaluate RAM and context-window constraints or diagnose why a model candidate is disqualified.",
        codeModifications:
          "Extended Module02/01.PhiFamily.md and created Module02/applied-labs/r04-t060/example.py implementing PhiModelManifestSelector, along with unit tests (test_example.py) and automated verification scripts (work/R04-T060/run_checks.py).",
        technicalRationale:
          "Using an explicit, offline synthetic manifest with deterministic constraint checks eliminates external API dependencies and makes boundary-policy decisions (inclusive vs. exclusive RAM/context limits) testable and reproducible.",
      },
      {
        prNumber: 115,
        taskId: "R04-T059",
        title: "[Module06] Add capability negotiation and pre-dispatch feature gating example (R04-T059)",
        module: "Module 06 — AI Agents & SLMs",
        status: "open",
        url: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/115",
        branch: "student/e26b07f0741/R04-T059",
        createdAt: "2026-11-10",
        additions: 1301,
        deletions: 0,
        changedFilesCount: 7,
        filesModified: [
          "Module06/01.IntroduceAgent.md",
          "Module06/applied-labs/r04-t059/README.md",
          "Module06/applied-labs/r04-t059/example.py",
          "Module06/applied-labs/r04-t059/test_example.py",
          "work/R04-T059/evidence.json",
          "work/R04-T059/run_checks.py",
          "work/R04-T059/test_output.txt",
        ],
        problemAddressed:
          "Edge AI agents dispatching tool calls without verifying server-supported capabilities risk runtime failures and unsafe fallback execution.",
        codeModifications:
          "Extended Module06/01.IntroduceAgent.md and added Module06/applied-labs/r04-t059/example.py implementing set-theoretic capability discovery and strict pre-dispatch feature gating, plus unit tests and evidence artifacts.",
        technicalRationale:
          "Pre-dispatch gating rejects unnegotiated capabilities before execution begins, allowing controlled comparison of correctness, capability retention, and operational trade-offs across configurations.",
      },
      {
        prNumber: 113,
        taskId: "R04-T058",
        title: "[Module03] Add local environment preflight intermediate state and invariant checks (R04-T058)",
        module: "Module 03 — Local SLM Deployment",
        status: "open",
        url: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/113",
        branch: "student/e26b07f0741/R04-T058",
        createdAt: "2026-11-10",
        additions: 1897,
        deletions: 0,
        changedFilesCount: 7,
        filesModified: [
          "Module03/02.DeployingSLMinLocalEnv.md",
          "Module03/applied-labs/r04-t058/README.md",
          "Module03/applied-labs/r04-t058/example.py",
          "Module03/applied-labs/r04-t058/test_example.py",
          "work/R04-T058/evidence.json",
          "work/R04-T058/run_checks.py",
          "work/R04-T058/test_output.txt",
        ],
        problemAddressed:
          "Multi-step local environment preflight checks can silently drift between intermediate checks and the final diagnostic summary if state transitions are not audited.",
        codeModifications:
          "Extended Module03/02.DeployingSLMinLocalEnv.md and implemented a read-only preflight validator in example.py that records deterministic intermediate state snapshots after each evaluation step and verifies formal invariants against the final report.",
        technicalRationale:
          "Recording immutable intermediate snapshots and asserting invariants between steps guarantees diagnostic traceability without mutating the host environment.",
      },
      {
        prNumber: 109,
        taskId: "R04-T057",
        title: "[Module02] Add Gemma synthetic manifest selection worked example (R04-T057)",
        module: "Module 02 — Gemma Family Fundamentals",
        status: "open",
        url: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/109",
        branch: "student/e26b07f0741/R04-T057",
        createdAt: "2026-11-10",
        additions: 1015,
        deletions: 0,
        changedFilesCount: 7,
        filesModified: [
          "Module02/03.GemmaFamily.md",
          "Module02/applied-labs/r04-t057/README.md",
          "Module02/applied-labs/r04-t057/example.py",
          "Module02/applied-labs/r04-t057/test_example.py",
          "work/R04-T057/evidence.json",
          "work/R04-T057/run_checks.py",
          "work/R04-T057/test_output.txt",
        ],
        problemAddressed:
          "Learners studying the Gemma model family needed a concrete, step-by-step worked example showing how hardware RAM and context budgets map to model selection.",
        codeModifications:
          "Extended Module02/03.GemmaFamily.md and added ModelManifestSelector, ModelEntry, SelectionResult, and explain_worked_example() in Module02/applied-labs/r04-t057/example.py with regression tests.",
        technicalRationale:
          "Embedding the input-to-output walkthrough directly as an executable regression test ensures documentation and selector logic cannot diverge over time.",
      },
      {
        prNumber: 108,
        taskId: "R04-T056",
        title: "[Module03] Add local environment preflight check example (R04-T056)",
        module: "Module 03 — Local SLM Deployment",
        status: "open",
        url: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/108",
        branch: "student/e26b07f0741/R04-T056",
        createdAt: "2026-11-10",
        additions: 1362,
        deletions: 0,
        changedFilesCount: 7,
        filesModified: [
          "Module03/02.DeployingSLMinLocalEnv.md",
          "Module03/applied-labs/r04-t056/README.md",
          "Module03/applied-labs/r04-t056/example.py",
          "Module03/applied-labs/r04-t056/test_example.py",
          "work/R04-T056/evidence.json",
          "work/R04-T056/run_checks.py",
          "work/R04-T056/test_output.txt",
        ],
        problemAddressed:
          "Local SLM deployments frequently fail mid-setup due to missing runtime prerequisites, insufficient memory, or incompatible environment configurations.",
        codeModifications:
          "Extended Module03/02.DeployingSLMinLocalEnv.md and created Module03/applied-labs/r04-t056/example.py with structured preflight validation checks, unit tests, and verification logs.",
        technicalRationale:
          "Separating read-only environment inspection from model download/execution provides fast, deterministic failure feedback before heavy resource allocation.",
      },
      {
        prNumber: 96,
        taskId: "R04-T055",
        title: "[Module04] Add Qualcomm QNN platform check refactored example (R04-T055)",
        module: "Module 04 — Qualcomm QNN Optimization",
        status: "open",
        url: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/96",
        branch: "student/e26b07f0741/R04-T055",
        createdAt: "2026-11-10",
        additions: 975,
        deletions: 0,
        changedFilesCount: 7,
        filesModified: [
          "Module04/07.QualcommQNN.md",
          "Module04/applied-labs/r04-t055/README.md",
          "Module04/applied-labs/r04-t055/example.py",
          "Module04/applied-labs/r04-t055/test_example.py",
          "work/R04-T055/evidence.json",
          "work/R04-T055/run_checks.py",
          "work/R04-T055/test_output.txt",
        ],
        problemAddressed:
          "Monolithic platform-compatibility checkers for Qualcomm QNN mix manifest parsing with rule evaluation, making individual hardware constraints hard to test.",
        codeModifications:
          "Extended Module04/07.QualcommQNN.md and created a manifest-driven compatibility checker in example.py, extracting PlatformRuleValidator and proving behavioral equivalence against the monolithic baseline across all test fixtures.",
        technicalRationale:
          "Extracting PlatformRuleValidator isolates rule evaluation as a single responsibility while fixture-based equivalence tests prove the refactor preserves exact behavior.",
      },
      {
        prNumber: 94,
        taskId: "R04-T054",
        title: "[Module02] Add model-manifest selection offline adapter example (R04-T054)",
        module: "Module 02 — Microsoft Mu Model",
        status: "open",
        url: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/94",
        branch: "student/e26b07f0741/R04-T054",
        createdAt: "2026-11-10",
        additions: 825,
        deletions: 0,
        changedFilesCount: 7,
        filesModified: [
          "Module02/05.mumodel.md",
          "Module02/applied-labs/r04-t054/README.md",
          "Module02/applied-labs/r04-t054/example.py",
          "Module02/applied-labs/r04-t054/test_example.py",
          "work/R04-T054/evidence.json",
          "work/R04-T054/run_checks.py",
          "work/R04-T054/test_output.txt",
        ],
        problemAddressed:
          "Course labs need to demonstrate model-manifest selection without relying on live network calls or cloud registries that may be unavailable offline.",
        codeModifications:
          "Extended Module02/05.mumodel.md and implemented SyntheticManifestAdapter (callable interface) and ModelManifestSelector in Module02/applied-labs/r04-t054/example.py with unit tests.",
        technicalRationale:
          "The offline adapter pattern decouples selection logic from the manifest transport layer, enabling deterministic local testing and clear exclusion diagnostics.",
      },
      {
        prNumber: 87,
        taskId: "R04-T053",
        title: "[Module02] Add symmetric int8 quantizer approach comparison example (R04-T053)",
        module: "Module 02 — BitNET Family Fundamentals",
        status: "open",
        url: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/87",
        branch: "student/e26b07f0741/R04-T053",
        createdAt: "2026-11-10",
        additions: 889,
        deletions: 0,
        changedFilesCount: 7,
        filesModified: [
          "Module02/04.BitNETFamily.md",
          "Module02/applied-labs/r04-t053/README.md",
          "Module02/applied-labs/r04-t053/example.py",
          "Module02/applied-labs/r04-t053/test_example.py",
          "work/R04-T053/evidence.json",
          "work/R04-T053/run_checks.py",
          "work/R04-T053/test_output.txt",
        ],
        problemAddressed:
          "Understanding quantization error and clipping in [-127, 127] signed int8 representations requires comparing stateful abstractions against pure mathematical reference formulas.",
        codeModifications:
          "Extended Module02/04.BitNETFamily.md and implemented SymmetricInt8Quantizer alongside pure reference functions in example.py, verifying identical float reconstruction across shared test vectors.",
        technicalRationale:
          "Cross-checking an object-oriented quantizer against an independent pure-function reference catches off-by-one rounding or clipping bugs.",
      },
      {
        prNumber: 85,
        taskId: "R04-T052",
        title: "[Module06] Add bounded conversation memory boundary-case example (R04-T052)",
        module: "Module 06 — Model Context Protocol (MCP)",
        status: "open",
        url: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/85",
        branch: "student/e26b07f0741/R04-T052",
        createdAt: "2026-11-10",
        additions: 856,
        deletions: 0,
        changedFilesCount: 7,
        filesModified: [
          "Module06/03.IntroduceMCP.md",
          "Module06/applied-labs/r04-t052/README.md",
          "Module06/applied-labs/r04-t052/example.py",
          "Module06/applied-labs/r04-t052/test_example.py",
          "work/R04-T052/evidence.json",
          "work/R04-T052/run_checks.py",
          "work/R04-T052/test_output.txt",
        ],
        problemAddressed:
          "Edge agents with limited context windows must evict older conversation turns predictably without allowing external callers to mutate internal memory state.",
        codeModifications:
          "Extended Module06/03.IntroduceMCP.md and implemented BoundedConversationMemory in example.py with FIFO sliding-window eviction (capacity 3: A, B, C, D retains B, C, D) and defensive copying.",
        technicalRationale:
          "Returning defensive copies prevents aliasing bugs where caller mutations corrupt stored agent context, while bounded FIFO eviction enforces strict memory limits.",
      },
      {
        prNumber: 83,
        taskId: "R04-T051",
        title: "[Module03] Add token-budget preflight runnable concept example (R04-T051)",
        module: "Module 03 — Cloud SLM Deployment",
        status: "open",
        url: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/83",
        branch: "student/e26b07f0741/R04-T051",
        createdAt: "2026-11-10",
        additions: 897,
        deletions: 0,
        changedFilesCount: 7,
        filesModified: [
          "Module03/03.DeployingSLMinCloud.md",
          "Module03/applied-labs/r04-t051/README.md",
          "Module03/applied-labs/r04-t051/example.py",
          "Module03/applied-labs/r04-t051/test_example.py",
          "work/R04-T051/evidence.json",
          "work/R04-T051/run_checks.py",
          "work/R04-T051/test_output.txt",
        ],
        problemAddressed:
          "Dispatching oversized prompts to containerized SLM endpoints (such as vLLM or ONNX Runtime) causes context-limit overflows and container out-of-memory failures.",
        codeModifications:
          "Added a deterministic TokenBudgetPreflight check to Module03/03.DeployingSLMinCloud.md and Module03/applied-labs/r04-t051/example.py, with unit tests and verification output.",
        technicalRationale:
          "Validating prompt token counts locally before network dispatch fails fast on invalid requests and protects containerized inference servers from avoidable OOM crashes.",
      },
      {
        prNumber: 114,
        taskId: "R04-T059",
        title: "feat(Module06): add capability negotiation and pre-dispatch feature gating example (R04-T059)",
        module: "Module 06 — AI Agents & SLMs",
        status: "closed",
        url: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/114",
        branch: "R04-T059",
        createdAt: "2026-11-10",
        additions: 1301,
        deletions: 0,
        changedFilesCount: 7,
        filesModified: [
          "Module06/01.IntroduceAgent.md",
          "Module06/applied-labs/r04-t059/README.md",
          "Module06/applied-labs/r04-t059/example.py",
          "Module06/applied-labs/r04-t059/test_example.py",
          "work/R04-T059/evidence.json",
          "work/R04-T059/run_checks.py",
          "work/R04-T059/test_output.txt",
        ],
        problemAddressed: "Initial submission for capability negotiation and pre-dispatch feature gating (R04-T059).",
        codeModifications: "Added 7 files (+1301 lines) for the R04-T059 applied lab; closed unmerged and re-submitted from branch student/e26b07f0741/R04-T059.",
        technicalRationale: "Superseded by PR #115 to conform to the repository's standardized student branch naming and [ModuleXX] PR title convention.",
        supersededByPr: 115,
      },
      {
        prNumber: 112,
        taskId: "R04-T058",
        title: "feat(Module03): add preflight check intermediate state and invariant testing (R04-T058)",
        module: "Module 03 — Local SLM Deployment",
        status: "closed",
        url: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/112",
        branch: "R04-T058",
        createdAt: "2026-11-10",
        additions: 1897,
        deletions: 0,
        changedFilesCount: 7,
        filesModified: [
          "Module03/02.DeployingSLMinLocalEnv.md",
          "Module03/applied-labs/r04-t058/README.md",
          "Module03/applied-labs/r04-t058/example.py",
          "Module03/applied-labs/r04-t058/test_example.py",
          "work/R04-T058/evidence.json",
          "work/R04-T058/run_checks.py",
          "work/R04-T058/test_output.txt",
        ],
        problemAddressed: "Initial submission for local environment preflight intermediate state and invariant checks (R04-T058).",
        codeModifications: "Added 7 files (+1897 lines) for R04-T058; closed unmerged and re-submitted from standardized student branch.",
        technicalRationale: "Superseded by PR #113 to follow the required [Module03] PR title and student/* branch convention.",
        supersededByPr: 113,
      },
      {
        prNumber: 111,
        taskId: "R04-T056",
        title: "feat(Module03): add local environment preflight check example (R04-T056)",
        module: "Module 03 — Local SLM Deployment",
        status: "closed",
        url: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/111",
        branch: "R04-T056",
        createdAt: "2026-11-10",
        additions: 1362,
        deletions: 0,
        changedFilesCount: 7,
        filesModified: [
          "Module03/02.DeployingSLMinLocalEnv.md",
          "Module03/applied-labs/r04-t056/README.md",
          "Module03/applied-labs/r04-t056/example.py",
          "Module03/applied-labs/r04-t056/test_example.py",
          "work/R04-T056/evidence.json",
          "work/R04-T056/run_checks.py",
          "work/R04-T056/test_output.txt",
        ],
        problemAddressed: "Duplicate/initial submission for local environment preflight check (R04-T056).",
        codeModifications: "Added 7 files (+1362 lines) for R04-T056; closed unmerged in favor of PR #108.",
        technicalRationale: "Superseded by PR #108 on branch student/e26b07f0741/R04-T056.",
        supersededByPr: 108,
      },
      {
        prNumber: 110,
        taskId: "R04-T057",
        title: "feat(Module02): add Gemma synthetic manifest selection worked example (R04-T057)",
        module: "Module 02 — Gemma Family Fundamentals",
        status: "closed",
        url: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/110",
        branch: "R04-T057",
        createdAt: "2026-11-10",
        additions: 1015,
        deletions: 0,
        changedFilesCount: 7,
        filesModified: [
          "Module02/03.GemmaFamily.md",
          "Module02/applied-labs/r04-t057/README.md",
          "Module02/applied-labs/r04-t057/example.py",
          "Module02/applied-labs/r04-t057/test_example.py",
          "work/R04-T057/evidence.json",
          "work/R04-T057/run_checks.py",
          "work/R04-T057/test_output.txt",
        ],
        problemAddressed: "Duplicate/initial submission for Gemma synthetic manifest selection worked example (R04-T057).",
        codeModifications: "Added 7 files (+1015 lines) for R04-T057; closed unmerged in favor of PR #109.",
        technicalRationale: "Superseded by PR #109 on branch student/e26b07f0741/R04-T057.",
        supersededByPr: 109,
      },
      {
        prNumber: 97,
        taskId: "R04-T055",
        title: "feat(Module04): add Qualcomm QNN platform check refactored example (R04-T055)",
        module: "Module 04 — Qualcomm QNN Optimization",
        status: "closed",
        url: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/97",
        branch: "R04-T055",
        createdAt: "2026-11-10",
        additions: 975,
        deletions: 0,
        changedFilesCount: 7,
        filesModified: [
          "Module04/07.QualcommQNN.md",
          "Module04/applied-labs/r04-t055/README.md",
          "Module04/applied-labs/r04-t055/example.py",
          "Module04/applied-labs/r04-t055/test_example.py",
          "work/R04-T055/evidence.json",
          "work/R04-T055/run_checks.py",
          "work/R04-T055/test_output.txt",
        ],
        problemAddressed: "Initial submission for Qualcomm QNN platform check refactoring (R04-T055).",
        codeModifications: "Added 7 files (+975 lines) for R04-T055; closed unmerged in favor of PR #96.",
        technicalRationale: "Superseded by PR #96 on branch student/e26b07f0741/R04-T055.",
        supersededByPr: 96,
      },
      {
        prNumber: 95,
        taskId: "R04-T054",
        title: "feat(Module02): add model-manifest selection offline adapter example (R04-T054)",
        module: "Module 02 — Microsoft Mu Model",
        status: "closed",
        url: "https://github.com/S-AI-Projects/edgeai-for-beginners/pull/95",
        branch: "R04-T054",
        createdAt: "2026-11-10",
        additions: 825,
        deletions: 0,
        changedFilesCount: 7,
        filesModified: [
          "Module02/05.mumodel.md",
          "Module02/applied-labs/r04-t054/README.md",
          "Module02/applied-labs/r04-t054/example.py",
          "Module02/applied-labs/r04-t054/test_example.py",
          "work/R04-T054/evidence.json",
          "work/R04-T054/run_checks.py",
          "work/R04-T054/test_output.txt",
        ],
        problemAddressed: "Initial submission for model-manifest selection offline adapter (R04-T054).",
        codeModifications: "Added 7 files (+825 lines) for R04-T054; closed unmerged in favor of PR #94.",
        technicalRationale: "Superseded by PR #94 on branch student/e26b07f0741/R04-T054.",
        supersededByPr: 94,
      },
    ] as PullRequestContribution[],
  },

  projects: [
    {
      id: "llm-in-depth",
      title: "NEURAL LAB (LLM-in-depth)",
      subtitle: "Offline-First Interactive Workspace for Inspecting LLM Internals",
      category: "AI Engineering & Educational Systems",
      overview:
        "An interactive TypeScript + React 19 web application that breaks down how Large Language Models work internally — covering tokenization, vector similarity, scaled dot-product attention, transformer parameter counting, and sampling — with explicit separation between real local computation and educational simulation.",
      problemStatement: {
        problem:
          "Students learning LLM mechanics often treat transformers as black boxes or rely on opaque cloud APIs that hide token boundaries, attention weights, and sampling math.",
        whoExperiencesIt:
          "CS/AI students and self-learners studying NLP, tokenization, and transformer architectures.",
        whyItMatters:
          "Understanding why models fail on rare tokens, context limits, or temperature shifts requires inspecting the underlying mathematical operations directly.",
        priorLimitations:
          "Existing demos either require heavy backend GPUs or conflate mocked outputs with real mathematical computation without disclosing simulation boundaries.",
      },
      solutionArchitecture: {
        howItWorks:
          "A pure TypeScript computation engine (src/engine.ts) runs tokenization, BPE pair counting, cosine similarity, and scaled dot-product attention with optional causal masking directly in the browser, feeding six interactive lab views in React.",
        mainComponents: [
          "Token Lab: BPE, WordPiece, character, byte (UTF-8 hex), and whitespace tokenizers plus a BPE pair-frequency trainer.",
          "Vector Space: Cosine similarity, nearest-neighbor lookup, and an explicit deterministic feature encoder.",
          "Attention Studio: Scaled dot-product attention matrix computation with toggleable causal masking and softmax normalization.",
          "Transformer Explorer & Inference Engine: Architecture parameter counter and live sampling controls.",
          "Experiment Studio: Local run persistence, comparison, and export.",
        ],
        dataFlow:
          "User text input → src/engine.ts (tokenize / attention / cosine / bpePairs) → deterministic state update → React lab UI with explicit 'Real computation' vs. 'Educational simulation' badges.",
        technicalDecisions:
          "Chose a zero-backend static Vite + React 19 + TypeScript build with no pretrained weights bundled, keeping latency instant and disclosing clearly where semantic vectors are educational simulations.",
      },
      techStack: ["TypeScript", "React 19", "Vite 8", "CSS3", "Vercel"],
      individualContribution:
        "Sole author and developer — designed and implemented the entire TypeScript computation engine (src/engine.ts), all six interactive labs in src/App.tsx, documentation (README.md), and Vercel deployment.",
      verifiedOutcomes: [
        "Deployed publicly on Vercel at ok-sage-one.vercel.app.",
        "Implements 5 tokenization modes, BPE pair-frequency analysis, and causal-masked scaled dot-product attention entirely client-side.",
      ],
      links: {
        github: "https://github.com/gauravagangwani/LLM-in-depth",
        readme: "https://github.com/gauravagangwani/LLM-in-depth/blob/main/README.md",
        liveDemo: "https://ok-sage-one.vercel.app",
        keyCodeFile: {
          label: "src/engine.ts",
          url: "https://github.com/gauravagangwani/LLM-in-depth/blob/main/src/engine.ts",
        },
      },
    },
    {
      id: "inventory-project",
      title: "Shri Krishna Sales — Inventory & GST Billing System",
      subtitle: "Full-Stack Business Operations, Invoicing & Stock Management App",
      category: "Full-Stack Web Application & Database Systems",
      overview:
        "A production-oriented inventory, customer CRM, GST invoicing, and expense-tracking system built with React 19 and backed by a normalized PostgreSQL schema on Supabase.",
      problemStatement: {
        problem:
          "Small wholesale and retail businesses often track stock, GST invoices, customer GSTINs, and daily expenses in disconnected spreadsheets, leading to stockouts and billing errors.",
        whoExperiencesIt:
          "Small-to-medium commercial distributors (built for Shri Krishna Sales) managing SKUs, HSN codes, and GST billing.",
        whyItMatters:
          "Accurate stock-level alerts and GST-compliant invoice numbering prevent revenue loss and simplify tax reconciliation.",
        priorLimitations:
          "Browser-only localStorage prototypes lose data across devices and lack relational integrity between customers, invoices, and product inventory.",
      },
      solutionArchitecture: {
        howItWorks:
          "A modular React frontend organized by operational screen (Auth, Dashboard, Inventory, Billing, Customers, Reports) communicates with Supabase PostgreSQL through an async data-access layer (supabase-db.jsx).",
        mainComponents: [
          "PostgreSQL Schema (schema.sql): 5 tables (products, customers, invoices, expenses, app_settings) with foreign-key constraints, status check constraints, and an auto-update timestamp trigger.",
          "Async Supabase Data Layer (supabase-db.jsx): Unified Promise-based CRUD API replacing localStorage with live database queries and automatic stock-status computation ('ok' | 'low' | 'out').",
          "Operational Screens: Dedicated JSX modules for authentication, GST billing with JSONB line items, customer directory, expense logging, and reporting.",
        ],
        dataFlow:
          "React UI Screen → SB async module (supabase-db.jsx) → Supabase JS Client → PostgreSQL tables (products, customers, invoices, expenses, app_settings).",
        technicalDecisions:
          "Mirrored the synchronous localStorage API surface in an async Supabase layer (SB) so screens could migrate cleanly to persistent PostgreSQL storage without rewriting UI state logic.",
      },
      techStack: ["React 19", "JavaScript", "Supabase", "PostgreSQL", "SQL Triggers", "Vite", "Vercel"],
      individualContribution:
        "Sole repository author — designed the 5-table PostgreSQL schema (schema.sql), implemented the Supabase data layer (supabase-db.jsx), and built the modular dashboard, inventory, billing, customer, and reporting screens.",
      verifiedOutcomes: [
        "Deployed publicly on Vercel at inventory-project-alpha-beige.vercel.app.",
        "Normalized 5-table relational schema supporting HSN codes, GSTINs, JSONB invoice line items, and automatic stock threshold classification.",
      ],
      links: {
        github: "https://github.com/gauravagangwani/Inventory-project-",
        liveDemo: "https://inventory-project-alpha-beige.vercel.app",
        keyCodeFile: {
          label: "schema.sql",
          url: "https://github.com/gauravagangwani/Inventory-project-/blob/main/schema.sql",
        },
      },
    },
    {
      id: "perplexity-explorer",
      title: "Perplexity Explorer",
      subtitle: "Zero-Backend In-Browser GPT-2 Perplexity & Next-Token Visualizer",
      category: "Applied AI & Browser ML Inference",
      overview:
        "A single-file web application that loads an 8-bit quantized GPT-2 model (Xenova/distilgpt2, ~40 MB) directly in the browser via Transformers.js v3 to compute and visualize token probabilities, next-token predictions, and log-space perplexity.",
      problemStatement: {
        problem:
          "Perplexity is a core language-model evaluation metric, but learners rarely get to see how individual token probabilities multiply into a sentence-level perplexity score on real model logits.",
        whoExperiencesIt:
          "Students and developers learning NLP evaluation metrics and probabilistic language modeling.",
        whyItMatters:
          "Seeing the step-by-step transition from raw logits to softmax probabilities to log-space perplexity builds intuition for why unexpected tokens spike perplexity.",
        priorLimitations:
          "Running GPT-2 forward passes typically requires Python, PyTorch, and server-side setup or paid API keys.",
      },
      solutionArchitecture: {
        howItWorks:
          "An ES-module script in index.html lazy-loads Xenova/distilgpt2 (q8) via Transformers.js v3 on first user click, runs a single forward pass over tokenized input, applies numerically stable softmax, and computes perplexity in log space.",
        mainComponents: [
          "Model Loader & Cache: Lazy-loads distilgpt2 (q8) from CDN once and caches it in the browser.",
          "Token Probability Table: Displays token index, token string, P(w_i), and 1/P(w_i) for every token in the sequence.",
          "Next-Token Predictor: Renders top 8 next-token candidates with animated probability bars.",
          "Manual Sandbox ('Try it by hand'): Interactive preset/custom probability editor demonstrating the log-space perplexity formula.",
        ],
        dataFlow:
          "Input sentence → GPT-2 Tokenizer ([BOS, ...tokens]) → Forward pass logits [1, seqLen, vocabSize] → Stable softmax (subtract max) → Log-space perplexity exp(mean(-ln P)).",
        technicalDecisions:
          "Used the log-space formulation exp((1/N) * sum(-ln P(w_i))) instead of direct product multiplication to prevent floating-point underflow/overflow on longer sentences, packaged in a zero-build single HTML file.",
      },
      techStack: ["HTML5", "JavaScript (ES Modules)", "Transformers.js v3", "Xenova/distilgpt2 (q8)", "Vercel"],
      individualContribution:
        "Sole author — implemented the single-file Transformers.js inference pipeline, numerically stable softmax, log-space perplexity calculator, interactive sandbox, and documentation.",
      verifiedOutcomes: [
        "Deployed publicly on Vercel at perplexity-explorer11.vercel.app.",
        "Runs real 8-bit quantized distilgpt2 inference 100% client-side with zero backend or API keys.",
      ],
      links: {
        github: "https://github.com/gauravagangwani/Perplexity-Explorer11",
        readme: "https://github.com/gauravagangwani/Perplexity-Explorer11/blob/main/README.md",
        liveDemo: "https://perplexity-explorer11.vercel.app",
        keyCodeFile: {
          label: "index.html",
          url: "https://github.com/gauravagangwani/Perplexity-Explorer11/blob/main/index.html",
        },
      },
    },
  ] as ProjectCaseStudy[],

  education: [
    {
      degree: "B.Tech in Computer Science & Artificial Intelligence",
      institution: "Newton School of Technology",
      location: "India",
      startDate: "2026",
      currentYear: "First Year (Freshman, 2026 Cohort)",
      expectedGraduation: "2030",
      focus: "Foundational computing, AI/ML systems, data structures, and practical software engineering.",
      sourceNote: "Corroborated by GitHub portfolioData.ts (NST-2026 cohort) and active S&AI coursework.",
    },
    {
      degree: "Senior Secondary (Class XII) – PCM with Artificial Intelligence",
      institution: "Krishna Public School",
      location: "Raipur, India",
      expectedGraduation: "May 2026 (Completed)",
      focus: "Physics, Chemistry, Mathematics, and Artificial Intelligence; President of ATL Innovation Club & Business Club.",
      sourceNote: "Verified from uploaded résumé.",
    },
  ] as EducationEntry[],

  achievements: [
    {
      title: "Introduction to Data Science & Artificial Intelligence (6-Month Certification)",
      issuer: "IIT Madras",
      date: "Verified on Résumé",
      category: "Certification",
      description: "Completed data analysis projects using Python and Excel on real-world datasets.",
      verificationNote: "Listed on uploaded résumé; no public certificate URL provided.",
    },
    {
      title: "AI Fluency: Framework & Foundations",
      issuer: "Anthropic",
      date: "Verified on Résumé",
      category: "Certification",
      description: "Certified in AI concepts, responsible use, and applied AI workflow design.",
      verificationNote: "Listed on uploaded résumé; no public certificate URL provided.",
    },
    {
      title: "Semifinalist — Eureka! Juniors (National Startup Competition)",
      issuer: "IIT Bombay (E-Cell)",
      date: "Verified on Résumé",
      category: "Competition",
      description:
        "Represented Chhattisgarh as the only team from the state to reach the semifinal stage; pitched a sustainability-focused hydroponics farming venture.",
    },
    {
      title: "Winner — Data & AI Talks",
      issuer: "Data & AI Talks Event",
      date: "Verified on Résumé",
      category: "Competition",
      description: "Recognised for applied knowledge and competitive performance in a Data & AI-focused event.",
    },
    {
      title: "Winner — Multiple Startup & Innovation Competitions",
      issuer: "School & Inter-School Entrepreneurship Events",
      date: "2023 – 2025",
      category: "Competition",
      description: "Consistent top performer across school and inter-school entrepreneurship and innovation competitions.",
    },
    {
      title: "Medal of Excellence — International Mathematics Olympiad (IMO), Class XI",
      issuer: "Science Olympiad Foundation (SOF)",
      date: "Class XI",
      category: "Academic",
      description: "Awarded the Medal of Excellence for performance in the International Mathematics Olympiad.",
    },
  ] as AchievementEntry[],
};
