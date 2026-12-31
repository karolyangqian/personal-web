import React, { useState } from 'react';

type LevelKey = 'L1' | 'L2' | 'L3';

interface LevelDatum {
  key: LevelKey;
  label: string;
  antRho: number;
  antSe: number;
  antFlatSr: string;
  antNote?: string;
  cubeRho: number;
  cubeSe: number;
  cubeFlatSr: string;
  cubeNote?: string;
}

const DATA: LevelDatum[] = [
  {
    key: 'L1',
    label: 'L1',
    antRho: 0.599,
    antSe: 0.037,
    antFlatSr: '30.0%',
    cubeRho: 0.537,
    cubeSe: 0.023,
    cubeFlatSr: '30.0%',
  },
  {
    key: 'L2',
    label: 'L2',
    antRho: 0.776,
    antSe: 0.028,
    antFlatSr: '40.0%',
    cubeRho: 0.405,
    cubeSe: 0.017,
    cubeFlatSr: '16.0%',
  },
  {
    key: 'L3',
    label: 'L3',
    antRho: 0.812,
    antSe: 0.029,
    antFlatSr: '60.0%',
    antNote: 'Full hierarchical 70.0%',
    cubeRho: 0.346,
    cubeSe: 0.016,
    cubeFlatSr: '10.0%',
    cubeNote: 'Full hierarchical 56.0%* (2 active levels)',
  },
];

// Chart geometry inside 680x320 SVG viewBox (airy margins for direct end-labels)
const VIEW_W = 680;
const VIEW_H = 310;
const PAD_L = 56;
const PAD_R = 196;
const PAD_T = 30;
const PAD_B = 46;

const Y_MIN = 0.25;
const Y_MAX = 0.90;
const Y_TICKS = [0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];

const plotW = VIEW_W - PAD_L - PAD_R;
const plotH = VIEW_H - PAD_T - PAD_B;

const xAt = (idx: number) => PAD_L + (idx / (DATA.length - 1)) * plotW;
const yAt = (val: number) => PAD_T + ((Y_MAX - val) / (Y_MAX - Y_MIN)) * plotH;

const polyPath = (getter: (d: LevelDatum) => number) =>
  DATA.map((d, i) => `${i === 0 ? 'M' : 'L'} ${xAt(i).toFixed(1)} ${yAt(getter(d)).toFixed(1)}`).join(' ');

