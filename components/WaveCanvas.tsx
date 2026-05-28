"use client";

import { useEffect, useRef } from "react";

interface WaveCanvasProps {
  className?: string;
}

export default function WaveCanvas({ className = "" }: WaveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let time = 0;
    let animId: number;

    const waveData = Array.from({ length: 8 }).map(() => ({
      value: Math.random() * 0.5 + 0.1,
      targetValue: Math.random() * 0.5 + 0.1,
      speed: Math.random() * 0.02 + 0.01,
    }));

    function resize() {
      canvas!.width = container!.offsetWidth;
      canvas!.height = container!.offsetHeight;
    }

    function updateWaves() {
      waveData.forEach((d) => {
        if (Math.random() < 0.01) d.targetValue = Math.random() * 0.7 + 0.1;
        d.value += (d.targetValue - d.value) * d.speed;
      });
    }

    function draw() {
      ctx!.fillStyle = "#050510";
      ctx!.fillRect(0, 0, canvas!.width, canvas!.height);

      waveData.forEach((d, i) => {
        const freq = d.value * 7;
        ctx!.beginPath();
        for (let x = 0; x < canvas!.width; x++) {
          const nx = (x / canvas!.width) * 2 - 1;
          const px = nx + i * 0.04 + freq * 0.03;
          const py =
            Math.sin(px * 10 + time) *
            Math.cos(px * 2) *
            freq *
            0.1 *
            ((i + 1) / 8);
          const y = (py + 1) * (canvas!.height / 2);
          x === 0 ? ctx!.moveTo(x, y) : ctx!.lineTo(x, y);
        }
        const intensity = Math.min(1, freq * 0.3);
        const r = Math.round(79 + intensity * 100);
        const g = Math.round(70 + intensity * 130);
        const b = 229;
        ctx!.lineWidth = 1 + i * 0.3;
        ctx!.strokeStyle = `rgba(${r},${g},${b},0.6)`;
        ctx!.shadowColor = `rgba(${r},${g},${b},0.5)`;
        ctx!.shadowBlur = 5;
        ctx!.stroke();
        ctx!.shadowBlur = 0;
      });
    }

    function animate() {
      time += 0.02;
      updateWaves();
      draw();
      animId = requestAnimationFrame(animate);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();
    animate();

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
