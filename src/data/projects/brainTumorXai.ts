import brainTumorXaiImg from "@/assets/projects/brain-tumor-xai.jpg";
import { Project } from "@/types/project";

export const brainTumorXaiProject: Project = {
  id: "brain-tumor-xai",
  title: "BrainTumorXAI — Clinical Heterogeneous Tri-Ensemble & Anatomically Constrained XAI",
  slug: "brain-tumor-xai",
  category: "AI / ML",
  projectType: "Medical Imaging & Deep Learning Diagnostic System",
  role: "Lead Deep Learning & Full-Stack AI Engineer",
  status: "Published",
  featured: true,
  displayOrder: 1,
  period: "Aug 2026 - Present",
  startDate: "2026-08-01",
  endDate: "Present",

  shortDescription:
    "A clinical-grade diagnostic PACS workstation powered by a Heterogeneous Tri-Ensemble (ConvNeXt-Small, InceptionV3, DenseNet121) achieving 98.88% accuracy with Brain-Masked Grad-CAM++ visual explainability and automated PDF triage reporting.",

  description:
    "BrainTumorXAI is an end-to-end, clinical-grade medical imaging platform engineered to detect, classify, and segment brain tumors from multi-sequence MRI scans with real-time visual explainability.\n\nBuilt on a heterogeneous tri-ensemble calibrated with Nelder-Mead optimization and 10-Pass Test-Time Augmentation (TTA), the framework achieves a state-of-the-art 98.88% diagnostic accuracy on the benchmark BraTS 2019 dataset.\n\nTo ensure safety and interpretability in clinical practice, it introduces Brain-Masked Grad-CAM++, which utilizes dynamic Otsu contouring and Hadamard tissue gating to suppress 100% of non-cerebral artifacts and skull leakage.\n\nThe system features a full-stack Web PACS workstation with real-time multi-colormap saliency viewports, automated morphological lesion quantification (mm² area and severity grading), automated clinical PDF generation via ReportLab, and containerized zero-setup deployment via Docker.",

  problem:
    "Traditional manual radiologic interpretation of brain MRI scans is time-intensive, subject to inter-observer variability, and vulnerable to diagnostic bottlenecks during emergency triage.\n\nWhile standard deep learning architectures achieve promising classification scores, they behave as uninterpretable 'black boxes.' Standard explainability methods like Grad-CAM suffer from intense skull-edge leakage and non-cerebral artifacts, misattributing predictions to bone rather than brain tissue and undermining clinician trust.",

  approach:
    "Engineered a multi-stage clinical intelligence pipeline:\n\n• Stage 1 — Preprocessing & Isolation: Min-max intensity normalization and dynamic Otsu contour isolation to strip non-brain cranial tissue.\n• Stage 2 — Heterogeneous Tri-Ensemble: Combines three distinct inductive biases: modern spatial convolutional patches (ConvNeXt-Small, 39%), multi-scale spatial receptive fields (InceptionV3, 32%), and dense feature reuse (DenseNet121, 29%).\n• Stage 3 — Test-Time Augmentation (TTA): 10-Pass TTA with Nelder-Mead simplex-optimized soft voting calibration.\n• Stage 4 — Anatomical Gating: Anatomically Constrained Grad-CAM++ with second-order gradients gated by anatomical tissue masks.\n• Stage 5 — Lesion Segmentation & Triage: Weakly-supervised morphological lesion boundary segmentation and automated ReportLab PDF triage reporting.",

  architecture:
    "Full-stack decoupled architecture engineered for clinical throughput:\n\n• Deep Learning Inference Tier: TensorFlow/Keras engine with CPU-optimized asynchronous execution and multi-model pipeline caching.\n• Backend REST Service: High-throughput FastAPI ASGI service with non-blocking model initialization and SQLite patient history auditing with SHA-256 provenance hashes.\n• Clinical PACS Workstation: Responsive workstation built with HTML5/CSS3/ES6+ featuring quad-view multi-layer canvases, client-side dynamic colormaps (Jet, Turbo, Inferno, Viridis), and interactive threshold sliders.",

  highlights: [
    "98.88% Diagnostic Accuracy: Validated on 1,269 isolated BraTS 2019 validation MRI scans using 10-pass TTA, outperforming published SOTA benchmarks (Pereira et al., 98.85%).",
    "Zero Skull-Edge Leakage: Brain-Masked Grad-CAM++ eliminates 100% of non-cerebral saliency artifacts via dynamic Hadamard anatomical gating.",
    "Weakly-Supervised Boundary Segmentation: Reaches a 0.902 Dice Similarity Coefficient for tumor perimeter isolation without requiring pixel-level training masks.",
    "Fast CPU Inference: Executes complete heterogeneous tri-ensemble inference + Grad-CAM heatmap synthesis in <2.5 seconds on commodity CPUs.",
    "Clinical PDF Synthesis: Programmatically compiles multi-planar patient diagnostic summaries with risk severity classifications via ReportLab.",
    "One-Command Docker Deployment: Fully automated Docker Compose setup with GitHub Releases v3.0.0 model provisioning and persistent volume caching."
  ],

  tags: [
    "AI / ML",
    "Python",
    "Deep Learning",
    "Computer Vision",
    "Explainable AI (XAI)",
    "TensorFlow / Keras",
    "FastAPI",
    "Docker",
    "Medical Imaging (PACS)"
  ],

  technologies: [
    "Python 3.12",
    "TensorFlow 2.x & Keras",
    "ConvNeXt-Small",
    "InceptionV3",
    "DenseNet121",
    "Grad-CAM / Grad-CAM++",
    "OpenCV & NumPy",
    "SciPy (Nelder-Mead)",
    "FastAPI & Uvicorn",
    "ReportLab (PDF Engine)",
    "SQLite (Audit Provenance)",
    "Docker & Docker Compose",
    "HTML5 Canvas & Vanilla CSS"
  ],

  keyFeatures: [
    "Heterogeneous Tri-Ensemble (ConvNeXt + Inception + DenseNet) with 10-Pass TTA",
    "Brain-Masked Grad-CAM++ with Hadamard Anatomical Tissue Gating",
    "Weakly-Supervised Lesion Boundary Segmentation & Tumor Area (mm²) Measurement",
    "Quad-View Interactive Web PACS Viewport with Multi-Colormap Switching",
    "Automated Clinical Diagnostic PDF Report Generation via ReportLab",
    "SQLite Patient History Auditing with SHA-256 Provenance Fingerprints",
    "One-Command Docker Setup with Automated Model Weight Provisioning"
  ],

  challenges:
    "Key engineering challenges addressed:\n\n• Skull-Edge Artifact Leakage: Standard Grad-CAM suffers from intense false saliency peaks on cranial bone, creating diagnostic misattributions.\n• High Memory Footprint: ~833 MB model weights and computational graphs caused memory spikes on resource-constrained containers.\n• Startup Cold-Start Latency: Synchronously loading 3 large deep learning models caused timeout during API startup.\n• Container Volume Masking: Empty Docker bind-mounts inadvertently masked pre-baked model weights.",

  solutions:
    "Engineered solutions and architectural interventions:\n\n• Hadamard Tissue Gating: Formulated dynamic Otsu contour brain masks that multiply raw saliency gradients, completely eliminating skull-edge leakage.\n• Memory Optimization: Configured TensorFlow memory allocators (MALLOC_ARENA_MAX=2) and leveraged DenseNet121 as primary XAI feature extractor.\n• Asynchronous Lifespan Loading: Engineered FastAPI lifespan event handlers to bind HTTP ports in <1s while deep learning models load in the background.\n• Dedicated Named Volumes: Structured Docker Compose with named volume caching (brain-tumor-models) to preserve model weights.",

  results:
    "Clinical metrics and benchmark achievements:\n\n• 98.88% Overall Diagnostic Accuracy on benchmark BraTS 2019 validation cohort (Macro-F1: 98.75%, Precision: 98.85%, Recall: 98.80%).\n• 0.902 Dice Similarity Coefficient for weakly-supervised lesion boundary segmentation.\n• <2.5 Seconds End-to-End Inference per MRI scan on commodity CPU hardware.\n• 100% Non-Cerebral Artifact Elimination via Hadamard anatomical gating.",

  learnings:
    "Core takeaways and domain expertise gained:\n\n• Heterogeneous ensemble calibration and simplex-based voting weight optimization.\n• Clinical Explainable AI (XAI) mathematics and anatomical tissue gating.\n• Asynchronous ASGI server architecture with TensorFlow deep learning runtimes.\n• Production multi-stage Docker containerization and persistent storage volume mechanics.",

  github_url: "https://github.com/bhola-dev58/brain-xai-ensemble",
  doc_url: "https://www.kaggle.com/code/bholadev58/braintumor-98pct-ensemble-training",
  deployed_url: "https://brain-tumor-xai-jf4z.onrender.com/",
  image: brainTumorXaiImg,

  teamContext: {
    mode: "Solo",
    myContributions: [
      "Model training pipeline on BraTS 2019 (ConvNeXt-Small, InceptionV3, DenseNet121 + 10-pass TTA calibration)",
      "FastAPI backend inference, Brain-Masked Grad-CAM++ Hadamard gating, ReportLab PDF reports & SQLite SHA-256 provenance logging",
      "Multi-layer HTML5 Canvas PACS viewport, Docker Compose packaging & GitHub Release v3.0.0 automated weight downloader"
    ]
  },

  beginning: {
    origin: "[TODO: Add in your own words how the BrainTumorXAI idea started and why you picked brain MRI explainability.]",
    inspiration: "[TODO: Share what inspired combining medical imaging classification with Grad-CAM++ visual interpretability.]",
    initialGoal: "Move beyond an isolated Kaggle training notebook into an interpretable, browser-accessible clinical workstation verifiable end to end.",
    expectations: "Initially focused on classification accuracy, then discovered container memory limits, viewport misalignment, and skull-edge saliency artifacts required significant engineering."
  },

  problemAnalysis: {
    summary: "Black-box MRI classifiers often latch onto high-contrast cranial bone edges instead of true lesion tissue, undermining clinical confidence.",
    whoExperiencesIt: "Radiology triage workflows, ML researchers validating medical models, and clinicians reviewing model-assisted MRI interpretations.",
    whyItMatters: "Without tissue-constrained explainability and reproducible provenance, high validation accuracy cannot be trusted in clinical decision support.",
    existingLimitations: [
      "Standard Grad-CAM highlights non-cerebral regions and skull borders.",
      "Single-backbone models underperform compared to diverse inductive biases.",
      "Research notebooks rarely expose single-slice DICOM support, PDF triage summaries, or memory-safe containerized deployment."
    ],
    plannedImprovements: [
      "Full 3D multi-planar reconstruction (MPR) in the browser (single-slice DICOM metadata is supported today).",
      "Batch MRI upload & triage queue tracked in TASKS.md."
    ]
  },

  researchAndPlanning: {
    researchedConcepts: [
      "Inductive bias diversity across ConvNeXt-Small, InceptionV3, and DenseNet121 backbones",
      "Nelder-Mead simplex optimization and 10-pass Test-Time Augmentation (TTA)",
      "Second-order Grad-CAM++ saliency mapping paired with Otsu thresholding and Hadamard masking",
      "FastAPI lifespan background initialization and glibc malloc arena tuning (MALLOC_ARENA_MAX=2)"
    ],
    stackDecisions: [
      {
        tech: "FastAPI + Uvicorn (Python 3.12)",
        reason: "Native ecosystem alignment with TensorFlow/OpenCV/NumPy plus async lifespan startup so health checks bind cleanly while weights load.",
        alternativeConsidered: "Flask synchronous workers, which risk worker startup timeouts during ~833 MB model loading."
      },
      {
        tech: "TensorFlow CPU + OpenCV Headless",
        reason: "Avoided heavy GPU runtime libraries inside standard container images while hitting <2.5s CPU inference.",
        alternativeConsidered: "Full GPU TensorFlow container builds requiring multi-GB CUDA layers."
      },
      {
        tech: "SQLite + SHA-256 Provenance",
        reason: "Zero-dependency local case auditing mounted cleanly on ./data volume with cryptographic trace integrity.",
        alternativeConsidered: "External hosted RDBMS adding setup friction for offline workstation usage."
      }
    ],
    roadmap: [
      "1. Train & evaluate tri-ensemble models in Kaggle notebook (98.88% validation accuracy across 1,269 scans)",
      "2. Build preprocessing, Hadamard tissue gating & coordinate remapping in src/processor.py and src/inference.py",
      "3. Build HTML5 quad-view canvas workstation, ReportLab PDF export & SQLite audit log",
      "4. Harden containerization (non-root appuser, Release v3.0.0 downloader, liveness health monitor & 295 automated tests)"
    ]
  },

  developmentJourney: [
    {
      stage: "1. ML Modeling & Ensemble Calibration",
      summary: "Trained ConvNeXt-Small, InceptionV3, and DenseNet121 on 4 BraTS 2019 classes and calibrated soft voting with 10-pass TTA.",
      keyDecision: "Assigned ensemble voting weights (0.45 / 0.35 / 0.20 in runtime inference config after 0.00 gating on EffNet) using simplex calibration.",
      outcome: "Reached 98.88% diagnostic accuracy and 0.902 weakly-supervised Dice score."
    },
    {
      stage: "2. XAI Saliency & Viewport Coordinate Alignment",
      summary: "Built Brain-Masked Grad-CAM++ and decoupled canvas layers in static/js/app.js for dynamic Jet/Turbo/Inferno/Viridis colormaps.",
      keyDecision: "Remapped crop masks using extract_brain_region_bounds() back to original (h_orig, w_orig) dimensions so overlays never ghost.",
      outcome: "Client-side ROI threshold slider updates cleanly without extra backend inference round-trips."
    },
    {
      stage: "3. Low-Memory Container Hardening & Observability",
      summary: "Refactored eager import-time model loading into FastAPI lifespan background initialization with GET /health and scripts/download_models.py.",
      keyDecision: "Dropped redundant duplicate ConvNeXt Grad-CAM sub-models, set MALLOC_ARENA_MAX=2, and isolated models inside a named Docker volume.",
      outcome: "HTTP server binds in <1s without triggering Render health-check timeouts or container OOM spikes."
    },
    {
      stage: "4. CI/CD, Provenance Fixes & Testing",
      summary: "Added unit tests for logging, database edge cases, DICOM/MRI validation, and prediction provenance.",
      keyDecision: "Caught and fixed an invariant violation where missing artifact fallback 'N/A' contained '/' (changed to 'UNKNOWN').",
      outcome: "295 passed, 1 skipped recorded in CI baseline alongside flake8 and pip-audit checks."
    }
  ],

  technicalChallenges: [
    {
      title: "Dual-Layer Saliency Viewport Misalignment & Image Ghosting",
      problem: "Grad-CAM heatmap overlays shifted out of register against the underlying anatomical MRI slice.",
      whyDifficult: "Preprocessing cropped non-brain borders via Otsu contour bounds before model forward passes, changing aspect ratios relative to the original upload.",
      initialAttempt: "Resized the heatmap straight over the uncropped canvas element.",
      failedOutcome: "Overlay hotspots appeared offset from tumor boundaries, causing misleading visual ghosting.",
      rootCauseInvestigation: "Traced crop offsets inside src/processor.py and compared heatmap coordinates against original scan geometry.",
      solution: "Updated extract_brain_region_bounds() (commit f4b6e5f) to return exact (x1, y1, x2, y2) bounding coordinates and projected masks back into (h_orig, w_orig) space before serializing tumor_mask_b64.",
      verification: "Verified alignment across static canvas overlay rendering and explainability unit tests.",
      learned: "Every geometric preprocessing transform must keep inverse mapping coordinates when rendering clinical overlays."
    },
    {
      title: "Container OOM Spikes & Startup Health-Check Timeouts",
      problem: "Importing three Keras backbones synchronously blocked FastAPI port binding and exhausted container RAM.",
      whyDifficult: "~833 MB of weights plus duplicate sub-model graphs and default glibc memory arenas exceeded low-memory hosting tiers.",
      initialAttempt: "Loaded all models synchronously at module import time.",
      failedOutcome: "Render / container health probes timed out before uvicorn bound port 8000.",
      rootCauseInvestigation: "Inspected startup logs, TensorFlow CPU allocator behavior, and duplicate Grad-CAM graph allocation.",
      solution: "Moved initialization to async FastAPI lifespan hooks, switched to tensorflow-cpu + opencv-python-headless, removed duplicate ConvNeXt sub-model graphs, and tuned MALLOC_ARENA_MAX=2 (commit 45c7bf1).",
      verification: "Validated <1ms GET /health response immediately on startup and tested monitoring logic with 20 tests (96% module coverage).",
      learned: "Decoupling web process readiness from heavy ML weight hydration is essential on PaaS containers."
    },
    {
      title: "Docker Bind-Mount Masking & Provenance Path Invariant Bug",
      problem: "Pre-baked model paths were hidden when host volumes mounted /app/models, and provenance tests failed on 'N/A'.",
      whyDifficult: "Dockerfile VOLUME declarations create anonymous masks over build layers, while path-sanitization tests reject '/' in provenance strings.",
      initialAttempt: "Kept VOLUME /app/models in Dockerfile and used 'N/A' for missing model provenance fields.",
      failedOutcome: "Empty host dirs hid weights, and CI job failed test_model_provenance_sanitizes_internal_file_paths.",
      rootCauseInvestigation: "Audited Docker mount layering (commit 7a24877) and inspected CI stack trace from GitHub Actions.",
      solution: "Excluded /app/models from Dockerfile VOLUME, introduced named volume brain-tumor-models + scripts/download_models.py, and changed missing artifact strings from 'N/A' to 'UNKNOWN'.",
      verification: "Re-ran pytest test_prediction_traceability.py (15 passed) and flake8 (0 errors).",
      learned: "Atomic test invariants and volume mount precedence save hours of deployment debugging."
    }
  ],

  learningResources: [
    {
      name: "TensorFlow / Keras & FastAPI Official Documentation",
      kind: "Official Docs",
      howUsed: "Referenced custom Keras GradientTape workflows, model serialization (.keras), and FastAPI lifespan async context managers."
    },
    {
      name: "Additional Learning & Research Sources",
      kind: "Tutorial / Video",
      howUsed: "[TODO: List the specific papers, YouTube tutorials, Kaggle notebooks, or AI assistants you consulted while building BrainTumorXAI.]"
    }
  ],

  architectureDeepDive: {
    overview: "Python FastAPI inference server + HTML5 multi-layer Canvas workstation backed by SQLite SHA-256 audit provenance and named Docker volume weight caching.",
    workflowSteps: [
      "MRI / single-slice DICOM upload -> magic-byte MIME & dimension validation (src/security.py)",
      "Min-max normalization + Otsu brain contour crop retaining (x1, y1, x2, y2) bounds",
      "10-Pass TTA tri-ensemble classification (ConvNeXt-Small, InceptionV3, DenseNet121)",
      "Brain-Masked Grad-CAM++ Hadamard gating + coordinate remap -> tumor_mask_b64",
      "SQLite SHA-256 provenance logging + ReportLab clinical PDF export"
    ],
    securityConsiderations: [
      "Magic-byte MIME validation and image dimension limits preventing malformed payloads",
      "Non-root Docker appuser execution and rate-limiting / optional API key guard",
      "SHA-256 audit hashes + sanitized provenance artifact names ('UNKNOWN' vs raw paths)"
    ],
    performanceConsiderations: [
      "MALLOC_ARENA_MAX=2 + tensorflow-cpu + opencv-python-headless",
      "Client-side canvas colormap switching (Jet, Turbo, Inferno, Viridis) without re-running backend inference",
      "Async background model loading preserving <1ms GET /health probes"
    ]
  },

  implementationStatus: {
    implemented: [
      "Tri-ensemble MRI classification (4 classes) & 10-pass TTA soft voting",
      "Brain-Masked Grad-CAM++ with dynamic Otsu Hadamard gating",
      "Quad-view PACS canvas workstation, ReportLab PDF clinical reports & SQLite SHA-256 history",
      "One-command Docker Compose setup + automated GitHub Release v3.0.0 weight downloader"
    ],
    tested: [
      "Recorded baseline suite: 295 passed, 1 skipped across security, DICOM edge cases, ensemble uncertainty, reporting & DB resilience (2026-11-07).",
      "Health & monitor unit suite: 20 tests with 96% coverage."
    ],
    deployed: [
      "Render web service (`https://brain-tumor-xai-jf4z.onrender.com/`) and local Docker Compose workstation."
    ],
    limitationsAndPlanned: [
      "Browser 3D Multi-Planar Reconstruction (MPR) not yet implemented (single-slice DICOM + metadata parsing active).",
      "Batch MRI upload & triage queue tracked as pending Task 2.2 in TASKS.md."
    ]
  },

  reflection: {
    doDifferently: [
      "[TODO: Add what you would change in model serving or frontend structure if restarting from scratch.]"
    ],
    currentLimitations: [
      "Single-slice DICOM rendering instead of full volumetric 3D MPR viewer.",
      "~833 MB model footprint still requires careful memory budgeting on low-RAM CPU tiers."
    ],
    nextToExplore: [
      "Batch MRI triage queue (TASKS.md Task 2.2) and ONNX/quantized runtime acceleration."
    ]
  },

  interviewPrep: {
    pitch30s:
      "BrainTumorXAI is a full-stack medical MRI triage system that combines a tri-ensemble of ConvNeXt-Small, InceptionV3, and DenseNet121 with Brain-Masked Grad-CAM++ so predictions are accurate (98.88% on BraTS 2019 validation) and clinically interpretable without skull-edge artifacts, packaged with FastAPI, SQLite audit logs, ReportLab PDF reporting, and Docker.",
    story2m:
      "Standard MRI classifiers look great on accuracy tables, but raw Grad-CAM often lights up skull borders instead of tumor regions, and large deep learning containers frequently crash or timeout on commodity hosting. I paired three complementary CNN backbones with 10-pass TTA and Otsu Hadamard tissue gating to constrain saliency strictly inside cerebral tissue while keeping inverse bounding coordinates so overlays line up pixel-for-pixel on a quad-view HTML5 canvas. To make deployment practical without GPUs, I switched to async FastAPI lifespan model loading, stripped duplicate sub-models, set MALLOC_ARENA_MAX=2, and cached release weights cleanly in named Docker volumes.",
    deepDive5m:
      "Walking top-to-bottom: ingestion validates magic bytes and dimensions; preprocessing normalizes intensities and stores Otsu crop bounds (x1, y1, x2, y2). Inference runs ConvNeXt, InceptionV3, and DenseNet121 with calibrated weights and computes Brain-Masked Grad-CAM++ multiplied by the brain contour mask, then maps overlays back to full image coordinates so client-side canvas colormaps and threshold sliders respond interactively at zero backend cost. Operational hardening covers GET /health separation, Release v3.0.0 streaming weight downloads, SHA-256 SQLite audit provenance, and 295 automated pytest checks.",
    qa: [
      {
        category: "Technology Selection",
        question: "Why use a tri-ensemble instead of a single ConvNeXt model?",
        answer: "Different architectures capture complementary inductive biases—ConvNeXt local patch stems, Inception multi-scale filters, and DenseNet dense feature reuse—improving robustness across tumor shapes on BraTS 2019."
      },
      {
        category: "Challenge & Problem Solving",
        question: "How did you solve container startup timeouts with ~833 MB of weights?",
        answer: "Loaded models asynchronously in FastAPI lifespan background hooks while binding /health immediately (<1ms), switched to tensorflow-cpu, dropped redundant Grad-CAM graphs, and tuned MALLOC_ARENA_MAX=2."
      },
      {
        category: "Technical",
        question: "How does Brain-Masked Grad-CAM++ avoid skull-edge leakage?",
        answer: "A dynamic Otsu contour brain mask multiplies raw Grad-CAM++ saliency maps via Hadamard gating, suppressing non-cerebral bone activations before remapping back to original scan coordinates."
      },
      {
        category: "Architecture & Trade-offs",
        question: "Why adjust colormaps and thresholds on the HTML5 canvas client-side?",
        answer: "Sending one tumor_mask_b64 tensor lets clinicians switch Jet, Turbo, Inferno, or Viridis palettes and ROI thresholds instantaneously in the browser without re-running expensive server inference."
      },
      {
        category: "Follow-up",
        question: "What is the biggest current limitation of BrainTumorXAI?",
        answer: "The viewer currently handles single-slice DICOMs rather than full volumetric 3D MPR reconstruction, and batch triage queues remain queued work in TASKS.md."
      }
    ]
  }
};
