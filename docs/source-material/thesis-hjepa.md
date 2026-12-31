# Thesis Source Note: Edge Map-Free Visual Navigation with Hierarchical JEPA

> Extracted from Karol's signed B.Sc. thesis proposal (Dec 18, 2026).
> **Privacy guardrail:** Never publish student ID (`NIM`), advisor `NIP`, teammate `NIM`, or signatures.
> **Attribution guardrail:** Always credit **Zhang, Terver, Rabbat, LeCun & Balestriero (2026)** for the base `H-JEPA` architecture and **Balestriero et al. (2026)** for `CWM` factual residual reuse. Highlight **Karol's own work**: FPV closed-loop adaptation, asynchronous phase-lag projection, persistence-gated residual reuse (`E6`), and empirical solver & cost-geometry diagnostics.

## Verified Team Scope
- **Karol Yangqian Poetracahya:** Design, training, edge optimization, and closed-loop validation of map-free 3-level H-JEPA navigation and persistence-gated residual reuse on Hiwonder JetAuto.
- **Teammate (hardware track, not named without consent):** Hybrid ANN-SNN hardware datapath, synthesis, and PS-PL integration on AMD Kria KR260 FPGA.

## Exact Mathematical Entities (Lampiran A)
- **Base level (`ℓ = 1`):** Monocular RGB FPV `o_t` (128×128, ViT-Tiny/16, 64 tokens, `D = 192`) and 2-DOF unicycle action `a_t = (v_x, ω_z)` mapped via `z^(1)_t = E^(1)(o_t)`, `a^(1)_t = A^(1)(a_t)`.
- **Hierarchy (`L = 3`):** Strides `[s_1, s_2, s_3] = [1, 2, 2]`, pointwise window `w_ℓ = 1`, horizons `H = (2, 2, 6)` at `5 Hz` (`Δt = 0.2 s`), covering `24` steps (`4.8 s`) at Level 3 with `K_2 = K_3 = 1`.
- **Objectives:** Teacher-forced prediction loss `L_pred^(ℓ)` + `SIGReg` (Epps-Pulley 1D projections `T_EP`) + `IDM` loss `L_idm^(ℓ)` with stop-gradient `sg[a^(ℓ)_t]` + `Action-SIGReg` (`0.005`) for `ℓ > 1`.
- **Asynchronous phase-lag projection (Eq. A.9):** Commit width `ξ = 2` steps (`0.4 s`); forward state projection `ẑ^(1)_{t+ξ} = Roll^(1)(z^(1)_t, a^(1),*_{0:ξ-1})`, `ẑ^(ℓ)_{t+ξ} = E^(ℓ)(ẑ^(ℓ-1)_{t+ξ})`.
- **Persistence-gated residual reuse (Eq. A.10, inspired by CWM):**
  - One-step factual residual: `r_t = z^(1)_t - F^(1)(z^(1)_{t-1}, a_{t-1})`
  - EMA smoothing: `r̄_t = (1 - α) r̄_{t-1} + α r_t`
  - Binary gate `g_t^res ∈ {0, 1}` turns `1` **only** when `‖r̄_τ‖_2 > τ_res` **and** directional cosine `⟨r_τ, r̄_{τ-1}⟩ / (‖r_τ‖_2 ‖r̄_{τ-1}‖_2) > τ_cos` hold simultaneously for `k_persist ≥ 3` consecutive cycles.
  - Corrected prediction: `ẑ^(1),corr_{t+1}(a') = F^(1)(z^(1)_t, a') + g_t^res r̄_t`.

## Verified Preliminary Results (Lampiran C)
### C.1 Conv-VAE + GRU Feasibility (`karolyangqian/world_models`)
- 15,000 RGB `64×64` transitions (`5×5 m` MuJoCo arena, `10 Hz`, early 3-DOF test).
- Conv-VAE: MSE `0.00535`, PSNR `22.71 dB` (shows over-smoothing on obstacle edges).
- GRU (`T = 10`, `2,700` test sequences): latent MSE `0.0317`; cosine similarity `99.6%` at `H = 1`, `97.2%` at `H = 5`, drifting sharply after `H > 5`.

