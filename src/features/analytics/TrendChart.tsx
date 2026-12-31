import { motion } from "framer-motion";
import { useState, type PointerEvent } from "react";
import { cn } from "@/lib/cn";

const WIDTH = 640;
const HEIGHT = 220;
const PAD = { left: 30, right: 10, top: 12, bottom: 26 };
const PLOT_WIDTH = WIDTH - PAD.left - PAD.right;
const PLOT_BOTTOM = HEIGHT - PAD.bottom;

const AXIS_TEXT = { fontSize: "11", fill: "#a1a1aa", fontWeight: "600" };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const dayLabel = (day: string) => new Date(`${day}T00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric" });

/** Views and clicks per day, with the numbers of the day under the pointer. */
export default function TrendChart({ days, views, clicks }: { days: string[]; views: number[]; clicks: number[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const last = days.length - 1;
  const max = Math.max(4, ...views, ...clicks);
  const x = (i: number) => PAD.left + (i / Math.max(1, last)) * PLOT_WIDTH;
  const y = (value: number) => PLOT_BOTTOM - (value / max) * (PLOT_BOTTOM - PAD.top);

  /** A smooth line through the values. */
  const line = (values: number[]) =>
    values
      .map((value, i) => {
        if (i === 0) return `M${x(0)},${y(value)}`;
        const middle = (x(i - 1) + x(i)) / 2;
        return `C${middle},${y(values[i - 1])} ${middle},${y(value)} ${x(i)},${y(value)}`;
      })
      .join("");
  const area = (values: number[]) => `${line(values)}L${x(last)},${PLOT_BOTTOM}L${x(0)},${PLOT_BOTTOM}Z`;

  const series = [
    { name: "views", values: views, color: "#7c3aed", dot: "bg-violet-400", opacity: ".28", delay: 0 },
    { name: "clicks", values: clicks, color: "#f43f5e", dot: "bg-rose-400", opacity: ".25", delay: 0.1 },
  ];

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const position = ((e.clientX - box.left) / box.width) * WIDTH;
    setHover(clamp(Math.round(((position - PAD.left) / PLOT_WIDTH) * last), 0, last));
  }

  return (
    <div className="relative" onPointerMove={onPointerMove} onPointerLeave={() => setHover(null)}>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-full touch-pan-y" role="img" aria-label="Views and clicks over time">
        <defs>
          {series.map(({ name, color, opacity }) => (
            <linearGradient key={name} id={`trend-${name}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={color} stopOpacity={opacity} />
              <stop offset="1" stopColor={color} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>

        {[0, 0.5, 1].map((share) => {
          const tick = Math.round(max * share);
          return (
            <g key={share}>
              <line x1={PAD.left} x2={WIDTH - PAD.right} y1={y(tick)} y2={y(tick)} stroke="#e4e4e7" strokeDasharray="3 5" />
              <text x={PAD.left - 6} y={y(tick) + 4} textAnchor="end" {...AXIS_TEXT}>
                {tick}
              </text>
            </g>
          );
        })}

        {series.map(({ name, values }) => (
          <path key={name} d={area(values)} fill={`url(#trend-${name})`} />
        ))}
        {series.map(({ name, values, color, delay }) => (
          <motion.path
            key={name}
            d={line(values)}
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, delay }}
          />
        ))}

        {(["start", "middle", "end"] as const).map((anchor, i) => {
          const day = Math.floor((last * i) / 2);
          return (
            <text key={anchor} x={x(day)} y={HEIGHT - 6} textAnchor={anchor} {...AXIS_TEXT}>
              {dayLabel(days[day])}
            </text>
          );
        })}

        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={PAD.top} y2={PLOT_BOTTOM} stroke="#c4b5fd" strokeWidth="1.5" />
            {series.map(({ name, values, color }) => (
              <circle key={name} cx={x(hover)} cy={y(values[hover])} r="5" fill={color} stroke="#fff" strokeWidth="2" />
            ))}
          </g>
        )}
      </svg>

      {hover !== null && (
        <div
          className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 rounded-2xl bg-zinc-900 px-3 py-2 text-xs font-semibold text-white shadow-xl"
          style={{ left: `${clamp((x(hover) / WIDTH) * 100, 12, 88)}%` }}
        >
          <p className="text-zinc-400">{dayLabel(days[hover])}</p>
          {series.map(({ name, values, dot }) => (
            <p key={name} className="flex items-center gap-1.5">
              <span className={cn("h-2 w-2 rounded-full", dot)} />
              {values[hover]} {name}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
