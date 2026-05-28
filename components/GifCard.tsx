"use client";

import { useState } from "react";
import WaveCanvas from "./WaveCanvas";

interface GifCardProps {
  studentSlug: string;
  sessionDay: number;
  studentName: string;
  className?: string;
}

export default function GifCard({
  studentSlug,
  sessionDay,
  studentName,
  className = "",
}: GifCardProps) {
  const [gifError, setGifError] = useState(false);
  const gifSrc = `/gifs/${studentSlug}/session-${sessionDay}.gif`;

  return (
    /* Outer shell — matches SchemaCard's rounded-2xl card-border animate-float */
    <div
      className={`relative card-border overflow-hidden rounded-2xl flex flex-col animate-float ${className}`}
    >
      {/* ── Top: animated canvas + GIF overlay ── */}
      <div className="p-4 flex justify-center relative">
        <div className="w-full rounded-xl gradient-border inner-glow overflow-hidden relative"
          style={{ minHeight: 220 }}>

          {/* Animated grid background (same as SchemaCard) */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div
              className="w-full h-full animate-pulse"
              style={{
                backgroundImage:
                  "linear-gradient(90deg,rgba(255,255,255,0.3) 1px,transparent 1px),linear-gradient(rgba(255,255,255,0.3) 1px,transparent 1px)",
                backgroundSize: "15px 15px",
              }}
            />
          </div>

          {/* Wave canvas fills the card top area */}
          <WaveCanvas className="absolute inset-0 w-full h-full" />

          {/* GIF on top of waves when available */}
          {!gifError && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={gifSrc}
              alt={`${studentName} session ${sessionDay}`}
              className="absolute inset-0 w-full h-full object-cover"
              onError={() => setGifError(true)}
            />
          )}

          {/* Drop-zone hint when no GIF exists */}
          {gifError && (
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10 text-center px-4">
              <div className="glass rounded-xl px-4 py-3">
                <p className="text-white/50 text-xs mb-1">Drop a GIF here:</p>
                <p className="text-white/80 font-mono text-xs">
                  public/gifs/{studentSlug}/
                </p>
                <p className="text-white/80 font-mono text-xs">
                  session-{sessionDay}.gif
                </p>
              </div>
            </div>
          )}

          {/* Session badge */}
          <div className="absolute bottom-2 left-2 z-20">
            <span className="glass text-white text-xs font-bold rounded-full px-3 py-1">
              {studentName} · Day {sessionDay}
            </span>
          </div>

          {/* Live badge */}
          <div className="absolute top-2 right-2 z-20">
            <span className="glass text-white/80 text-xs rounded-full px-2 py-1 border border-white/10">
              Live
            </span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

      {/* ── Bottom: label row ── */}
      <div className="p-4">
        <span className="inline-block px-3 py-1 glass text-blue-300 rounded-full text-xs font-medium mb-3 border border-blue-400/30">
          Surf Session
        </span>
        <h3 className="text-lg font-semibold text-white mb-1">
          {studentName}&apos;s Footage
        </h3>
        <p className="text-white/60 text-xs leading-relaxed mb-4">
          Your daily surf session — drop a GIF or video clip to see your moves.
        </p>
        <div className="flex justify-between items-center">
          <a
            href={`#gif-guide`}
            className="text-blue-400 hover:text-blue-300 transition flex items-center text-xs font-medium glass px-3 py-1.5 rounded-lg border border-blue-400/30"
          >
            How to add
            <svg className="w-3 h-3 ml-1" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12H19M19 12L12 5M19 12L12 19"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <span className="text-white/50 text-xs glass px-2 py-1 rounded-full border border-white/10">
            Day {sessionDay}
          </span>
        </div>
      </div>
    </div>
  );
}
