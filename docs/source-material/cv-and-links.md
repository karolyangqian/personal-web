# Verified Profile, Links & CV

> Source of truth derived from `profile-brief.md` (verified December 31, 2026).
> Agents must **never** invent URLs, peer-reviewed publications, arXiv IDs, citations, star counts, or unverified metrics.
> Do **not** publish private/sensitive data (NIM, DOB, phone, passport, referee details, internal scholarship/visa notes).

## Identity
- **Full Name:** Karol Yangqian Poetracahya
- **Short Role / Focus:** Embodied AI & Real-Time Robotics
- **Affiliation / Location:** School of Electrical Engineering and Informatics (STEI), Institut Teknologi Bandung (ITB) · Bandung / Jakarta, Indonesia
- **Degree & Expected Graduation:** B.Sc. in Informatics (Computer Science), Sep 2023 – Oct 2027 (Expected) · GPA `3.88 / 4.00`
- **Email:** `karolyangqian14@gmail.com`
- **Hero Headline Candidate:** *Embodied AI, World Models & Real-Time Robotics — from latent planning to silicon.*
- **Short Hero Bio:** Final-year Informatics student at Institut Teknologi Bandung (GPA `3.88/4.00`) working on hierarchical world models (`H-JEPA`), vision-language-action (`VLA`) control, and hardware-verified safety for real-time edge robotics. I bridge algorithmic AI research with deterministic deployment on Jetson GPUs, FPGAs, and custom ASIC safety gates.

## Verified Links
- **GitHub:** `https://github.com/karolyangqian`
- **LinkedIn:** `https://www.linkedin.com/in/karol-yq`
- **Google Scholar:** TBD
- **ORCID:** TBD
- **CV PDF Path (Robotics / Embodied AI):** TBD (place sanitized PDF in `/public/cv/`)
- **CV PDF Path (General Research):** TBD (place sanitized PDF in `/public/cv/`)
- **Deployment Target:** Vercel (remote: `https://github.com/karolyangqian/personal-web.git`)

## Featured Research & Flagship Projects
*(Verify public visibility of each GitHub repo before enabling live repo links.)*

1. **Edge Map-Free Visual Navigation with Hierarchical JEPA** *(B.Sc. Thesis · Featured #1)*
   - **Period:** Aug 2026 – Present · **Status:** Ongoing Thesis
   - **Advisors:** Ir. Robithoh Annur, Ph.D. & Dr. Anggera Bayuwindra
   - **Public Repos (verified Dec 31, 2026):** `https://github.com/karolyangqian/h_jepa`, `https://github.com/karolyangqian/cv-assignment-hjepa`
   - **Private / Unlisted Repos:** `tugas_akhir`
   - **Verified Highlights:** See `docs/source-material/thesis-hjepa.md` (extracted from signed proposal PDF). Note: `24–35 MB INT8` was dropped because Table C.1 reports `335.0–487.4 MB` PyTorch VRAM with simulated INT8 noise wrapper.
   - **Reference Papers:** Zhang, Terver, Rabbat, LeCun & Balestriero (`arXiv:2610.06805`, 2026) and Balestriero et al. (2026, CWM) — cited as base/inspiration work, not authored by Karol.

2. **MIKASA-VLA — Cooperative Dual-Quadrotor Slung-Beam Manipulation**
   - **Period:** Aug 2026 – Dec 2026 · **Context:** `EL4033` Robotics · **Role:** Deep Learning Track Lead
   - **Repo (verify visibility):** `mikasa-vla`
   - **Verified Highlights:** `359` DART demonstration episodes (`51,000` frames) in LeRobot format; fine-tuned SmolVLA (`450M`); `Φ_coop` cooperative flow-matching hook lifted task success from `31.7% → 95.0%` across `940` paired rollouts (McNemar `p < 0.001`, `+5.24 ms` hook overhead).
   - **Demo URL:** TBD (YouTube URL pending)

3. **uav-controller-drl — 3D Quadrotor DRL with AMD Kria KR260 FPGA HIL**
   - **Period:** Oct 2026 – Nov 2026 (active Dec 2026) · **Role:** Lead Developer
   - **Repo (verify visibility):** `uav-controller-drl`
   - **Verified Highlights:** `50 Hz` PPO outer-loop + `500 Hz` rate PID in MuJoCo; domain randomization cut hover error by `62.2%` (`35.6 cm → 13.5 cm`, `85%` success); quantized `9.36 KB` ONNX / Q8.8 fixed-point C achieving `1.38 µs` inference, `0.122 ms` closed-loop HIL UDP RTT, `99.77%` tracking accuracy.

4. **Project GARDA & IGOR — Safety-Critical RL Controller on FPGA & 130 nm ASIC**
   - **Period:** Sep 2026 – Nov 2026 · **Award:** 2nd Place IC Design (International Scope), PERURI Chip Hackathon 2026 (Team `iSeeDesignITB`)
   - **Repo (verify visibility):** `igor_ws`
   - **Verified Highlights:** `74`-input PPO (`18,051` parameters) + CBF QP safety filter + DE10-Nano Cyclone V FPGA (`138.32 µs` at `50 MHz`, `>140×` faster than `20 ms` control loop) + IHP SG13G2 `130 nm` ASIC RTL safety gate (`98/98` physical UART checks at `921600` baud, `4.59 ms` mean round-trip).

5. **DRAFT — Dual-Source RAG & Small-Model QLoRA Ablation**
   - **Period:** Oct 2026 – Nov 2026 · **Role:** ML / NLP Engineer
   - **Repo (verify visibility):** `team-project-nlp`
   - **Verified Highlights:** DeBERTa-v3-small + FAISS (`bge-small-en-v1.5`) + BM25 RRF + cross-encoder + Qwen2.5-3B QLoRA (`Q8_0 GGUF`); `100%` policy Hit@1 (`12/12`); 5-mode ablation showed ROUGE-L `0.21 → 0.61` vs. policy recall drop `0.92 → 0.69` (`0.24` with 2-shot).

## Additional Projects
- `world_models` — PyTorch Conv-VAE / GRU-RSSM / TensorRT JetAuto scaffolding
- `amr_ws` — ROS 2 Humble, Docker, Micro-ROS, Teensy, Nav2, dual-YDLidar Labtek VII (ITB)
- `scientific-id-pack` (Dec 2026) — Indonesian CS/AI/Robotics terminology auditing plugin
- `Project Loka` (Jan–Apr 2025) — National Finalist, IEEE Sandbox: Healthcare Technology 2025
- `IF2123` Epipolar Geometry VO course research paper
- `IF2211` A* ROS 2 Path Planning course research paper

## Honors, Awards & Leadership
- **2nd Place IC Design (International Scope), PERURI Chip Hackathon 2026** (`iSeeDesignITB`, Oct 2026)
- **K3 Safety Award**, KRAI 2026 — Team Lead, Garudago ITB (`40+` students, `70%` budget reduction)
- **Top 24 Nationally**, KRAI 2025 — Control Division (`22`-member team)
- **Top 26 Nationally**, KRTI 2024 — Robot Software Control Division (`Aksantara ITB`, Altigen Krasnala VTOL)
- **National Finalist**, IEEE Sandbox: Healthcare Technology 2025 (`Project Loka`)
- **National Finalist**, Samsung Innovation Campus Batch 7 (2025)
- **Cross-Division Engineering & Safety Coordinator**, URO & Aksantara ITB (2024 – 2026)
- **Data Science Academya Committee**, Arkavidia 9.0, HMIF ITB (Jan – May 2025)