export default function CostGeometryPlot() {
  // Default resting state is L3 so mobile and non-hovering readers see exact values immediately
  const [active, setActive] = useState<LevelKey>('L3');
  const activeIdx = DATA.findIndex((d) => d.key === active);
  const current = DATA[activeIdx] ?? DATA[2];

  const antEndX = xAt(2);
  const antEndY = yAt(DATA[2].antRho);
  const cubeEndX = xAt(2);
  const cubeEndY = yAt(DATA[2].cubeRho);

  return (
    <div className="w-full flex flex-col gap-5 select-none">
      {/* Main Tufte-style SVG plot */}
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="w-full h-auto block overflow-visible"
        role="img"
        aria-label="Paired slope and error-bar plot comparing temporal cost monotonicity across latent hierarchy levels L1, L2, and L3. Visual AntMaze navigation rises from 0.599 to 0.812 while OGBench Cube manipulation falls from 0.537 to 0.346."
      >
        <title>Temporal cost monotonicity across hierarchy levels L1, L2, and L3</title>

        {/* Quiet horizontal gridlines & left Y-axis ticks */}
        <g aria-hidden="true">
          {Y_TICKS.map((tick) => {
            const y = yAt(tick);
            const isBase = Math.abs(tick - 0.3) < 0.001;
            return (
              <g key={tick}>
                <line
                  x1={PAD_L}
                  y1={y}
                  x2={PAD_L + plotW}
                  y2={y}
                  stroke={isBase ? 'rgba(20, 20, 19, 0.22)' : 'rgba(20, 20, 19, 0.075)'}
                  strokeWidth={isBase ? 0.9 : 0.75}
                  vectorEffect="non-scaling-stroke"
                />
                <text
                  x={PAD_L - 12}
                  y={y + 3.5}
                  textAnchor="end"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="11.5"
                  fill="var(--color-muted)"
                >
                  {tick.toFixed(1)}
                </text>
              </g>
            );
          })}
          {/* Subtle top Y-axis unit label (proper tspan subscript, zero ASCII underscore) */}
          <text
            x={PAD_L - 12}
            y={PAD_T - 12}
            textAnchor="end"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10.5"
            letterSpacing="0.04em"
            fill="var(--color-muted)"
          >
            −ρ<tspan dy="2.5" fontSize="7.5">S</tspan>
          </text>
        </g>

        {/* Active vertical hairline guide */}
        <line
          x1={xAt(activeIdx)}
          y1={PAD_T}
          x2={xAt(activeIdx)}
          y2={VIEW_H - PAD_B}
          stroke="rgba(20, 20, 19, 0.26)"
          strokeWidth="1"
          strokeDasharray="2.5 3"
          vectorEffect="non-scaling-stroke"
          aria-hidden="true"
        />

        {/* OGBench Cube (negative control, dashed grayscale) */}
        <path
          d={polyPath((d) => d.cubeRho)}
          fill="none"
          stroke="var(--color-linework)"
          strokeWidth="1.35"
          strokeDasharray="4 4"
          vectorEffect="non-scaling-stroke"
        />
        {DATA.map((d, i) => {
          const x = xAt(i);
          const y = yAt(d.cubeRho);
          const yTop = yAt(d.cubeRho + d.cubeSe);
          const yBot = yAt(d.cubeRho - d.cubeSe);
          const isAct = d.key === active;
          return (
            <g key={`cube-${d.key}`} aria-hidden="true">
              <line
                x1={x}
                y1={yTop}
                x2={x}
                y2={yBot}
                stroke="var(--color-linework)"
                strokeWidth="1"
                strokeOpacity={isAct ? 0.9 : 0.55}
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1={x - 3.5}
                y1={yTop}
                x2={x + 3.5}
                y2={yTop}
                stroke="var(--color-linework)"
                strokeWidth="1"
                strokeOpacity={isAct ? 0.9 : 0.55}
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1={x - 3.5}
                y1={yBot}
                x2={x + 3.5}
                y2={yBot}
                stroke="var(--color-linework)"
                strokeWidth="1"
                strokeOpacity={isAct ? 0.9 : 0.55}
                vectorEffect="non-scaling-stroke"
              />
              <circle
                cx={x}
                cy={y}
                r={isAct ? 4.4 : 3.3}
                fill="var(--color-canvas)"
                stroke="var(--color-linework)"
                strokeWidth={isAct ? 1.6 : 1.25}
                vectorEffect="non-scaling-stroke"
              />
            </g>
          );
        })}

        {/* Visual AntMaze (single semantic accent using global CSS var(--accent)) */}
        <path
          d={polyPath((d) => d.antRho)}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.75"
          vectorEffect="non-scaling-stroke"
        />
        {DATA.map((d, i) => {
          const x = xAt(i);
          const y = yAt(d.antRho);
          const yTop = yAt(d.antRho + d.antSe);
          const yBot = yAt(d.antRho - d.antSe);
          const isAct = d.key === active;
          return (
            <g key={`ant-${d.key}`} aria-hidden="true">
              <line
                x1={x}
                y1={yTop}
                x2={x}
                y2={yBot}
                stroke="var(--accent)"
                strokeWidth="1.05"
                strokeOpacity={isAct ? 0.9 : 0.5}
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1={x - 3.5}
                y1={yTop}
                x2={x + 3.5}
                y2={yTop}
                stroke="var(--accent)"
                strokeWidth="1.05"
                strokeOpacity={isAct ? 0.9 : 0.5}
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1={x - 3.5}
                y1={yBot}
                x2={x + 3.5}
                y2={yBot}
                stroke="var(--accent)"
                strokeWidth="1.05"
                strokeOpacity={isAct ? 0.9 : 0.5}
                vectorEffect="non-scaling-stroke"
              />
              {isAct && (
                <circle
                  cx={x}
                  cy={y}
                  r={8.5}
                  fill="none"
                  stroke="var(--accent)"
                  strokeOpacity="0.32"
                  strokeWidth="1"
                  strokeDasharray="2 2.5"
                  vectorEffect="non-scaling-stroke"
                />
              )}
              <circle
                cx={x}
                cy={y}
                r={isAct ? 4.4 : 3.4}
                fill="var(--accent)"
              />
            </g>
          );
        })}

        {/* Direct Tufte right-hand end labels (zero legend boxes) */}
        <g aria-hidden="true">
          <text
            x={antEndX + 16}
            y={antEndY - 3}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="11"
            fontWeight="500"
            letterSpacing="0.06em"
            fill="var(--accent-text)"
          >
            VISUAL ANTMAZE
          </text>
          <text
            x={antEndX + 16}
            y={antEndY + 12}
            fontFamily="Instrument Sans, sans-serif"
            fontSize="12"
            fill="var(--color-muted)"
          >
            Navigation · 0.812
          </text>

          <text
            x={cubeEndX + 16}
            y={cubeEndY - 3}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="11"
            fontWeight="500"
            letterSpacing="0.06em"
            fill="var(--color-ink)"
          >
            OGBENCH CUBE
          </text>
          <text
            x={cubeEndX + 16}
            y={cubeEndY + 12}
            fontFamily="Instrument Sans, sans-serif"
            fontSize="12"
            fill="var(--color-muted)"
          >
            Manipulation (control) · 0.346
          </text>
        </g>

        {/* Bottom X-axis level labels */}
        {DATA.map((d, i) => {
          const x = xAt(i);
          const isAct = d.key === active;
          return (
            <text
              key={`tick-${d.key}`}
              x={x}
              y={VIEW_H - 18}
              textAnchor="middle"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="12"
              fontWeight={isAct ? '500' : '400'}
              letterSpacing="0.06em"
              fill={isAct ? 'var(--color-ink)' : 'var(--color-muted)'}
            >
              {d.label}
            </text>
          );
        })}

        {/* Invisible wide pointer hit targets for effortless hover/tap across L1–L3 */}
        {DATA.map((d, i) => {
          const hitW = plotW / 2;
          const x = Math.max(0, xAt(i) - hitW / 2);
          return (
            <rect
              key={`hit-${d.key}`}
              x={x}
              y={PAD_T - 8}
              width={hitW}
              height={plotH + 36}
              fill="transparent"
              className="cursor-pointer"
              onPointerEnter={() => setActive(d.key)}
              onClick={() => setActive(d.key)}
            />
          );
        })}
      </svg>

      {/* Quiet hairline readout row (fixed min-height prevents layout shift between L1/L2/L3) */}
      <div className="pt-4 border-t border-hairline flex flex-col sm:flex-row sm:items-start justify-between gap-4 min-h-[9.25rem] sm:min-h-[5.1rem]">
        <div className="flex items-center gap-5" role="group" aria-label="Select hierarchy level">
          <span className="meta-label">Level</span>
          <div className="flex items-center gap-4">
            {DATA.map((d) => {
              const isAct = d.key === active;
              return (
                <button
                  key={d.key}
                  type="button"
                  onClick={() => setActive(d.key)}
                  aria-pressed={isAct}
                  className="font-mono text-[0.75rem] tracking-[0.06em] uppercase pb-0.5 cursor-pointer transition-colors"
                  style={{
                    color: isAct ? 'var(--color-ink)' : 'var(--color-muted)',
                    borderBottom: isAct
                      ? '1.5px solid var(--accent)'
                      : '1px solid transparent',
                  }}
                >
                  {d.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 sm:text-right tabular-nums">
          <div className="flex flex-col gap-0.5">
            <span
              className="font-mono text-[0.65625rem] tracking-[0.07em] uppercase"
              style={{ color: 'var(--accent-text)' }}
            >
              AntMaze {current.key}
            </span>
            <span className="font-sans text-[0.875rem] text-ink">
              −ρ<sub>S</sub> = {current.antRho.toFixed(3)} ± {current.antSe.toFixed(3)}
              {', '}Flat SR {current.antFlatSr}
            </span>
            {current.antNote && (
              <span className="font-mono text-[0.65625rem] tracking-[0.04em] text-muted">
                {current.antNote} (Table B)
              </span>
            )}
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-[0.65625rem] tracking-[0.07em] uppercase text-muted">
              OGBench Cube {current.key}
            </span>
            <span className="font-sans text-[0.875rem] text-ink">
              −ρ<sub>S</sub> = {current.cubeRho.toFixed(3)} ± {current.cubeSe.toFixed(3)}
              {', '}Flat SR {current.cubeFlatSr}
            </span>
            {current.cubeNote && (
              <span className="font-mono text-[0.65625rem] tracking-[0.04em] text-muted">
                {current.cubeNote}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
