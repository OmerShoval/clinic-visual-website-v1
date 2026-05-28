"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { RoadmapStage } from "@/lib/students";

interface GradientSelectorProps {
  stages: RoadmapStage[];
  currentStageIndex: number;
  className?: string;
}

export function GradientSelector({
  stages,
  currentStageIndex,
  className,
}: GradientSelectorProps) {
  const [selectedIndex, setSelectedIndex] = useState<number>(currentStageIndex);
  const [gradientPos, setGradientPos] = useState<{ x: number; y: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const circleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (
      selectedIndex >= 0 &&
      circleRefs.current[selectedIndex] &&
      containerRef.current
    ) {
      const cRect = circleRefs.current[selectedIndex]!.getBoundingClientRect();
      const pRect = containerRef.current.getBoundingClientRect();
      setGradientPos({
        x: cRect.left + cRect.width / 2 - pRect.left,
        y: cRect.top + cRect.height / 2 - pRect.top,
      });
    } else {
      setGradientPos(null);
    }
  }, [selectedIndex]);

  const createOrbitalDots = (count: number, radius: number, color: string) => {
    return Array.from({ length: count }).map((_, i) => {
      const angle = (i / count) * 2 * Math.PI;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      return (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          initial={{ opacity: 0, scale: 0.3, x: x - 2, y: y - 2 }}
          animate={{ opacity: 1, scale: 1, x: x - 2, y: y - 2 }}
          transition={{
            duration: shouldReduceMotion ? 0.2 : 0.6,
            delay: shouldReduceMotion ? 0 : i * 0.03,
            type: "spring",
            stiffness: 400,
            damping: 25,
          }}
          style={{ backgroundColor: color, left: "50%", top: "50%" }}
        />
      );
    });
  };

  const circleSize = (i: number) => {
    if (i === 0) return "w-3 h-3";
    if (i === 1) return "w-3.5 h-3.5";
    if (i === 2) return "w-4 h-4";
    return "w-5 h-5";
  };

  const lineStyle = (lineIndex: number) => {
    const isLit = selectedIndex > lineIndex;
    if (isLit) {
      return {
        background: `linear-gradient(to right, ${stages[lineIndex].gradientFrom}, ${stages[lineIndex + 1]?.gradientTo ?? stages[lineIndex].gradientTo})`,
      };
    }
    return { background: "#dadad3" };
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative flex flex-col items-center gap-6 p-6 rounded-2xl overflow-hidden bg-surface-card border border-hairline",
        className
      )}
    >
      {/* Radial glow under selected */}
      {selectedIndex >= 0 && gradientPos && (
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            background: `radial-gradient(circle at ${gradientPos.x}px ${gradientPos.y + 300}px, ${stages[selectedIndex].color}22 0%, ${stages[selectedIndex].color}0a 40%, transparent 70%)`,
          }}
        />
      )}

      {/* Stage label (top) */}
      <div className="relative z-10 w-full text-center">
        <p className="text-xs font-semibold text-ash uppercase tracking-wider mb-1">
          Wave Analysis Roadmap
        </p>
        {selectedIndex >= 0 && (
          <p className="text-sm font-semibold" style={{ color: stages[selectedIndex].color }}>
            Currently: {stages[selectedIndex].label} — {stages[selectedIndex].description}
          </p>
        )}
      </div>

      {/* Progress track */}
      <div className="relative z-10 flex items-center gap-4 bg-canvas border border-hairline rounded-full px-6 py-4">
        {stages.map((stage, index) => (
          <div key={stage.id} className="flex items-center gap-4">
            {/* Circle node */}
            <div className="flex flex-col items-center gap-2">
              <div
                ref={(el) => { circleRefs.current[index] = el; }}
                className={cn(
                  "relative cursor-pointer transition-all duration-200 hover:scale-110 rounded-full",
                  circleSize(index)
                )}
                onClick={() => setSelectedIndex(index)}
                style={{
                  backgroundColor:
                    selectedIndex >= index ? stage.color : "#c8c8c1",
                  boxShadow:
                    selectedIndex >= index
                      ? `0 0 16px ${stage.color}50, 0 0 32px ${stage.color}20`
                      : "none",
                }}
              >
                {selectedIndex === index &&
                  createOrbitalDots(10, 14, stage.color)}
              </div>
            </div>

            {/* Connector line */}
            {index < stages.length - 1 && (
              <div
                className="h-1.5 w-16 rounded-full transition-all duration-500"
                style={lineStyle(index)}
              />
            )}
          </div>
        ))}
      </div>

      {/* Stage labels row */}
      <div className="relative z-10 flex items-center gap-4">
        {stages.map((stage, index) => (
          <div key={`lbl-${stage.id}`} className="flex items-center gap-4">
            <button
              className="flex flex-col items-center gap-0.5 cursor-pointer min-w-[60px] text-center"
              onClick={() => setSelectedIndex(index)}
            >
              <span
                className="text-xs font-bold transition-colors duration-200"
                style={{ color: selectedIndex >= index ? stage.color : "#91918c" }}
              >
                {stage.label}
              </span>
              <span className="text-[10px] text-ash leading-tight hidden sm:block">
                {stage.description}
              </span>
              {/* Completion tick */}
              {stage.completed && (
                <span className="text-[10px]" style={{ color: stage.color }}>✓</span>
              )}
              {stage.current && selectedIndex === index && (
                <span className="inline-block w-1.5 h-1.5 rounded-full mt-0.5"
                  style={{ backgroundColor: stage.color }} />
              )}
            </button>
            {index < stages.length - 1 && <div className="w-16" />}
          </div>
        ))}
      </div>
    </div>
  );
}
