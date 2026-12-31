# Karol Yangqian Poetracahya — Personal Portfolio Website Reference Brief

**Purpose:** Self-contained source of truth for an AI web-development agent building Karol's personal portfolio website (`https://karolyangqian.github.io`).
**Last Verified:** December 31, 2026 (WIB)
**Target Audience:** Frontier AI/Robotics labs (e.g., AMI Labs, Sea AI Lab, Woven by Toyota, NVIDIA Research), university PIs/admissions committees (NUS, NTU, ETH, HKUST, TU/e, U. Groningen, NAIST, OIST, KCL, MBZUAI), and deep-tech robotics engineering recruiters.

> **Important Guardrails for the Web Agent**
> - **Do NOT fabricate** peer-reviewed publications, arXiv IDs, citation counts, GitHub star counts, or unverified metrics.
> - **Do NOT expose private/sensitive fields** on the public site: omit student ID (`NIM`), date of birth, phone number (unless Karol explicitly opts in), passport status, and referee emails/details.
> - **Do NOT list internal scholarship/bond/visa strategy** (this is a public portfolio, not an application tracker).
> - Use exact phrasing: **"2nd Place IC Design (International Scope), PERURI Chip Hackathon 2026"** (do *not* write "second nationally").

---

## 1. Identity, Links & Positioning

- **Display Name:** Karol Yangqian Poetracahya
- **Role / Affiliation:** Final-Year Computer Science (Informatics) Student, School of Electrical Engineering and Informatics (STEI), Institut Teknologi Bandung (ITB)
- **Location:** Bandung / Jakarta, Indonesia *(open to relocation globally — Singapore, Japan, Europe, Taiwan, Hong Kong, Middle East)*
- **Expected Graduation:** B.Sc., 2027 *(Sep 2023 – Oct 2027 expected)*
- **Public Contact & Profiles:**
  - **Email:** `karolyangqian14@gmail.com`
  - **GitHub:** `https://github.com/karolyangqian`
  - **LinkedIn:** `https://www.linkedin.com/in/karol-yq`
  - **Website:** `https://karolyangqian.github.io`
  - **CV Downloads:** `[TODO: copy clean public PDFs into /public/cv/ — Robotics/Embodied AI CV & General Research CV]`
    - Source files (internal Drive — *do not expose private Drive URLs publicly without setting link sharing*): `CV_-_Karol_Yangqian_Poetracahya.pdf` (Robotics/Embodied AI) · `Karol_Yangqian_Poetracahya_CV_SEACrowd2027.pdf` (General Research)

### Ready-to-Use Hero Copy
- **Primary Tagline (pick one):**
  1. *Embodied AI, World Models & Real-Time Robotics — from latent planning to silicon.*
  2. *Building safe, latency-bounded world models and robot control systems that run on real edge hardware.*
  3. *CS Researcher & Robotics Engineer · Hierarchical JEPA · VLAs · Safety-Critical Control & FPGA/ASIC.*
- **Short Bio (2 sentences — for Hero / Meta Description):**
  > Final-year Informatics student at Institut Teknologi Bandung (GPA `3.88/4.00`) working on **hierarchical world models (H-JEPA)**, **vision-language-action (VLA) control**, and **hardware-verified safety** for real-time edge robotics. I bridge algorithmic AI research with deterministic deployment on Jetson GPUs, FPGAs, and custom ASIC safety gates.
- **Extended About Bio (~110 words — for About Section):**
  > I am an undergraduate researcher in Computer Science at STEI Institut Teknologi Bandung (ITB). My work sits at the intersection of **embodied AI, model-based planning, and resource-constrained deployment**: making learned world models and robot policies fast, reliable, and verifiably safe outside the cloud.
  >
  > My B.Sc. thesis investigates **edge map-free visual navigation with Hierarchical JEPA (`H-JEPA`)** on a Jetson Orin Nano 8GB. Beyond world models, I have led deep-learning control for dual-UAV cooperative manipulation (`MIKASA-VLA`), deployed quantized DRL flight controllers on an AMD Kria KR260 FPGA (`1.38 µs` inference), co-built a Control Barrier Function + 130 nm ASIC RTL safety gate (`Project GARDA`), and led a 40+ member national robotics team (`KRAI 2026`).