### C.2 Solver & Quantization Smoke Test (`L = 3, N = 5, seed = 42`, `karolyangqian/h_jepa`)
- **Visual AntMaze (`160-D`):**
  - `gd_cold_90` (A100, FP32): `60.0%` SR, `6,272.5 ms` mean (`872.1 MB` VRAM)
  - `gd_warm_20` (L4, FP16): `60.0%` SR, `2,763.1 ms` (`2.27×`, `383.7 MB` VRAM)
  - `cem_fwd` (L4, FP16): `20.0%` SR, `365.3 ms` (`17.17×`)
  - `mppi_fwd` (L4, FP16): `0.0%` SR, `167.8 ms` (`37.38×`, `333.7 MB` VRAM)
  - `mppi_w8a8_sim` (L4, PyTorch INT8 noise wrapper): `0.0%` SR, `310.5 ms` (`335.0 MB` VRAM)
- **OGBench Cube (`50-D`):**
  - `gd_cold_90` (A100, FP32): `100.0%` SR, `2,347.5 ms` (`938.6 MB` VRAM)
  - `gd_warm_20` (L4, FP16): `40.0%` SR, `1,008.8 ms` (`2.33×`, `333.4 MB` VRAM)
  - `cem_fwd` (L4, FP16): `0.0%` SR, `151.8 ms` (`15.46×`)
  - `mppi_fwd` (L4, FP16): `20.0%` SR, `85.6 ms` (`27.42×`, `335.7 MB` VRAM)
  - `mppi_w8a8_sim` (L4, PyTorch INT8 noise wrapper): `20.0%` SR, `147.8 ms` (`487.4 MB` VRAM)
- **Fact-check note:** Do NOT cite `24–35 MB INT8` unless corroborated elsewhere; Table C.1 reports `333–487 MB` PyTorch VRAM with simulated INT8 noise wrapper.

### C.3 Replication, Cost-Space Ablation & Monotonicity (`karolyangqian/cv-assignment-hjepa`, NVIDIA L4)
- **Depth curve (AntMaze, `N = 10`):**
  - `LeWM (L=1, 12.35M)`: `20.0 ± 12.7%` SR (paper `18.0 ± 3.5%`), `12.33 s`
  - `H-JEPA (L=2, 23.55M)`: `40.0 ± 15.5%` SR (paper `39.3 ± 3.7%`), `5.76 s`
  - `H-JEPA (L=3, 34.76M)`: `70.0 ± 14.5%` SR (paper `73.3 ± 3.5%`), `6.53 s`
- **Depth curve (OGBench Cube, `N = 50`):**
  - `LeWM (L=1, 11.29M)`: `24.0 ± 6.0%` SR (paper `32.0 ± 6.1%`), `2.86 s`
  - `H-JEPA (L=2, 23.22M)`: `66.0 ± 6.7%` SR (paper `47.3 ± 2.7%`), `2.50 s`
  - `H-JEPA (L=3*, 35.16M)`: `56.0 ± 7.0%` SR (paper `60.0 ± 5.0%`), `2.42 s` *(config `level3.horizon=1`)*
- **Cost-space monotonicity (`−ρ_S ± SE`, `N = 50` held-out):**
  - **AntMaze (navigation):** `L1 = 0.599 ± 0.037` → `L2 = 0.776 ± 0.028` → `L3 = 0.812 ± 0.029` (flat SR: `30.0%` → `40.0%` → `60.0%`, full hierarchical `L=3`: `70.0%`)
  - **OGBench Cube (negative control, manipulation):** `L1 = 0.537 ± 0.023` → `L2 = 0.405 ± 0.017` → `L3 = 0.346 ± 0.016` (flat SR: `30.0%` → `16.0%` → `10.0%`, full hierarchical `L=3*`: `56.0%`)
- **From-scratch training probe (L4 22 GB, BF16, batch 64):** `ant_hjepa_l3` = `12.37 GB`, `0.585 s/step`, projected `107.91 h` at paper scale (`8.5M` clips), justifying `50k–200k` transition corpus.

## Planned Closed-Loop Targets (Clearly Marked as Targets, Not Achieved Results)
- Replanning target: `≤ 180 ms` on Jetson Orin Nano `8 GB`, RAM `≤ 4.5 GB`.
- Evaluation corpus: `20` procedural MuJoCo DR layouts → zero-shot `P`-corridor (`50` episodes) + physical laboratory `P`-corridor (`10–15` episodes).
