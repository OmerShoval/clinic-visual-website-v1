import { notFound } from "next/navigation";
import Link from "next/link";
import {
  students,
  getStudent,
  getLatestSession,
  getSuccessRate,
  getCurrentStageIndex,
} from "@/lib/students";
import GifCard from "@/components/GifCard";
import { GradientSelector } from "@/components/GradientSelector";
import WaveChart from "@/components/WaveChart";

export async function generateStaticParams() {
  return students.map((s) => ({ student: s.slug }));
}

export default async function StudentPage({
  params,
}: {
  params: Promise<{ student: string }>;
}) {
  const { student: slug } = await params;
  const student = getStudent(slug);
  if (!student) notFound();

  const session = getLatestSession(student);
  if (!session) notFound();

  const rate = getSuccessRate(session.trials);
  const currentStageIdx = getCurrentStageIndex(student);
  const totalAttempts = session.trials.reduce((s, t) => s + t.attempts, 0);
  const totalSuccess = session.trials.reduce((s, t) => s + t.successful, 0);

  return (
    <div className="min-h-screen bg-surface-soft">
      {/* ── Sticky Nav ── */}
      <nav className="sticky top-0 z-50 bg-canvas border-b border-hairline h-16 flex items-center px-6 gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-mute hover:text-ink transition-colors"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
            <path
              d="M19 12H5M5 12L12 19M5 12L12 5"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Board
        </Link>
        <div className="flex-1" />
        <span className="text-xs font-semibold text-ash uppercase tracking-wider">
          {student.name} · Day {session.day}
        </span>
        <span
          className={`inline-block w-2 h-2 rounded-full ${
            student.status === "active" ? "bg-green-400" : "bg-stone"
          }`}
        />
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-10 space-y-8">
        {/* ── Hero: Name + Daily Highlight ── */}
        <section>
          <p className="text-xs font-semibold text-ash uppercase tracking-widest mb-2">
            Session {session.day} · Personal Progress
          </p>
          <h1
            className="text-5xl font-bold text-ink leading-none mb-4"
            style={{ letterSpacing: "-0.05em" }}
          >
            {student.name}
          </h1>
          {/* Daily highlight callout */}
          <div className="bg-ink text-white rounded-2xl px-6 py-5 flex items-start gap-4">
            <span className="text-2xl flex-shrink-0">🌊</span>
            <div>
              <p className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-1">
                Daily Highlight
              </p>
              <p className="text-base font-semibold leading-snug">
                {session.dailyHighlight}
              </p>
            </div>
          </div>
        </section>

        {/* ── Row 1: GIF Card + Personal Board ── */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* GIF Card — dark wave canvas + uploaded GIF */}
          <GifCard
            studentSlug={student.slug}
            sessionDay={session.day}
            studentName={student.name}
          />

          {/* Personal Board */}
          <div className="flex flex-col gap-4">
            <h2 className="text-base font-bold text-ink">Personal Board</h2>

            {/* Big stats */}
            <div className="grid grid-cols-2 gap-3">
              {/* Waves */}
              <div className="bg-canvas rounded-2xl border border-hairline p-5 text-center">
                <p
                  className="text-5xl font-bold count-animate"
                  style={{ color: "#1976d2", letterSpacing: "-0.05em" }}
                >
                  {session.wavesCount}
                </p>
                <p className="text-xs text-ash mt-2 font-medium uppercase tracking-wider">
                  Waves
                </p>
              </div>

              {/* Success rate */}
              <div className="bg-canvas rounded-2xl border border-hairline p-5 text-center">
                <p
                  className="text-5xl font-bold count-animate"
                  style={{ color: "#e60023", letterSpacing: "-0.05em" }}
                >
                  {rate}
                  <span className="text-2xl">%</span>
                </p>
                <p className="text-xs text-ash mt-2 font-medium uppercase tracking-wider">
                  Success Rate
                </p>
              </div>

              {/* Total trials */}
              <div className="bg-canvas rounded-2xl border border-hairline p-5 text-center">
                <p
                  className="text-4xl font-bold count-animate text-ink"
                  style={{ letterSpacing: "-0.05em" }}
                >
                  {totalAttempts}
                </p>
                <p className="text-xs text-ash mt-2 font-medium uppercase tracking-wider">
                  Total Trials
                </p>
              </div>

              {/* Successful */}
              <div className="bg-canvas rounded-2xl border border-hairline p-5 text-center">
                <p
                  className="text-4xl font-bold count-animate"
                  style={{ color: "#006064", letterSpacing: "-0.05em" }}
                >
                  {totalSuccess}
                </p>
                <p className="text-xs text-ash mt-2 font-medium uppercase tracking-wider">
                  Successful
                </p>
              </div>
            </div>

            {/* Group themes */}
            <div className="bg-surface-card rounded-2xl border border-hairline p-4">
              <p className="text-xs font-semibold text-ash uppercase tracking-wider mb-3">
                Group Themes
              </p>
              <div className="flex flex-wrap gap-2">
                {session.groupThemes.map((theme) => (
                  <span
                    key={theme}
                    className="bg-canvas border border-hairline text-xs text-body font-medium rounded-full px-3 py-1"
                  >
                    {theme}
                  </span>
                ))}
              </div>
            </div>

            {/* Drills if any */}
            {session.drills && session.drills.length > 0 && (
              <div className="bg-surface-card rounded-2xl border border-hairline p-4">
                <p className="text-xs font-semibold text-ash uppercase tracking-wider mb-3">
                  Drills Assigned
                </p>
                {session.drills.map((drill) => (
                  <div key={drill} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                    <span className="text-sm font-semibold text-ink">{drill}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ── Wave Analysis Roadmap (GradientSelector) ── */}
        <section>
          <GradientSelector
            stages={student.roadmap}
            currentStageIndex={currentStageIdx}
          />
        </section>

        {/* ── Wave Count Chart ── */}
        <section>
          <WaveChart sessions={student.sessions} studentName={student.name} />
        </section>

        {/* ── Row 2: Highlights | Focus | Approach ── */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Highlights */}
          <div className="bg-canvas rounded-2xl border border-hairline p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-5 rounded-full bg-ocean-blue" />
              <h3 className="text-sm font-bold text-ink">Today&apos;s Highlights</h3>
            </div>
            <ul className="space-y-3">
              {session.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-ocean-blue flex-shrink-0 mt-0.5 text-sm">✦</span>
                  <span className="text-sm text-body leading-snug">{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Focus Points */}
          <div className="bg-canvas rounded-2xl border border-hairline p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-5 rounded-full bg-primary" />
              <h3 className="text-sm font-bold text-ink">Focus Points</h3>
            </div>
            <ul className="space-y-3">
              {session.focusPoints.map((fp, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className="flex-shrink-0 w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center mt-0.5"
                  >
                    {i + 1}
                  </span>
                  <span className="text-sm text-body leading-snug">{fp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* How to Approach */}
          <div className="bg-surface-card rounded-2xl border border-hairline p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-5 rounded-full bg-ocean-teal" />
              <h3 className="text-sm font-bold text-ink">How to Approach</h3>
            </div>
            <p className="text-sm text-body leading-relaxed">{session.approach}</p>
          </div>
        </section>

        {/* ── Amount of Trials (detailed table with progress bars) ── */}
        {session.trials.length > 0 && (
          <section className="bg-canvas rounded-2xl border border-hairline overflow-hidden">
            <div className="px-6 py-4 border-b border-hairline flex items-center justify-between">
              <h3 className="text-base font-bold text-ink">Trial Analysis</h3>
              <span className="text-xs text-ash">{totalAttempts} total attempts</span>
            </div>
            <div className="divide-y divide-hairline">
              {session.trials.map((trial, i) => {
                const trialRate = trial.attempts
                  ? Math.round((trial.successful / trial.attempts) * 100)
                  : 0;
                return (
                  <div key={i} className="px-6 py-5">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-sm font-semibold text-ink">{trial.movement}</p>
                        <p className="text-xs text-ash mt-0.5">
                          {trial.successful} successful out of {trial.attempts} attempts
                        </p>
                      </div>
                      <div className="text-right">
                        <p
                          className="text-2xl font-bold"
                          style={{
                            color:
                              trialRate >= 75
                                ? "#006064"
                                : trialRate >= 50
                                ? "#1976d2"
                                : "#e60023",
                            letterSpacing: "-0.05em",
                          }}
                        >
                          {trialRate}%
                        </p>
                        <p className="text-xs text-ash">success</p>
                      </div>
                    </div>
                    {/* Progress bar */}
                    <div className="relative h-2 bg-surface-card rounded-full overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 rounded-full trial-bar"
                        style={{
                          width: `${trialRate}%`,
                          background:
                            trialRate >= 75
                              ? "linear-gradient(to right,#006064,#00acc1)"
                              : trialRate >= 50
                              ? "linear-gradient(to right,#1565c0,#64b5f6)"
                              : "linear-gradient(to right,#cc001f,#e60023)",
                        }}
                      />
                    </div>
                    {/* Attempt dots */}
                    <div className="flex gap-1 mt-2">
                      {Array.from({ length: trial.attempts }).map((_, ai) => (
                        <div
                          key={ai}
                          className="w-3 h-3 rounded-full"
                          style={{
                            backgroundColor:
                              ai < trial.successful ? "#1976d2" : "#dadad3",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ── Coach Quotes ── */}
        {session.quotes && session.quotes.length > 0 && (
          <section className="space-y-3">
            {session.quotes.map((q, i) => (
              <blockquote
                key={i}
                className="border-l-4 border-primary pl-5 py-3 bg-canvas rounded-r-2xl"
              >
                <p className="text-base font-semibold text-ink italic">&ldquo;{q}&rdquo;</p>
                <p className="text-xs text-ash mt-1">— Coach note, Day {session.day}</p>
              </blockquote>
            ))}
          </section>
        )}

        {/* ── Daily Log ── */}
        <section className="bg-canvas rounded-2xl border border-hairline p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-5 rounded-full bg-charcoal" />
            <h3 className="text-base font-bold text-ink">Daily Log</h3>
            <span className="ml-auto text-xs text-ash">Day {session.day}</span>
          </div>
          <p className="text-sm text-body leading-relaxed">{session.dailyLog}</p>
        </section>

        {/* ── GIF guide ── */}
        <section
          id="gif-guide"
          className="bg-surface-dark rounded-2xl p-6 text-white"
        >
          <h3 className="text-base font-bold mb-2">How to add your surf footage</h3>
          <p className="text-white/60 text-sm mb-4">
            Drop a GIF into the folder below — it will appear automatically in
            your card above.
          </p>
          <div className="bg-white/10 border border-white/20 rounded-xl p-4 font-mono text-sm text-white/80">
            <p className="text-white/40 text-xs mb-2"># File path for Day {session.day}</p>
            <p>
              public/gifs/
              <span className="text-blue-300">{student.slug}</span>/
              <span className="text-green-300">
                session-{session.day}.gif
              </span>
            </p>
          </div>
          <p className="text-white/40 text-xs mt-3">
            Supported: .gif · Recommended size: under 5MB
          </p>
        </section>

        {/* ── Back button ── */}
        <div className="flex justify-center pb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-hairline bg-canvas text-sm font-semibold text-ink px-5 py-2.5 rounded-full hover:bg-surface-card transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
              <path
                d="M19 12H5M5 12L12 19M5 12L12 5"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back to Board
          </Link>
        </div>
      </div>
    </div>
  );
}