### Research Focus Pillars (4-Card Strip)
1. **World Models & Long-Horizon Planning** — Hierarchical JEPA (`H-JEPA`), latent-space dynamics, MPPI vs. gradient-based planning under edge compute budgets.
2. **Embodied AI & VLAs** — Cooperative multi-agent manipulation, vision-language-action fine-tuning (`SmolVLA`), sim-to-real transfer & failure-mode diagnosis.
3. **Safety-Critical Control & Edge Deployment** — Deep RL + PID cascades, Control Barrier Functions (CBF), INT8 quantization, FPGA (`KR260`, Cyclone V) & ASIC (`SG13G2 130 nm`) hardware-in-the-loop.
4. **Grounded Language & Evaluation Systems** — Hybrid RAG, reranking ablations, small-model QLoRA trade-offs, and reproducible benchmarking.

---

## 2. Education & Coursework

- **Institut Teknologi Bandung (ITB)** — *Bandung, Indonesia*
  - **Degree:** B.Sc. in Informatics (Computer Science), STEI
  - **Period:** September 2023 – October 2027 (Expected)
  - **Cumulative GPA:** **`3.88 / 4.00`** *(120 credit units completed)*
  - **B.Sc. Thesis:** *Edge Map-Free Visual Navigation with Hierarchical JEPA*
    - Advisors: Ir. Robithoh Annur, Ph.D. & Dr. Anggera Bayuwindra
  - **Selected Coursework (all `A` / 4.0):**
    - *AI & Robotics:* Machine Learning (`IF3270`), Artificial Intelligence (`IF3170`), Project on Robotics (`EL4034`), Human-Computer Interaction (`IF3151`)
    - *Systems & Compute:* Parallel & Distributed Systems (`IF3130`), Domain-Specific Computation (`IF3211`), Operating Systems (`IF2130`), Computer Networks (`IF2230`), Software Project (`IF3250`)
    - *Math & Theory:* Geometric & Linear Algebra (`IF2123`), Probability & Statistics (`IF2120`), Algorithm Strategy (`IF2211`), Algorithms & Data Structures (`IF2110`), Formal Language Theory & Automata (`IF2224`), Mathematics IA/IIA, Physics IA/IIA
- **Santa Ursula BSD High School** — *Tangerang Selatan, Indonesia* *(2020 – 2023, Science / MIPA)*
  - 1st Winner, SGU Mechatronics Competition · 4th Winner, Astra International Digital Innovation Competition

### Languages
- **Indonesian:** Native
- **English:** Fluent *(academic & technical writing; formal proficiency exam scheduled Jan 2027)*
- **German:** Intermediate (`B1`)
- **Mandarin:** Beginner

---

## 3. Featured Research & Flagship Projects

> Display these **5 flagship projects** prominently with metric badges, architecture tags, concise problem → method → result narrative, and links to GitHub (`https://github.com/karolyangqian/<repo>`). **Note:** Verify public visibility of each repo before shipping live links.

### 3.1. Edge Map-Free Visual Navigation with Hierarchical JEPA *(B.Sc. Thesis · Featured #1)*
- **Period:** Aug 2026 – Present · **Status:** Ongoing Thesis
- **Repos:** `tugas_akhir` · `h_jepa` · `cv-assignment-hjepa`
- **Role:** Sole Undergraduate Researcher (Advised by Ir. Robithoh Annur, Ph.D. & Dr. Anggera Bayuwindra)
- **Tags:** `World Models` `H-JEPA` `Latent Planning` `MPPI` `Edge AI` `Jetson Orin Nano` `PyTorch`
- **Summary:** Reproducing and stress-testing **H-JEPA** (*Zhang, Terver, Rabbat, LeCun & Balestriero, arXiv:2610.06805, 2026*) and latent visual-dynamics models for real-time, map-free mobile robot navigation on constrained edge hardware.
- **Key Verified Findings & Engineering Targets:**
  - Profiled pretrained H-JEPA (`L = 1, 2, 3`) on **Visual AntMaze** & **OGBench Cube**: gradient-based latent planning requires **`1.0–6.3 s/replan`**, whereas forward-only **MPPI** runs in **`86–168 ms`** (**`37.4×` speedup**, **`24–35 MB INT8`**) — but collapses to **`0–20%` success** in high-dimensional `50D–160D` action spaces.
  - Built and evaluated a **Conv-VAE / GRU** visual-dynamics baseline achieving **`22.71 dB` PSNR** and **`97.2%` cosine similarity** at horizon `H = 5`.
  - Architecting a 2-level **ViT-Tiny H-JEPA planner** (`SIGReg` + inverse-dynamics regularization) on **JetAuto / Jetson Orin Nano 8GB** layered above a `100 Hz` wheel PID and `20 Hz` LiDAR safety stop — targeting **`≤ 180 ms` replanning** and **`≤ 4.5 GB` RAM**.
