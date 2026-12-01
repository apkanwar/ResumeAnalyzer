"use client";
import { useId } from 'react';

function scoreColor(v) {
  const n = Number(v) || 0;
  if (n >= 80) return "text-green-600";
  if (n >= 60) return "text-amber-500";
  return "text-red-600";
}

function strokeColor(v) {
  const n = Number(v) || 0;
  if (n >= 80) return "#16a34a"; // green-600
  if (n >= 60) return "#f59e0b"; // amber-500
  return "#dc2626"; // red-600
}

export function ScoreRing({ value = 0, label = "", size = 120, stroke = 12, className = "", color }) {
  const radius = (size - stroke) / 2;
  const circ = 2 * Math.PI * radius;
  const numeric = Number(value);
  const hasValue = value !== null && value !== undefined && Number.isFinite(numeric);
  const pct = hasValue ? Math.max(0, Math.min(100, numeric)) : 0;
  const dash = (pct / 100) * circ;
  const ringStroke = color ?? (hasValue ? strokeColor(pct) : "#e5e7eb");

  const tooltips = {
    Objective: "Structural Completeness, Clarity, Required Sections.",
    Subjective: "Tone, Persuasiveness, Storytelling.",
    Design: "Layout, Readability, Scannability.",
    Employer: "Relevance to target role and industry.",
  };
  const tip = tooltips[label] || `${label} score details.`;
  const tipId = useId();

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      {label &&
        // Lightweight tooltip (replaces MUI): shows on hover, keyboard focus,
        // and tap, and is exposed to screen readers via aria-describedby.
        <div className="group relative flex flex-row items-center text-lg font-bold">
          <h2
            tabIndex={0}
            aria-describedby={tipId}
            className={`${scoreColor(pct)} cursor-help rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400`}
          >
            {label}
            <span className="text-gray-500 font-normal"> Score</span>
          </h2>
          <span
            id={tipId}
            role="tooltip"
            className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 w-max max-w-[260px] -translate-x-1/2 rounded-lg border border-gray-200 bg-gray-900 px-2.5 py-2 text-sm font-medium leading-tight text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
          >
            {tip}
          </span>
        </div>
      }

      <svg
        width={size}
        height={size}
        className="shrink-0 font-semibold"
        viewBox={`0 0 ${size} ${size}`}
        style={color ? { color } : undefined}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#e5e7eb" /* gray-200 */
          strokeWidth={stroke}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={ringStroke}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={`${dash} ${circ - dash}`}
          strokeDashoffset={dash}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          fontSize={Math.max(12, size * 0.22)}
          style={{ fill: hasValue ? 'currentColor' : '#94a3b8' }}
        >
          {hasValue ? Math.round(pct) : "—"}
        </text>
      </svg>
    </div>
  );
}

export default ScoreRing;
