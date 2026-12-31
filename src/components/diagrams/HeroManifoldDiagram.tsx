import React, { useEffect, useRef } from 'react';

// Deterministic PRNG so the observation point cloud is calm and reproducible
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface CloudPoint {
  x: number;
  y: number;
  z: number;
  r: number;
  alpha: number;
  phase: number;
  planeY: number;
  planeZ: number;
  linked: boolean;
}

const CYCLE_MS = 6800;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const smoothstep = (e0: number, e1: number, x: number) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

// Stage anchor coordinates (parallel isometric space, wide separation so cubes never overlap)
const CLOUD_CENTER_X = -1.26;
const PLANE_X = -0.66;
const PLANE_THICKNESS = 0.036;
const LATENT_POS: Vec3 = { x: -0.08, y: 0.0, z: 0.25 };
const PRED_X = 0.98;
const CUBE_HALF = 0.17;

// Three distinct action-conditioned future branches emerging from LATENT_POS
const BRANCHES = [
  { yEnd: 0.02, yBend: -0.09 },
  { yEnd: -0.58, yBend: -0.34 },
  { yEnd: 0.58, yBend: 0.34 },
];

const CUBE_VERTS: Vec3[] = [
  { x: -1, y: -1, z: -1 },
  { x: 1, y: -1, z: -1 },
  { x: 1, y: 1, z: -1 },
  { x: -1, y: 1, z: -1 },
  { x: -1, y: -1, z: 1 },
  { x: 1, y: -1, z: 1 },
  { x: 1, y: 1, z: 1 },
  { x: -1, y: 1, z: 1 },
];

const CUBE_EDGES: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

const OCTA_VERTS: Vec3[] = [
  { x: 1, y: 0, z: 0 },
  { x: -1, y: 0, z: 0 },
  { x: 0, y: 1, z: 0 },
  { x: 0, y: -1, z: 0 },
  { x: 0, y: 0, z: 1 },
  { x: 0, y: 0, z: -1 },
];

const OCTA_EDGES: Array<[number, number]> = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [4, 3], [3, 5], [5, 2],
];

function buildCloudPoints(): CloudPoint[] {
  const rand = mulberry32(42071);
  const pts: CloudPoint[] = [];

  const gauss = () => {
    const u1 = Math.max(rand(), 1e-6);
    const u2 = rand();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  };

  for (let i = 0; i < 210; i++) {
    const isCore = i < 120;
    const x = CLOUD_CENTER_X + gauss() * (isCore ? 0.14 : 0.25);
    const y = gauss() * (isCore ? 0.16 : 0.30);
    const z = 0.25 + gauss() * (isCore ? 0.15 : 0.28);

    const dist = Math.hypot(x - CLOUD_CENTER_X, y, z - 0.25);
    pts.push({
      x,
      y,
      z,
      r: isCore ? 1.05 + rand() * 1.15 : 0.8 + rand() * 0.85,
      alpha: Math.max(0.14, Math.min(0.64, 0.60 - dist * 0.54)),
      phase: rand() * Math.PI * 2,
      planeY: Math.max(-0.46, Math.min(0.46, y * 0.72)),
      planeZ: Math.max(0.0, Math.min(0.50, 0.25 + (z - 0.25) * 0.72)),
      linked: i % 8 === 0,
    });
  }
  return pts;
}

function manifoldZ(x: number, y: number): number {
  return 0.032 * Math.sin(x * 1.35) * Math.cos(y * 1.2) + 0.014 * Math.cos(x * 0.8 - y * 0.6);
}

function evalRollout(yEnd: number, yBend: number, t: number): Vec3 {
  const x = LATENT_POS.x + (PRED_X - LATENT_POS.x) * t;
  const y =
    (1 - t) * (1 - t) * LATENT_POS.y +
    2 * (1 - t) * t * yBend +
    t * t * yEnd;
  const arcLift = Math.sin(t * Math.PI) * 0.05;
  return { x, y, z: LATENT_POS.z + arcLift };
}

