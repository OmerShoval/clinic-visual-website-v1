import Link from "next/link";
import { students, getLatestSession, getSuccessRate } from "@/lib/students";

export default function Home() {
  return (
    <div className="min-h-screen bg-surface-soft">
      {/* ── Nav ── */}
      <nav className="sticky top-0 z-50 bg-canvas border-b border-hairline h-16 flex items-center px-6 gap-4">
        <span className="text-primary font-bold text-xl tracking-tight">
          Surf Clinic
        </span>
        <div className="flex-1" />
        <span className="text-xs text-ash">Day 4 · 5 surfers</span>
        <Link
          href="#"
          className="bg-primary text-white text-sm font-bold px-4 py-2 rounded-md hover:bg-primary-pressed transition-colors"
        >
          Coach View
        </Link>
      </nav>

      {/* ── Hero ── */}
      <section className="px-6 pt-12 pb-8 max-w-5xl mx-auto">
        <p className="text-xs font-semibold text-ash uppercase tracking-widest mb-3">
          Session 4
        </p>
        <h1
          className="text-5xl font-bold text-ink leading-tight mb-4"
          style={{ letterSpacing: "-0.05em" }}
        >
          Your Progress Board
        </h1>
        <p className="text-base text-mute max-w-xl">
          Select your name below to see your daily highlights, wave count, trial
          analysis, and personal roadmap.
        </p>
      </section>

      {/* ── Masonry student grid ── */}
      <section className="px-6 pb-16 max-w-5xl mx-auto">
        <div className="masonry-grid">
          {students.map((student) => {
            const session = getLatestSession(student);
            const rate = session ? getSuccessRate(session.trials) : 0;
            const currentStage = student.roadmap.find((r) => r.current);

            return (
              <div key={student.slug} className="masonry-item">
                <Link href={`/${student.slug}`} className="block group">
                  <div className="pin-card bg-canvas rounded-2xl border border-hairline overflow-hidden">
                    {/* Card top: dark wave preview area */}
                    <div
                      className="relative w-full overflow-hidden flex items-center justify-center"
                      style={{
                        minHeight: 160,
                        background:
                          "linear-gradient(135deg,#050510 60%,#0d1a3a 100%)",
                      }}
                    >
                      {/* Decorative wave lines (static SVG preview) */}
                      <svg
                        className="absolute inset-0 w-full h-full opacity-40"
                        viewBox="0 0 400 160"
                        preserveAspectRatio="none"
                      >
                        {[0.25, 0.4, 0.55, 0.7].map((y, i) => (
                          <path
                            key={i}
                            d={`M0,${y * 160} Q100,${y * 160 - 20} 200,${y * 160} T400,${y * 160}`}
                            fill="none"
                            stroke={`rgba(100,181,246,${0.3 + i * 0.1})`}
                            strokeWidth={1 + i * 0.3}
                          />
                        ))}
                      </svg>

                      {/* Wave count badge */}
                      <div className="relative z-10 text-center">
                        <p className="text-4xl font-bold text-white wave-glow">
                          {session?.wavesCount ?? 0}
                        </p>
                        <p className="text-white/50 text-xs mt-1">waves · Day {session?.day}</p>
                      </div>

                      {/* Student name overlay pill */}
                      <div className="absolute bottom-3 left-3">
                        <span className="bg-white text-ink text-xs font-bold rounded-full px-3 py-1">
                          {student.name}
                        </span>
                      </div>

                      {/* Status dot */}
                      <div className="absolute top-3 right-3">
                        <span
                          className={`inline-block w-2 h-2 rounded-full ${
                            student.status === "active" ? "bg-green-400" : "bg-stone"
                          }`}
                        />
                      </div>
                    </div>

                    {/* Card body */}
                    <div className="p-4">
                      {/* Roadmap stage */}
                      {currentStage && (
                        <div className="flex items-center gap-2 mb-3">
                          <div
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: currentStage.color }}
                          />
                          <span
                            className="text-xs font-semibold"
                            style={{ color: currentStage.color }}
                          >
                            {currentStage.label}
                          </span>
                          <span className="text-xs text-ash">— {currentStage.description}</span>
                        </div>
                      )}

                      {/* Daily highlight */}
                      {session && (
                        <p className="text-sm text-body font-medium leading-snug mb-3">
                          &ldquo;{session.dailyHighlight}&rdquo;
                        </p>
                      )}

                      {/* Stats row */}
                      <div className="flex items-center gap-3 mb-4">
                        {session && session.trials.length > 0 && (
                          <div className="flex-1 bg-surface-card rounded-lg p-2 text-center">
                            <p className="text-xs text-ash">Success rate</p>
                            <p className="text-sm font-bold text-ink">{rate}%</p>
                          </div>
                        )}
                        <div className="flex-1 bg-surface-card rounded-lg p-2 text-center">
                          <p className="text-xs text-ash">Sessions</p>
                          <p className="text-sm font-bold text-ink">{student.sessions.length}</p>
                        </div>
                        <div className="flex-1 bg-surface-card rounded-lg p-2 text-center">
                          <p className="text-xs text-ash">Trials</p>
                          <p className="text-sm font-bold text-ink">
                            {session?.trials.reduce((s, t) => s + t.attempts, 0) ?? 0}
                          </p>
                        </div>
                      </div>

                      {/* CTA */}
                      <Link
                        href={`/${student.slug}`}
                        className="block w-full text-center bg-primary text-white text-sm font-bold py-2.5 rounded-md hover:bg-primary-pressed transition-colors"
                      >
                        View Progress
                      </Link>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-hairline px-6 py-8 text-center">
        <p className="text-xs text-ash">
          Surf Clinic · Session 4 · All 5 surfers active
        </p>
      </footer>
    </div>
  );
}