- **Media Slot:** `[TODO: Latency vs. Success plot + JetAuto navigation GIF/video]`

### 3.2. `MIKASA-VLA` — Cooperative Dual-Quadrotor Slung-Beam Manipulation
- **Period:** Aug 2026 – Dec 2026 · **Course/Context:** `EL4033` Robotics
- **Repo:** `mikasa-vla`
- **Role:** Deep Learning Track Lead
- **Tags:** `VLA` `SmolVLA` `MuJoCo` `Multi-Agent Robotics` `Flow Matching` `LeRobot` `Statistics`
- **Summary:** Built a dual-quadrotor slung-beam manipulation benchmark in MuJoCo, collected **`359` DART demonstration episodes (`51,000` frames)** exported to **LeRobot** format, and fine-tuned **SmolVLA (`450M`)**.
- **Key Verified Results:**
  - Diagnosed **`0%` policy collapse** under **`0.4–0.6 kg` payload shifts** caused by inner-loop sag.
  - Integrated teammates' `Φ_coop` cooperative flow-matching guidance hook and ran **`940` paired rollouts**: lifted task success from **`31.7% → 95.0%`** (**McNemar `p < 0.001`**, only **`+5.24 ms`** hook overhead).
- **Media Slot:** `[TODO: Pending YouTube demo URL + rollout GIF]`

### 3.3. `uav-controller-drl` — 3D Quadrotor DRL with AMD Kria KR260 FPGA HIL
- **Period:** Oct 2026 – Nov 2026 *(active Dec 2026)*
- **Repo:** `uav-controller-drl`
- **Role:** Lead Developer
- **Tags:** `Deep RL` `PPO` `Control Theory` `FPGA` `AMD Kria KR260` `ONNX` `Fixed-Point C` `HIL`
- **Summary:** Cascaded **`50 Hz` PPO outer-loop** + **`500 Hz` rate PID** controller trained in MuJoCo and deployed as quantized fixed-point hardware-in-the-loop inference on an **AMD Kria KR260 FPGA**.
- **Key Verified Results:**
  - Domain randomization (`2.5 N` wind disturbances, mass shifts) cut hover error by **`62.2%`** (`35.6 cm → 13.5 cm`, **`85%` success rate**).
  - Quantized to **`9.36 KB` ONNX / Q8.8 fixed-point C**: **`1.38 µs` inference latency**, **`0.122 ms` closed-loop HIL UDP RTT**, **`99.77%` tracking accuracy**.
- **Media Slot:** `[TODO: HIL block diagram + step-response plot]`

### 3.4. `Project GARDA` & `IGOR` — Safety-Critical RL Controller on FPGA & 130 nm ASIC
- **Period:** Sep 2026 – Nov 2026 · **Award:** **2nd Place IC Design (International Scope), PERURI Chip Hackathon 2026** *(Team `iSeeDesignITB`)*
- **Repo:** `igor_ws`
- **Role:** Team Member / RL + Safety Control + Integration
- **Tags:** `Control Barrier Functions` `CL-DRL` `FPGA` `ASIC` `SG13G2 130nm` `RTL` `Safety Verification`
- **Summary:** End-to-end safety-verified control pipeline combining curriculum-learning DRL (`74`-input PPO, **`18,051` parameters**), **Control Barrier Function (CBF) QP** safety filtering, **DE10-Nano Cyclone V FPGA** acceleration, and an **IHP SG13G2 130 nm ASIC** RTL safety gate.
- **Key Verified Results:**
  - FPGA inference in **`138.32 µs` at `50 MHz`** (**`>140×` faster** than the `20 ms` control loop).
  - RTL safety gate passed **`98/98` physical UART checks** at `921600` baud (`4.59 ms` mean round-trip).
- **Media Slot:** `[TODO: Chip layout / DE10-Nano bench photo / architecture diagram]`

