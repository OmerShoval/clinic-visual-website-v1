export interface Trial {
  movement: string;
  attempts: number;
  successful: number;
}

export interface RoadmapStage {
  id: string;
  label: string;
  description: string;
  completed: boolean;
  current: boolean;
  color: string;
  gradientFrom: string;
  gradientTo: string;
}

export interface Session {
  day: number;
  date: string;
  wavesCount: number;
  dailyHighlight: string;
  highlights: string[];
  focusPoints: string[];
  approach: string;
  trials: Trial[];
  dailyLog: string;
  groupThemes: string[];
  quotes?: string[];
  drills?: string[];
}

export interface Student {
  name: string;
  slug: string;
  status: "active" | "inactive";
  roadmap: RoadmapStage[];
  sessions: Session[];
}

export const students: Student[] = [
  {
    name: "Koby",
    slug: "koby",
    status: "active",
    roadmap: [
      {
        id: "basics",
        label: "Basics",
        description: "Stance, paddling, pop-up",
        completed: true,
        current: false,
        color: "#64b5f6",
        gradientFrom: "#64b5f6",
        gradientTo: "#42a5f5",
      },
      {
        id: "cutback",
        label: "Cutback",
        description: "Low stance + wall hugging",
        completed: false,
        current: true,
        color: "#1976d2",
        gradientFrom: "#1976d2",
        gradientTo: "#1565c0",
      },
      {
        id: "speed",
        label: "Speed",
        description: "Back foot + sequencing",
        completed: false,
        current: false,
        color: "#0d47a1",
        gradientFrom: "#0d47a1",
        gradientTo: "#01579b",
      },
      {
        id: "flow",
        label: "Flow",
        description: "Full linked turns",
        completed: false,
        current: false,
        color: "#006064",
        gradientFrom: "#006064",
        gradientTo: "#004d40",
      },
    ],
    sessions: [
      {
        day: 4,
        date: "2024-01-04",
        wavesCount: 3,
        dailyHighlight: "Staying low + hugging the wall is clicking",
        highlights: [
          "Returned to water after break — strong re-entry",
          "Low stance becoming more automatic",
          "Cutback sequence starting to connect",
        ],
        focusPoints: [
          "Back foot pressure on cutback",
          "Build speed before attempting turns",
          "Keep the wall-hugging habit consistent every wave",
        ],
        approach:
          "Guided session on cutback execution. Use the 'low and hug' cue before every wave. Prioritize feeling the movement over technical correction — let the body learn.",
        trials: [
          { movement: "Cutback (all 3 parameters)", attempts: 3, successful: 1 },
        ],
        dailyLog:
          "Koby returned to the water today after a break. The low stance and wall-hugging combination is working well — it feels natural when he commits to it. Speed, back foot pressure, and cutback sequencing are the next targets. The main blocker is rushing the turn before reaching full speed.",
        groupThemes: [
          "Foot position blocker",
          "Speed + readiness timing",
          "Minimal movement effectiveness",
        ],
      },
    ],
  },
  {
    name: "Jonathan",
    slug: "jonathan",
    status: "active",
    roadmap: [
      {
        id: "basics",
        label: "Basics",
        description: "Stance, paddling, pop-up",
        completed: true,
        current: false,
        color: "#64b5f6",
        gradientFrom: "#64b5f6",
        gradientTo: "#42a5f5",
      },
      {
        id: "hands",
        label: "Hands",
        description: "Hand opening as a unit",
        completed: false,
        current: true,
        color: "#1976d2",
        gradientFrom: "#1976d2",
        gradientTo: "#1565c0",
      },
      {
        id: "lean",
        label: "Long Lean",
        description: "Shoulder lean + hand sync",
        completed: false,
        current: false,
        color: "#0d47a1",
        gradientFrom: "#0d47a1",
        gradientTo: "#01579b",
      },
      {
        id: "sections",
        label: "Sections",
        description: "Reading + timing waves",
        completed: false,
        current: false,
        color: "#006064",
        gradientFrom: "#006064",
        gradientTo: "#004d40",
      },
    ],
    sessions: [
      {
        day: 4,
        date: "2024-01-04",
        wavesCount: 6,
        dailyHighlight: "Hand opening felt effective across all 6 waves",
        highlights: [
          "6 waves caught — highest count in the group today",
          "Hand coordination improving noticeably",
          "Section reading getting sharper",
        ],
        focusPoints: [
          "Remember the long lean even when hands are the focus",
          "Link hand opening with shoulder alignment as one motion",
          "Build dual focus: hands AND lean simultaneously",
        ],
        approach:
          "Focus on building the hand-and-lean connection as a single unit. Use mental rehearsal before each wave. The long lean must become automatic — not an afterthought added after hands are sorted.",
        trials: [],
        dailyLog:
          "Jonathan had a strong session with 6 waves caught. Hand opening is working consistently across waves but the long lean gets dropped whenever attention shifts to hand positioning. The mental focus trade-off is the main challenge — the goal is building both habits together so they fire automatically.",
        groupThemes: ["Hands-as-unit coordination", "Mental state / focus trade-offs"],
        quotes: ["Still forgetting the long lean when focused on hands."],
      },
    ],
  },
  {
    name: "Tali",
    slug: "tali",
    status: "active",
    roadmap: [
      {
        id: "basics",
        label: "Basics",
        description: "Stance, paddling, pop-up",
        completed: true,
        current: false,
        color: "#64b5f6",
        gradientFrom: "#64b5f6",
        gradientTo: "#42a5f5",
      },
      {
        id: "hands",
        label: "Hands",
        description: "Hand opening + awareness",
        completed: false,
        current: true,
        color: "#1976d2",
        gradientFrom: "#1976d2",
        gradientTo: "#1565c0",
      },
      {
        id: "sequence",
        label: "Full Sequence",
        description: "Complete turn sequence",
        completed: false,
        current: false,
        color: "#0d47a1",
        gradientFrom: "#0d47a1",
        gradientTo: "#01579b",
      },
      {
        id: "flow",
        label: "Flow",
        description: "Fluid linked movements",
        completed: false,
        current: false,
        color: "#006064",
        gradientFrom: "#006064",
        gradientTo: "#004d40",
      },
    ],
    sessions: [
      {
        day: 4,
        date: "2024-01-04",
        wavesCount: 5,
        dailyHighlight: '"Hold a Pilates ball" — breakthrough awareness moment',
        highlights: [
          "3/5 hand openings successful (60% success rate)",
          "Pilates ball visualization unlocked a new body awareness",
          "Explored pre-session mental rituals and zone states",
        ],
        focusPoints: [
          "Complete the full turn sequence — currently 1/4",
          "Keep the Pilates ball image active through the full turn",
          "Commit to soft inputs — board responds to minimal movement",
        ],
        approach:
          "Use the 'hold a Pilates ball' mental image before and through every turn. Aggressive movements destabilize — soft and intentional is the key. Explore a meditation or grounding routine before paddling out.",
        trials: [
          { movement: "Hand opening", attempts: 5, successful: 3 },
          { movement: "Full turn sequence", attempts: 4, successful: 1 },
        ],
        dailyLog:
          "Tali had a breakthrough session. The Pilates ball visualization created immediate hand awareness that translated directly to the wave. Full sequence completion is still challenging at 1/4, but 3/5 on hand openings is real progress. Explored zone states and pre-session rituals including meditation and energy checks — this mental layer may be as important as the physical one.",
        groupThemes: [
          "Hands-as-unit coordination",
          "Minimal intentional movement",
          "Mental state exploration",
        ],
      },
    ],
  },
  {
    name: "Roee",
    slug: "roee",
    status: "active",
    roadmap: [
      {
        id: "basics",
        label: "Basics",
        description: "Stance, paddling, pop-up",
        completed: true,
        current: false,
        color: "#64b5f6",
        gradientFrom: "#64b5f6",
        gradientTo: "#42a5f5",
      },
      {
        id: "feet",
        label: "Foot Position",
        description: "Perfect foot placement",
        completed: true,
        current: false,
        color: "#1976d2",
        gradientFrom: "#1976d2",
        gradientTo: "#1565c0",
      },
      {
        id: "vision",
        label: "Vision",
        description: "Forward-looking + section read",
        completed: false,
        current: true,
        color: "#0d47a1",
        gradientFrom: "#0d47a1",
        gradientTo: "#01579b",
      },
      {
        id: "flow",
        label: "Flow",
        description: "Linked turns with timing",
        completed: false,
        current: false,
        color: "#006064",
        gradientFrom: "#006064",
        gradientTo: "#004d40",
      },
    ],
    sessions: [
      {
        day: 4,
        date: "2024-01-04",
        wavesCount: 10,
        dailyHighlight: "10/10 foot position — perfect score, best in the cohort",
        highlights: [
          "10/10 foot position accuracy — highest in the entire group",
          "Gradual hand movements supporting stable leg position",
          "Section reading continuing to improve",
        ],
        focusPoints: [
          "Develop forward-looking vision — look 2 seconds earlier",
          "Start reading the section before entering the turn",
          "Channel the stable foot habit into cutback timing",
        ],
        approach:
          "Foot position is now automatic — shift full attention to vision and section reading. Look at the shoulder of the wave 2 seconds earlier than feels natural. Trust the foot habit completely and free your mind for vision.",
        trials: [
          { movement: "Foot position on cutback", attempts: 10, successful: 10 },
        ],
        dailyLog:
          "Roee achieved a perfect 10/10 on foot positioning — the highest accuracy in the entire cohort. This is now automatic. Section reading is improving but forward-looking vision needs development. Gradual hand movements are supporting stable legs. Ready to fully shift focus to the next level: vision and wave reading.",
        groupThemes: [
          "Foot position blocker",
          "Speed + readiness timing",
          "Minimal movement effectiveness",
        ],
      },
    ],
  },
  {
    name: "Michal",
    slug: "michal",
    status: "active",
    roadmap: [
      {
        id: "basics",
        label: "Basics",
        description: "Stance, paddling, pop-up",
        completed: true,
        current: false,
        color: "#64b5f6",
        gradientFrom: "#64b5f6",
        gradientTo: "#42a5f5",
      },
      {
        id: "timing",
        label: "Timing",
        description: "When to commit to the move",
        completed: false,
        current: true,
        color: "#1976d2",
        gradientFrom: "#1976d2",
        gradientTo: "#1565c0",
      },
      {
        id: "feet",
        label: "Foot Shift",
        description: "Quick minimal foot repositioning",
        completed: false,
        current: false,
        color: "#0d47a1",
        gradientFrom: "#0d47a1",
        gradientTo: "#01579b",
      },
      {
        id: "speed",
        label: "Speed",
        description: "Wave speed + committed moves",
        completed: false,
        current: false,
        color: "#006064",
        gradientFrom: "#006064",
        gradientTo: "#004d40",
      },
    ],
    sessions: [
      {
        day: 4,
        date: "2024-01-04",
        wavesCount: 0,
        dailyHighlight: "Minimal quick foot shifts proven to outperform aggressive moves",
        highlights: [
          "Astrodek drill assigned and started",
          "Key timing principle clearly identified",
          "Aggressive movements identified as the main blocker",
        ],
        focusPoints: [
          "Only shift foot when ON the wave with full speed",
          "Keep foot shifts minimal and quick — a flick, not a push",
          "Complete the Astrodek drill series before next session",
        ],
        approach:
          "Take the risk only when fully on the wave with speed — not before, not after. The foot shift should be a flick, not a push. Astrodek drill will build the muscle memory. Patience in timing is the unlock.",
        trials: [],
        dailyLog:
          "Michal's session focused on identifying the timing principle for foot movements. Small, quick shifts consistently outperform aggressive repositioning. The Astrodek drill was assigned to build the correct muscle memory. Key insight: commit to the move only when speed and wave position are both right — rushing it is the main mistake.",
        groupThemes: [
          "Foot position blocker",
          "Speed + readiness timing",
          "Minimal intentional movement",
        ],
        quotes: [
          "Take the risk only when ON the wave with speed. Minimal, quick foot shift is the key.",
        ],
        drills: ["Astrodek drill"],
      },
    ],
  },
];

export function getStudent(slug: string): Student | undefined {
  return students.find((s) => s.slug === slug);
}

export function getLatestSession(student: Student): Session | undefined {
  return student.sessions.at(-1);
}

export function getSuccessRate(trials: Trial[]): number {
  if (!trials.length) return 0;
  const total = trials.reduce((s, t) => s + t.attempts, 0);
  const success = trials.reduce((s, t) => s + t.successful, 0);
  return total ? Math.round((success / total) * 100) : 0;
}

export function getCurrentStageIndex(student: Student): number {
  const idx = student.roadmap.findIndex((s) => s.current);
  return idx >= 0 ? idx : student.roadmap.findIndex((s) => !s.completed);
}