export default function HeroManifoldDiagram() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const obsLabelRef = useRef<HTMLSpanElement | null>(null);
  const latLabelRef = useRef<HTMLSpanElement | null>(null);
  const predLabelRef = useRef<HTMLSpanElement | null>(null);
  const pointerRef = useRef({
    targetYOffset: 0,
    targetYaw: 0,
    currentYOffset: 0,
    currentYaw: 0,
    hoverBranch: null as number | null,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cloud = buildCloudPoints();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const startTime = performance.now();

    const drawFrame = (now: number) => {
      const ptr = pointerRef.current;
      ptr.currentYOffset += (ptr.targetYOffset - ptr.currentYOffset) * 0.06;
      ptr.currentYaw += (ptr.targetYaw - ptr.currentYaw) * 0.05;

      const elapsed = reduceMotion ? CYCLE_MS * 0.78 : Math.max(0, now - startTime);
      const len = BRANCHES.length;
      const cycleIndex = reduceMotion ? 0 : Math.floor(elapsed / CYCLE_MS);
      const activeIdx =
        ptr.hoverBranch !== null
          ? ptr.hoverBranch
          : ((cycleIndex % len) + len) % len;
      const phase = reduceMotion ? 0.78 : (elapsed % CYCLE_MS) / CYCLE_MS;

      const branch = BRANCHES[activeIdx] ?? BRANCHES[0];
      const activeYEnd = branch.yEnd + ptr.currentYOffset;
      const activeYBend = branch.yBend + ptr.currentYOffset * 0.55;

      // Choreography envelopes (keep orange rollout gently visible throughout so it never stalls blank)
      const scanPulse = reduceMotion
        ? 0.55
        : smoothstep(0.0, 0.24, phase) * (1 - smoothstep(0.88, 1.0, phase));
      const traceProgress = reduceMotion
        ? 1.0
        : Math.max(0.26, easeInOutCubic(smoothstep(0.04, 0.62, phase)));
      const fadeOut = reduceMotion ? 1.0 : 0.42 + 0.58 * (1 - smoothstep(0.90, 1.0, phase));
      const lockPresence = reduceMotion ? 1.0 : smoothstep(0.54, 0.72, phase) * fadeOut;

      // Orthographic camera framing all 3 distinct horizontal stages cleanly
      const yaw = 0.56 + Math.sin(elapsed * 0.00024) * 0.018 + ptr.currentYaw;
      const pitch = 0.46;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      const isNarrow = width < 480;
      const scale = Math.min(width * (isNarrow ? 0.275 : 0.285), height * 0.57);
      const cx = width * (isNarrow ? 0.51 : 0.52);
      const cy = height * 0.58;

      const project = (pt: Vec3): [number, number, number] => {
        const rx = pt.x * cosY - pt.y * sinY;
        const ry = pt.x * sinY + pt.y * cosY;
        const sx = cx + rx * scale;
        const sy = cy + (ry * sinP - pt.z * cosP) * scale;
        const depth = ry * cosP + pt.z * sinP;
        return [sx, sy, depth];
      };

      // Keep the 3 bottom captions widened slightly and locked directly beneath their visual centers
      if (obsLabelRef.current && latLabelRef.current && predLabelRef.current) {
        const [ox] = project({ x: CLOUD_CENTER_X - 0.16, y: 0, z: 0.25 });
        const [lx] = project({ x: LATENT_POS.x, y: 0, z: 0.25 });
        const [px] = project({ x: PRED_X + 0.14, y: 0, z: 0.25 });
        obsLabelRef.current.style.left = `${(ox / width) * 100}%`;
        latLabelRef.current.style.left = `${(lx / width) * 100}%`;
        predLabelRef.current.style.left = `${(px / width) * 100}%`;
      }

      ctx.clearRect(0, 0, width, height);

      // 0. Whisper-quiet isometric floor grid spanning all three stages
      ctx.save();
      ctx.lineWidth = 0.75;
      ctx.strokeStyle = 'rgba(20, 20, 19, 0.075)';
      const xMin = -1.48;
      const xMax = 1.32;
      const yMin = -0.84;
      const yMax = 0.84;

      for (let i = 0; i <= 10; i++) {
        const x = xMin + ((xMax - xMin) * i) / 10;
        ctx.beginPath();
        for (let j = 0; j <= 16; j++) {
          const y = yMin + ((yMax - yMin) * j) / 16;
          const [sx, sy] = project({ x, y, z: manifoldZ(x, y) - 0.14 });
          if (j === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }
      for (let j = 0; j <= 6; j++) {
        const y = yMin + ((yMax - yMin) * j) / 6;
        ctx.beginPath();
        for (let i = 0; i <= 20; i++) {
          const x = xMin + ((xMax - xMin) * i) / 20;
          const [sx, sy] = project({ x, y, z: manifoldZ(x, y) - 0.14 });
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }
      ctx.restore();

      const planeHalfY = 0.50;
      const planeZ0 = -0.05;
      const planeZ1 = 0.56;

      // 1. STAGE 1 (OBSERVATION): Rays from particle cloud into the encoder plane
      ctx.save();
      for (let i = 0; i < cloud.length; i++) {
        const pt = cloud[i];
        if (!pt.linked) continue;
        const drift = reduceMotion ? 0 : Math.sin(elapsed * 0.00085 + pt.phase) * 0.011;
        const [x0, y0] = project({ x: pt.x + drift, y: pt.y, z: pt.z + drift * 0.5 });
        const [x1, y1] = project({ x: PLANE_X, y: pt.planeY, z: pt.planeZ });

        const a = 0.075 + 0.085 * scanPulse * (0.5 + 0.5 * Math.sin(phase * Math.PI * 2 + pt.phase));
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.strokeStyle = `rgba(20, 20, 19, ${a.toFixed(3)})`;
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }
      ctx.restore();

      // Dense volumetric point cloud (OBSERVATION)
      const projectedCloud = cloud.map((pt) => {
        const bob = reduceMotion ? 0 : Math.sin(elapsed * 0.0008 + pt.phase) * 0.011;
        const sway = reduceMotion ? 0 : Math.cos(elapsed * 0.00062 + pt.phase * 1.2) * 0.008;
        const [sx, sy, depth] = project({
          x: pt.x + sway,
          y: pt.y + bob * 0.6,
          z: pt.z + bob,
        });
        return { sx, sy, depth, r: pt.r, alpha: pt.alpha };
      });
      projectedCloud.sort((a, b) => a.depth - b.depth);

      // Reduce particle radius ~20% on mobile viewports so the cloud stays light and airy
      const particleScale = isNarrow ? 0.78 : 1.0;
      const particleAlphaScale = isNarrow ? 0.88 : 1.0;
      for (let i = 0; i < projectedCloud.length; i++) {
        const pnt = projectedCloud[i];
        ctx.beginPath();
        ctx.arc(pnt.sx, pnt.sy, pnt.r * particleScale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(20, 20, 19, ${(pnt.alpha * particleAlphaScale).toFixed(3)})`;
        ctx.fill();
      }

      // Helper to render crisp minimal orthographic wireframe cube volumes
      const drawWireCube = (
        center: Vec3,
        halfSize: number,
        rotAngle: number,
        style: 'solid' | 'ghost' | 'faint',
        opacity: number
      ) => {
        if (opacity <= 0.01) return;
        const cR = Math.cos(rotAngle);
        const sR = Math.sin(rotAngle);
        const cT = Math.cos(rotAngle * 0.4);
        const sT = Math.sin(rotAngle * 0.4);

        const xform = (v: Vec3): [number, number, number] => {
          const rx = v.x * cR - v.y * sR;
          const ry = v.x * sR + v.y * cR;
          const rz = v.z;
          const tx = rx * cT + rz * sT;
          const tz = -rx * sT + rz * cT;
          return project({
            x: center.x + tx * halfSize,
            y: center.y + ry * halfSize,
            z: center.z + tz * halfSize,
          });
        };

        const pts = CUBE_VERTS.map(xform);

        if (style === 'solid') {
          // Light translucent top face for subtle mass contrast on the latent state core
          const topFace = [pts[4], pts[5], pts[6], pts[7]];
          ctx.beginPath();
          topFace.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
          ctx.closePath();
          ctx.fillStyle = `rgba(20, 20, 19, ${(0.045 * opacity).toFixed(3)})`;
          ctx.fill();
        } else if (style === 'ghost') {
          const topFace = [pts[4], pts[5], pts[6], pts[7]];
          ctx.beginPath();
          topFace.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
          ctx.closePath();
          ctx.fillStyle = `rgba(20, 20, 19, ${(0.02 * opacity).toFixed(3)})`;
          ctx.fill();
        }

        CUBE_EDGES.forEach(([a, b]) => {
          const pA = pts[a];
          const pB = pts[b];
          const avgDepth = (pA[2] + pB[2]) * 0.5;
          const isFront = avgDepth > 0;

          ctx.beginPath();
          ctx.moveTo(pA[0], pA[1]);
          ctx.lineTo(pB[0], pB[1]);

          if (style === 'solid') {
            ctx.setLineDash([]);
            ctx.strokeStyle = `rgba(20, 20, 19, ${((isFront ? 0.88 : 0.42) * opacity).toFixed(3)})`;
            ctx.lineWidth = isFront ? 1.25 : 0.85;
          } else if (style === 'ghost') {
            ctx.setLineDash(isFront ? [] : [3, 3]);
            ctx.strokeStyle = `rgba(20, 20, 19, ${((isFront ? 0.48 : 0.24) * opacity).toFixed(3)})`;
            ctx.lineWidth = isFront ? 1.0 : 0.8;
          } else {
            ctx.setLineDash([2.5, 3.5]);
            ctx.strokeStyle = `rgba(110, 110, 106, ${((isFront ? 0.28 : 0.16) * opacity).toFixed(3)})`;
            ctx.lineWidth = 0.8;
          }
          ctx.stroke();
        });
        ctx.setLineDash([]);

        if (style === 'solid') {
          const octaPts = OCTA_VERTS.map((v) => xform({ x: v.x * 0.56, y: v.y * 0.56, z: v.z * 0.56 }));
          OCTA_EDGES.forEach(([a, b]) => {
            ctx.beginPath();
            ctx.moveTo(octaPts[a][0], octaPts[a][1]);
            ctx.lineTo(octaPts[b][0], octaPts[b][1]);
            ctx.strokeStyle = `rgba(20, 20, 19, ${(0.18 * opacity).toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          });
        }
      };

      // Extruded translucent vertical frosted encoder plane
      const bTL = project({ x: PLANE_X, y: -planeHalfY, z: planeZ1 });
      const bTR = project({ x: PLANE_X, y: planeHalfY, z: planeZ1 });
      const bBR = project({ x: PLANE_X, y: planeHalfY, z: planeZ0 });
      const bBL = project({ x: PLANE_X, y: -planeHalfY, z: planeZ0 });

      const fTL = project({ x: PLANE_X + PLANE_THICKNESS, y: -planeHalfY, z: planeZ1 });
      const fTR = project({ x: PLANE_X + PLANE_THICKNESS, y: planeHalfY, z: planeZ1 });
      const fBR = project({ x: PLANE_X + PLANE_THICKNESS, y: planeHalfY, z: planeZ0 });
      const fBL = project({ x: PLANE_X + PLANE_THICKNESS, y: -planeHalfY, z: planeZ0 });

      const drawPoly = (pts: Array<[number, number, number]>, fill: string, stroke: string, lw = 1) => {
        ctx.beginPath();
        pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.closePath();
        if (fill) {
          ctx.fillStyle = fill;
          ctx.fill();
        }
        if (stroke) {
          ctx.strokeStyle = stroke;
          ctx.lineWidth = lw;
          ctx.stroke();
        }
      };

      drawPoly([bTL, bTR, bBR, bBL], 'rgba(20, 20, 19, 0.025)', 'rgba(20, 20, 19, 0.16)', 0.85);
      for (let i = 0; i < cloud.length; i += 4) {
        const pt = cloud[i];
        const [sx, sy] = project({ x: PLANE_X + PLANE_THICKNESS * 0.5, y: pt.planeY, z: pt.planeZ });
        ctx.beginPath();
        ctx.arc(sx, sy, 1.0, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(20, 20, 19, ${(0.18 + 0.16 * scanPulse).toFixed(3)})`;
        ctx.fill();
      }
      if (scanPulse > 0.02) {
        const pz = planeZ0 + (planeZ1 - planeZ0) * clamp01((phase - 0.05) / 0.24);
        const [px0, py0] = project({ x: PLANE_X + PLANE_THICKNESS * 0.5, y: -planeHalfY + 0.04, z: pz });
        const [px1, py1] = project({ x: PLANE_X + PLANE_THICKNESS * 0.5, y: planeHalfY - 0.04, z: pz });
        ctx.beginPath();
        ctx.moveTo(px0, py0);
        ctx.lineTo(px1, py1);
        ctx.strokeStyle = `rgba(20, 20, 19, ${(0.22 * scanPulse).toFixed(3)})`;
        ctx.lineWidth = 0.95;
        ctx.stroke();
      }
      drawPoly([bTL, bTR, fTR, fTL], 'rgba(255, 255, 255, 0.42)', 'rgba(20, 20, 19, 0.22)', 0.85);
      drawPoly([bTR, fTR, fBR, bBR], 'rgba(20, 20, 19, 0.055)', 'rgba(20, 20, 19, 0.22)', 0.85);
      drawPoly([fTL, fTR, fBR, fBL], 'rgba(247, 247, 245, 0.34)', 'rgba(20, 20, 19, 0.34)', 1.0);

      // Filtered encoding rays converging cleanly from plane into the LATENT STATE cube center
      const [latSX, latSY] = project(LATENT_POS);
      ctx.save();
      for (let i = 0; i < cloud.length; i += 14) {
        const pt = cloud[i];
        const [x0, y0] = project({ x: PLANE_X + PLANE_THICKNESS, y: pt.planeY, z: pt.planeZ });
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(latSX, latSY);
        ctx.strokeStyle = `rgba(20, 20, 19, ${(0.085 + 0.08 * scanPulse).toFixed(3)})`;
        ctx.lineWidth = 0.72;
        ctx.stroke();
      }
      ctx.restore();

      // 2. STAGE 3 (PREDICTION): Draw 2 clearly visible counterfactual branches first (behind active arc)
      const latentRot = reduceMotion ? 0 : Math.sin(elapsed * 0.00025) * 0.05;
      BRANCHES.forEach((b, idx) => {
        if (idx === activeIdx) return;
        const altOpacity = reduceMotion ? 0.9 : 0.72 + 0.22 * Math.sin(elapsed * 0.0009 + idx * 1.9);
        ctx.save();
        ctx.beginPath();
        const steps = 36;
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const [sx, sy] = project(evalRollout(b.yEnd, b.yBend, t));
          if (s === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = `rgba(110, 110, 106, ${(0.44 * altOpacity).toFixed(3)})`;
        ctx.lineWidth = 1.0;
        ctx.setLineDash([4, 4.5]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // Faint alternative target wireframe outline
        const altEnd = evalRollout(b.yEnd, b.yBend, 1);
        drawWireCube(altEnd, CUBE_HALF * 0.78, latentRot * 0.7, 'faint', altOpacity * 0.95);
        const [ax, ay] = project(altEnd);
        ctx.beginPath();
        ctx.arc(ax, ay, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = '#F7F7F5';
        ctx.fill();
        ctx.strokeStyle = `rgba(110, 110, 106, ${(0.55 * altOpacity).toFixed(3)})`;
        ctx.lineWidth = 1.0;
        ctx.stroke();
      });

      // 3. Active International Orange trajectory curve originating at the LATENT STATE cube center
      if (traceProgress > 0.01) {
        ctx.save();
        const steps = 44;
        const maxS = Math.max(1, Math.floor(steps * traceProgress));
        let prevPt: [number, number] = [latSX, latSY];
        let lastPt: [number, number] = [latSX, latSY];

        ctx.beginPath();
        for (let s = 0; s <= maxS; s++) {
          const t = s / steps;
          const [sx, sy] = project(evalRollout(activeYEnd, activeYBend, t));
          if (s === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
          if (s === maxS - 1) prevPt = [sx, sy];
          lastPt = [sx, sy];
        }
        const [tx, ty] = project(evalRollout(activeYEnd, activeYBend, traceProgress));
        ctx.lineTo(tx, ty);
        prevPt = lastPt;
        lastPt = [tx, ty];

        ctx.strokeStyle = `rgba(224, 70, 0, ${(0.94 * fadeOut).toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Crisp minimalist arrowhead at tip
        if (traceProgress > 0.14) {
          const ang = Math.atan2(lastPt[1] - prevPt[1], lastPt[0] - prevPt[0]);
          const headLen = 6.5;
          ctx.beginPath();
          ctx.moveTo(tx - Math.cos(ang - 0.54) * headLen, ty - Math.sin(ang - 0.54) * headLen);
          ctx.lineTo(tx, ty);
          ctx.lineTo(tx - Math.cos(ang + 0.54) * headLen, ty - Math.sin(ang + 0.54) * headLen);
          ctx.strokeStyle = `rgba(224, 70, 0, ${(0.94 * fadeOut).toFixed(3)})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
        ctx.restore();
      }

      // 4. STAGE 2 (LATENT STATE): Crisp dark-charcoal wireframe cube sitting clearly above center label
      drawWireCube(LATENT_POS, CUBE_HALF, latentRot, 'solid', 1.0);
      ctx.beginPath();
      ctx.arc(latSX, latSY, 3.0, 0, Math.PI * 2);
      ctx.fillStyle = '#141413';
      ctx.fill();

      // 5. STAGE 3 (PREDICTION): Ghosted wireframe cube clearly separated to the right
      const destPos = evalRollout(activeYEnd, activeYBend, 1);
      const headPos = evalRollout(activeYEnd, activeYBend, Math.max(0.001, traceProgress));
      const predSpin = reduceMotion ? 0.12 : elapsed * 0.00022;

      // Subtle resting ghost volume at destination
      drawWireCube(destPos, CUBE_HALF * 0.96, predSpin, 'ghost', (0.36 + 0.64 * lockPresence) * fadeOut);
      // Gliding wireframe cube interpolating cleanly along the active branch once clear of the dark cube
      if (traceProgress > 0.34 && traceProgress < 0.99) {
        const glideFade = smoothstep(0.34, 0.52, traceProgress) * (1 - smoothstep(0.92, 1.0, traceProgress));
        drawWireCube(headPos, CUBE_HALF * (0.72 + 0.24 * traceProgress), predSpin + (1 - traceProgress) * 0.22, 'ghost', glideFade * fadeOut * 0.9);
      }

      // Breathing International Orange arrival ring & center node
      const [dx, dy] = project(destPos);
      if (lockPresence > 0.02) {
        const ringScale = 1 + (reduceMotion ? 0 : 0.12 * Math.sin(elapsed * 0.0022));
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(dx, dy, 13 * ringScale, 7.2 * ringScale, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(224, 70, 0, ${(0.4 * lockPresence).toFixed(3)})`;
        ctx.lineWidth = 0.95;
        ctx.setLineDash([2.5, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(dx, dy, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(224, 70, 0, ${((0.38 + 0.62 * lockPresence) * fadeOut).toFixed(3)})`;
      ctx.fill();

      if (!reduceMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    // Synchronous initial frame paint (never blank on load)
    drawFrame(startTime);
    if (!reduceMotion) {
      rafId = requestAnimationFrame(drawFrame);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    // Gentle camera sway + subtle steering toward vertical cursor band
    pointerRef.current.targetYaw = Math.max(-0.06, Math.min(0.06, nx * 0.11));
    pointerRef.current.targetYOffset = Math.max(-0.18, Math.min(0.18, ny * 0.32));

    if (nx > 0.1) {
      if (ny < -0.11) pointerRef.current.hoverBranch = 1;
      else if (ny > 0.11) pointerRef.current.hoverBranch = 2;
      else pointerRef.current.hoverBranch = 0;
    } else {
      pointerRef.current.hoverBranch = null;
    }
  };

  const handlePointerLeave = () => {
    pointerRef.current.targetYOffset = 0;
    pointerRef.current.targetYaw = 0;
    pointerRef.current.hoverBranch = null;
  };

  return (
    <div className="w-full flex flex-col gap-2">
      <div className="w-full aspect-[16/10] relative">
        <canvas
          ref={canvasRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="w-full h-full block cursor-crosshair"
          role="img"
          aria-label="Action-conditioned latent world model diagram: an observation point cloud is encoded through a frosted plane into a dark charcoal latent state wireframe cube, branching along two counterfactual dashed paths and one active International Orange rollout to a predicted ghosted wireframe cube."
        />
      </div>

      {/* Three ultra-subtle captions: clean 3-column spread on mobile, dynamic 1-to-1 stage alignment on sm+ */}
      <div className="flex items-center justify-between sm:hidden pt-1 pointer-events-none" aria-hidden="true">
        <span className="font-mono text-[9.5px] tracking-[0.05em] uppercase text-muted opacity-85">Observation</span>
        <span className="font-mono text-[9.5px] tracking-[0.05em] uppercase text-ink opacity-90">Latent State</span>
        <span className="font-mono text-[9.5px] tracking-[0.05em] uppercase text-accent-text opacity-90">Prediction</span>
      </div>
      <div className="hidden sm:block relative w-full h-5 pointer-events-none" aria-hidden="true">
        <span
          ref={obsLabelRef}
          className="meta-label absolute top-0 -translate-x-1/2 whitespace-nowrap opacity-80"
          style={{ left: '16%' }}
        >
          Observation
        </span>
        <span
          ref={latLabelRef}
          className="meta-label absolute top-0 -translate-x-1/2 whitespace-nowrap opacity-90 text-ink"
          style={{ left: '49%' }}
        >
          Latent State
        </span>
        <span
          ref={predLabelRef}
          className="meta-label absolute top-0 -translate-x-1/2 whitespace-nowrap text-accent-text opacity-90"
          style={{ left: '84%' }}
        >
          Prediction
        </span>
      </div>
    </div>
  );
}