### 3.5. `DRAFT` — Dual-Source RAG & Small-Model QLoRA Ablation
- **Period:** Oct 2026 – Nov 2026
- **Repo:** `team-project-nlp`
- **Role:** ML / NLP Engineer
- **Tags:** `RAG` `LLM` `QLoRA` `DeBERTa` `FAISS` `BM25` `Evaluation` `GGUF`
- **Summary:** Built a 3-stage dual-source retrieval-augmented generation pipeline combining **DeBERTa-v3-small**, **FAISS (`bge-small-en-v1.5`)**, **BM25 RRF**, and a cross-encoder reranker with **Qwen2.5-3B QLoRA (`Q8_0 GGUF`)**.
- **Key Verified Results:**
  - Achieved **`100%` policy Hit@1 (`12/12`)** in retrieval evaluation.
  - 5-mode ablation exposed a critical alignment trade-off: naive SFT boosted stylistic similarity (**`0.21 → 0.61` ROUGE-L**) while degrading policy recall (**`0.92 → 0.69`**, and down to `0.24` with 2-shot prompting).

---

## 4. Additional Technical Projects (Compact Secondary Grid)

| Project / Repo | Focus & Stack | Verified Highlight |
| :--- | :--- | :--- |
| **`world_models`** | `PyTorch` `Conv-VAE` `GRU/RSSM` `TensorRT` | JetAuto latent world-model experiments & Jetson deployment scaffolding |
| **`amr_ws`** | `ROS 2 Humble` `Docker` `Micro-ROS` `Teensy` `Nav2` `YDLidar` | Full autonomous mobile robot stack with dual-YDLidar mapped to Labtek VII (ITB) |
| **`scientific-id-pack`** *(Dec 2026)* | `NLP` `Terminology` `Tooling` | Indonesian CS / AI / Robotics scientific terminology auditing plugin |
| **`Project Loka`** *(Jan–Apr 2025)* | `Multimodal LLM` `Scene Graphs` `Assistive AI` | **National Finalist, IEEE Sandbox: Healthcare Technology 2025** — multimodal scene-graph assistive app |
| **IF2123 Epipolar Geometry VO** | `Linear Algebra` `Computer Vision` | Course research paper on epipolar-geometry visual odometry |
| **IF2211 A\* ROS 2 Path Planning** | `Algorithms` `ROS 2` | Course research paper benchmarking A* navigation in ROS 2 |

---

## 5. Competitions, Awards & Leadership

### Honors & Competitions
- **2nd Place, IC Design (International Scope)** — *PERURI Chip Hackathon 2026* (`iSeeDesignITB`, Oct 2026)
- **K3 Safety Award** — *KRAI 2026 (Indonesian ABU Robot Contest)* (Team Lead, `Garudago ITB`)
- **Top 24 Nationally** — *KRAI 2025* (Control Division, `22`-member team; ROS 2 / Micro-ROS / 5G AiMesh / 2D LiDAR localization)
- **Top 26 Nationally** — *KRTI 2024 (Indonesian Flying Robot Contest)* (Robot Software Control Division, `Aksantara ITB`, Altigen Krasnala VTOL)
- **National Finalist** — *IEEE Sandbox: Healthcare Technology 2025* (`Project Loka`)
- **National Finalist** — *Samsung Innovation Campus Batch 7 (2025)*

### Leadership & Community
- **Team Lead, Garudago ITB (`KRAI 2026`)** — Led **`40+` students** across mechanical, electrical, and software divisions; cut build budget by **`70%`**, secured a larger workshop, and won the **K3 Safety Award**.
- **Cross-Division Engineering & Safety Coordinator** — *URO & Aksantara ITB* (2024 – 2026).
- **Data Science Academya Committee** — *Arkavidia 9.0, HMIF ITB* (Jan – May 2025).

---

## 6. Technical Skills Matrix

- **AI, World Models & Embodied Intelligence:** PyTorch, H-JEPA / JEPA, SIGReg, World Models (Conv-VAE, GRU/RSSM), SmolVLA / VLAs, LeRobot, Deep RL (PPO), Flow Matching, Imitation Learning, MPPI / Latent Planning, Eval & Statistical Testing (McNemar)
- **LLMs, NLP & Retrieval:** Hugging Face Transformers, QLoRA / PEFT, DeBERTa, Qwen2.5, FAISS, BM25 / RRF, Cross-Encoder Reranking, `llama.cpp` / GGUF
- **Robotics, Simulation & Control:** ROS 2 Humble, Nav2, Micro-ROS, MuJoCo, Teensy, LiDAR SLAM, PID, Control Barrier Functions (CBF QP), Domain Randomization, Hardware-in-the-Loop (HIL)
- **Edge AI, Hardware & Systems:** NVIDIA Jetson Orin Nano, TensorRT, ONNX Runtime, INT8 / Q8.8 Fixed-Point Quantization, AMD Kria KR260 FPGA, Intel DE10-Nano Cyclone V FPGA, IHP SG13G2 130 nm ASIC, RTL / UART Verification, C / C++, Python, Linux, Docker, Git

