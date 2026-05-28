"use client";

import type { Session } from "@/lib/students";

interface WaveChartProps {
  sessions: Session[];
  studentName: string;
}

export default function WaveChart({ sessions, studentName }: WaveChartProps) {
  const maxWaves = Math.max(...sessions.map((s) => s.wavesCount), 1);

  // Pad to at least 4 bars for visual balance
  const paddedSessions = [...sessions];
  while (paddedSessions.length < 4) {
    paddedSessions.unshift({ day: 0, wavesCount: 0 } as Session);
  }

  return (
    <div className="bg-canvas rounded-2xl border border-hairline p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-bold text-ink">Wave Count Chart</h3>
          <p className="text-xs text-ash mt-0.5">{studentName} — waves per session</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-ocean-blue" />
          <span className="text-xs text-mute">Waves caught</span>
        </div>
      </div>

      {/* Chart area */}
      <div className="flex items-end gap-3 h-40">
        {paddedSessions.map((session, i) => {
          const isReal = session.day > 0;
          const pct = isReal ? (session.wavesCount / maxWaves) * 100 : 0;
          const isLatest = i === paddedSessions.length - 1 && isReal;

          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              {/* Value label */}
              <span
                className="text-xs font-bold transition-colors"
                style={{ color: isLatest ? "#1976d2" : "#91918c" }}
              >
                {isReal ? session.wavesCount : "–"}
              </span>

              {/* Bar */}
              <div className="w-full relative flex items-end" style={{ height: 96 }}>
                <div
                  className="w-full rounded-t-lg transition-all duration-700 trial-bar"
                  style={{
                    height: `${Math.max(pct, isReal ? 4 : 0)}%`,
                    background: isLatest
                      ? "linear-gradient(to top, #1565c0, #64b5f6)"
                      : isReal
                      ? "linear-gradient(to top, #91918c, #c8c8c1)"
                      : "#f6f6f3",
                    border: isReal ? "none" : "1px dashed #dadad3",
                  }}
                />
              </div>

              {/* Day label */}
              <span className="text-xs text-ash">
                {isReal ? `Day ${session.day}` : "—"}
              </span>
            </div>
          );
        })}
      </div>

      {/* Y-axis hint */}
      <div className="mt-4 flex items-center gap-2 border-t border-hairline pt-3">
        <span className="text-xs text-ash">Best:</span>
        <span className="text-xs font-bold text-ink">{maxWaves} waves</span>
        <span className="mx-2 text-hairline">·</span>
        <span className="text-xs text-ash">Total sessions:</span>
        <span className="text-xs font-bold text-ink">{sessions.length}</span>
      </div>
    </div>
  );
}
