export interface VerifiedLink {
  label: string;
  href: string;
  handle?: string;
  external?: boolean;
}

export interface ResearchPillar {
  index: string;
  title: string;
  summary: string;
}

export interface HonorItem {
  year: string;
  title: string;
  context: string;
  detail?: string;
}

export interface SecondaryProject {
  name: string;
  url?: string;
  period?: string;
  focus: string;
  highlight: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const profile = {
  fullName: 'Karol Yangqian Poetracahya',
  shortName: 'Karol Y Poetracahya',
  discipline: 'Embodied AI',
  role: 'Final-Year Computer Science Student',
  institution: 'STEI, Institut Teknologi Bandung',
  institutionShort: 'ITB, Bandung',
  location: 'Bandung / Jakarta, Indonesia',
  degree: 'B.Sc. in Informatics (Computer Science)',
  degreePeriod: 'Sep 2023 – Oct 2027 (Expected)',
  gpa: '3.88 / 4.00',
  email: 'karolyangqian14@gmail.com',
  heroEyebrowLines: [
    { index: '01', label: 'Core Research' },
    { index: '', label: 'Representation Learning & Embodied AI' },
  ],
  heroHeadline: 'World models and learning architectures for real-world action.',
  heroBio:
    'Final-year Informatics student at Institut Teknologi Bandung focusing on hierarchical world models (H\u2011JEPA), vision-language-action policies, and model-based planning. I design representations, learning algorithms, and evaluation systems that hold up under real\u2011world compute and safety constraints.',
  heroFooterLeft: ['STEI ITB, Bandung', 'B.Sc. Informatics, 2027'],
  heroFooterRight: 'GPA 3.88 / 4.00',
  extendedBio: [
    'I am an undergraduate researcher in Computer Science at the School of Electrical Engineering and Informatics (STEI), Institut Teknologi Bandung. My focus is representation learning, world models, model architecture, and decision-making algorithms: building learned systems that plan reliably and generalize beyond the lab.',
    'My B.Sc. thesis studies map-free visual navigation with Hierarchical JEPA (H-JEPA), profiling how planning algorithms and compact latent representations behave under tight compute budgets. Across team projects, I lead the algorithmic, learning, and evaluation layers, including dual-UAV cooperative VLA guidance (MIKASA-VLA), PPO-based flight control and domain randomization (uav-controller-drl), curriculum RL and Control Barrier Function safety modeling (Project IGOR, alongside teammates building the FPGA and 130 nm ASIC layers), neural obstacle-avoidance control for a 0.4 mW power-line drone chip (Project GARDA), and a 40+ member national robotics team (KRAI 2026).',
  ],
  thesis: {
    title: 'Edge Map-Free Visual Navigation with Hierarchical JEPA',
    advisors: ['Ir. Robithoh Annur, Ph.D.', 'Dr. Anggera Bayuwindra'],
  },
  updated: 'Dec 2026',
  // Only verified live URLs are included here. CV PDFs / Scholar / ORCID are omitted until verified in Plan 2.
  verifiedLinks: [
    {
      label: 'GitHub',
      href: 'https://github.com/karolyangqian',
      handle: 'github.com/karolyangqian',
      external: true,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/karol-yq',
      handle: 'linkedin.com/in/karol-yq',
      external: true,
    },
    {
      label: 'Email',
      href: 'mailto:karolyangqian14@gmail.com',
      handle: 'karolyangqian14@gmail.com',
      external: false,
    },
  ] satisfies VerifiedLink[],
  pillars: [
    {
      index: '01',
      title: 'Representation & World Models',
      summary:
        'Hierarchical JEPA (H-JEPA), latent-space dynamics, and planning trade-offs between gradient optimization and sampling under finite compute.',
    },
    {
      index: '02',
      title: 'Model Architecture & VLAs',
      summary:
        'Vision-language-action fine-tuning (SmolVLA), cooperative flow-matching guidance, and failure-mode diagnosis for multi-agent control.',
    },
    {
      index: '03',
      title: 'Learning, Control & Safety',
      summary:
        'Deep RL (PPO), curriculum learning, domain randomization, and Control Barrier Function filtering for reliable policy execution.',
    },
    {
      index: '04',
      title: 'Language, Retrieval & Evals',
      summary:
        'Hybrid RAG, reranking ablations, small-model QLoRA trade-offs, and statistically grounded evaluation.',
    },
  ] satisfies ResearchPillar[],
  honors: [
    {
      year: '2026',
      title: '2nd Place, IC Design (International Scope)',
      context: 'PERURI Chip Hackathon 2026, Team iSeeDesignITB (Project IGOR)',
      detail: '2nd of 98 teams across 41 universities.',
    },
    {
      year: '2026',
      title: '3rd Place (1,026 Registered Teams)',
      context: 'SENO Hackathon at KSTI 2026, Team iSeeDesignITB (Project GARDA)',
      detail: 'Only all-undergraduate team on the podium; exhibited at ITS Surabaya (Nov 10–13, 2026).',
    },
    {
      year: '2026',
      title: 'K3 Safety Award & Team Lead',
      context: 'KRAI 2026, Garudago ITB',
      detail: 'Led 40+ students across mechanical, electrical, and software divisions; reduced build budget by 70%.',
    },
    {
      year: '2025',
      title: 'Top 24 Nationally',
      context: 'KRAI 2025, Control Division',
      detail: '22-member team working on ROS 2, Micro-ROS, and 2D LiDAR localization.',
    },
    {
      year: '2025',
      title: 'National Finalist',
      context: 'IEEE Sandbox: Healthcare Technology 2025 (Project Loka)',
    },
    {
      year: '2025',
      title: 'National Finalist',
      context: 'Samsung Innovation Campus Batch 7',
    },
    {
      year: '2024',
      title: 'Top 26 Nationally',
      context: 'KRTI 2024, Aksantara ITB (Altigen Krasnala VTOL)',
      detail: 'Robot Software Control Division.',
    },
  ] satisfies HonorItem[],
  leadership: [
    {
      year: '2024 – 2026',
      title: 'Cross-Division Engineering & Safety Coordinator',
      context: 'URO & Aksantara ITB',
    },
    {
      year: '2025',
      title: 'Data Science Academya Committee',
      context: 'Arkavidia 9.0, HMIF ITB',
    },
  ] satisfies HonorItem[],
  secondaryProjects: [
    {
      name: 'world_models',
      url: 'https://github.com/karolyangqian/world_models',
      focus: 'PyTorch, Conv-VAE, GRU/RSSM, TensorRT',
      highlight: 'Initial Conv-VAE and GRU visual-dynamics feasibility study (22.71 dB PSNR, 97.2% cosine similarity at H = 5).',
    },
    {
      name: 'amr_ws',
      url: 'https://github.com/karolyangqian/amr_ws',
      focus: 'ROS 2 Humble, Docker, Micro-ROS, Teensy, Nav2',
      highlight: 'Autonomous mobile robot stack with dual-YDLidar mapped to Labtek VII (ITB).',
    },
    {
      name: 'scientific-id-pack',
      period: 'Dec 2026',
      focus: 'NLP, Terminology, Tooling',
      highlight: 'Indonesian CS, AI, and robotics scientific terminology auditing plugin.',
    },
    {
      name: 'Project Loka',
      period: 'Jan – Apr 2025',
      focus: 'Multimodal LLM, Scene Graphs, Assistive AI',
      highlight: 'National Finalist, IEEE Sandbox: Healthcare Technology 2025.',
    },
    {
      name: 'IF2123 Visual Odometry',
      focus: 'Linear Algebra, Computer Vision',
      highlight: 'Course research paper on epipolar-geometry visual odometry.',
    },
    {
      name: 'IF2211 A* Path Planning',
      focus: 'Algorithms, ROS 2',
      highlight: 'Course research paper benchmarking A* navigation in ROS 2.',
    },
  ] satisfies SecondaryProject[],
  skillGroups: [
    {
      category: 'AI, World Models & Embodied Intelligence',
      items: [
        'PyTorch',
        'H-JEPA / JEPA',
        'SIGReg',
        'Conv-VAE & GRU/RSSM',
        'SmolVLA / VLAs',
        'LeRobot',
        'Deep RL (PPO)',
        'Flow Matching',
        'MPPI / Latent Planning',
        'McNemar Statistical Testing',
      ],
    },
    {
      category: 'LLMs, NLP & Retrieval',
      items: [
        'Hugging Face Transformers',
        'QLoRA / PEFT',
        'DeBERTa',
        'Qwen2.5',
        'FAISS',
        'BM25 / RRF',
        'Cross-Encoder Reranking',
        'llama.cpp / GGUF',
      ],
    },
    {
      category: 'Robotics, Simulation & Control',
      items: [
        'ROS 2 Humble',
        'Nav2',
        'Micro-ROS',
        'MuJoCo',
        'Teensy',
        'LiDAR SLAM',
        'PID Cascades',
        'Control Barrier Functions (QP)',
        'Domain Randomization',
        'Hardware-in-the-Loop (HIL)',
      ],
    },
    {
      category: 'Systems, Deployment & Compute',
      items: [
        'Python',
        'C / C++',
        'Linux',
        'Docker',
        'ONNX Runtime',
        'TensorRT',
        'INT8 / Q8.8 Quantization',
        'NVIDIA Jetson Orin Nano',
        'AMD Kria KR260 & DE10-Nano FPGA HIL',
        'SG13G2 130 nm ASIC RTL Integration',
      ],
    },
  ] satisfies SkillGroup[],
  languages: [
    { name: 'Indonesian', level: 'Native' },
    { name: 'English', level: 'Fluent' },
    { name: 'German', level: 'Intermediate (B1)' },
    { name: 'Mandarin', level: 'Beginner' },
  ],
};