*(Do **not** use fake skill percentage bars like "PyTorch 95%". Use clean grouped tags/chips instead.)*

---

## 7. Recommended Website Structure & Design Direction

### Sitemap (Clean Single-Page + Dedicated Project Deep-Dive Views)
1. **Top Nav:** `Name/Mark` · `Research` · `Projects` · `Awards & Leadership` · `Notes` · `CV` · `Dark/Light Toggle`
2. **Hero:** Name, role, 1-line tagline, 2-sentence pitch, 2 primary CTAs (**`View Projects`**, **`Download CV`**), subtle icon links (`GitHub`, `LinkedIn`, `Email`), optional clean headshot `[TODO: photo]`.
3. **Research Pillars (4 compact cards):** World Models · Embodied AI & VLAs · Safety & Edge Hardware · Grounded LLMs & Evals.
4. **Featured Projects (5 expandable cards or `/projects/[slug]` detail pages):** Highlight **exact headline metrics** in monospace badges (e.g., `37.4× speedup`, `31.7% → 95.0%`, `1.38 µs`, `98/98 UART`, `100% Hit@1`). Include filter chips: `All` · `World Models` · `Robotics & VLA` · `FPGA / ASIC` · `LLM / RAG`.
5. **Other Projects (compact table or 3-col grid):** `world_models`, `amr_ws`, `scientific-id-pack`, `Project Loka`, VO & A* papers.
6. **Timeline — Education, Awards & Leadership:** Clean scannable vertical layout (no cluttered walls of text).
7. **Writing / Lab Notes (placeholder-ready):** Empty/coming-soon shelf designed for upcoming `H-JEPA` edge-planning technical blog post, arXiv preprint, and open-source PR notes.
8. **Skills & Languages:** Minimal categorized tag grid.
9. **Footer / Contact:** Clean email button (`karolyangqian14@gmail.com`) + copy-to-clipboard, GitHub, LinkedIn, `"Built by Karol Yangqian Poetracahya · Updated Dec 2026"`.

### Aesthetic & UX Direction
- **Vibe:** Modern frontier research-lab / systems-engineer portfolio (think *clean academic precision* — crisp typography, generous whitespace, subtle monospace metric callouts, minimal decorative noise).
- **Palette:** High-contrast dark mode (deep slate `#0B0F19` / `#111827`, crisp off-white text, cool cyan/sky accent `#38BDF8` — echoes Karol's light-blue preference) + equally polished light mode (`#FAFAFA` / `#0F172A` / `#0284C7`).
- **Typography:** Clean sans-serif for headings & prose (e.g., `Inter` or `Space Grotesk` / `Plus Jakarta Sans`) + `JetBrains Mono` for metrics, tags, and code identifiers.
- **Performance & Deployment:** Static-first build (`Astro`, `Next.js` static export, or `Vite + React`) deployable seamlessly to **GitHub Pages (`karolyangqian.github.io`)**. Ensure mobile responsiveness, fast LCP, semantic HTML, OpenGraph/Twitter meta tags, and accessible contrast.
- **Subtle Polish:** Smooth hover states, instant category filtering, copy-email toast, subtle scroll reveal (respect `prefers-reduced-motion`). No distracting 3D gimmicks that lag on mobile.

### Placeholder Asset Checklist (For Karol to Supply Later)
- [ ] Square portrait / headshot (`public/avatar.jpg`)
- [ ] `mikasa-vla` YouTube demo URL & short MP4/GIF
- [ ] `H-JEPA` latency vs. success chart & JetAuto setup photo/GIF
- [ ] `Project GARDA` / `KR260` hardware bench photo or architecture diagram (SVG/PNG)
- [ ] Public sanitized PDF copies of Robotics CV & General Research CV in `public/cv/`
- [ ] First technical blog post / lab note (`H-JEPA` on Edge Robots)
