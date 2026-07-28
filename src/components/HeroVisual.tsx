"use client";

import { motion, useReducedMotion } from "framer-motion";

const nodes = [
  { x: 60, y: 60 }, { x: 220, y: 40 }, { x: 340, y: 110 },
  { x: 100, y: 180 }, { x: 260, y: 210 }, { x: 40, y: 300 },
  { x: 200, y: 320 }, { x: 340, y: 280 },
];

const edges: [number, number][] = [
  [0, 1], [1, 2], [0, 3], [1, 4], [3, 4], [4, 2],
  [3, 5], [3, 6], [4, 6], [4, 7], [6, 7],
];

export function HeroVisual() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <div
        className="absolute inset-0 rounded-[2rem] border border-white/10 bg-white/[0.02]"
        aria-hidden="true"
      />
      <div
        className="absolute -top-10 right-0 h-56 w-56 rounded-full bg-accent-blue/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-accent-violet/20 blur-3xl"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 380 380"
        className="relative h-full w-full p-6"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hero-line" x1="0" y1="0" x2="380" y2="380">
            <stop offset="0%" stopColor="#3b6df6" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        {edges.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="url(#hero-line)"
            strokeOpacity={0.35}
            strokeWidth={1}
          />
        ))}
        {nodes.map((node, i) => (
          <motion.circle
            key={i}
            cx={node.x}
            cy={node.y}
            r={i % 3 === 0 ? 6 : 4}
            fill={i % 3 === 0 ? "#22d3ee" : "#3b6df6"}
            initial={shouldReduceMotion ? undefined : { opacity: 0.4 }}
            animate={
              shouldReduceMotion
                ? undefined
                : { opacity: [0.4, 1, 0.4] }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 3, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }
            }
          />
        ))}
      </svg>
    </div>
  );
}
