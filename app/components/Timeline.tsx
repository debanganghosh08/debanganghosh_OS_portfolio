// Contributions history, newest first.
// Keep every entry factual: only list PRs that exist, and never mark local
// (not yet submitted) fixes as merged or shipped.

type Status = "goal" | "in-progress" | "prs";

type TimelineEntry = {
  title: string;
  detail: string;
  status: Status;
  statusLabel: string;
};

export const cncfFixes = [
  { project: "kgateway", ref: "#14861", summary: "Policy status reporting" },
  { project: "Jaeger", ref: "#10493", summary: "LRU cache eviction bug" },
  { project: "OpenKruise", ref: "#2632", summary: "WorkloadSpread race condition" },
  { project: "Kyverno", ref: "#18668", summary: "time_parse layout bug" },
  { project: "Kyverno", ref: "#17731", summary: "CLI secret-lookup hang" },
  { project: "Volcano", ref: "#4505", summary: "vGPU accounting bug" },
];

const entries: TimelineEntry[] = [
  {
    title: "Current goal",
    detail: "Targeting GSoC 2027 / LFX Mentorship / Outreachy via CNCF",
    status: "goal",
    statusLabel: "Goal",
  },
  {
    title: "CNCF projects",
    detail:
      "Six local fixes for kgateway, Jaeger, OpenKruise, Kyverno and Volcano. Fix ready, pending submission: not yet opened as pull requests (details in the fix queue below).",
    status: "in-progress",
    statusLabel: "In progress",
  },
  {
    title: "Personal repositories",
    detail: "Several pull requests in my own repositories.",
    status: "prs",
    statusLabel: "Pull requests",
  },
  {
    title: "openMF/community-ai",
    detail: "Mifos community: 2 pull requests.",
    status: "prs",
    statusLabel: "2 PRs",
  },
  {
    title: "jax_privacy",
    detail: "Google DeepMind's JAX privacy library: 10 pull requests.",
    status: "prs",
    statusLabel: "10 PRs",
  },
];

const statusStyles: Record<Status, { dot: string; badge: string }> = {
  goal: {
    dot: "bg-yellow-400 shadow-[0_0_12px_rgba(250,204,21,0.9)]",
    badge: "text-yellow-300 border-yellow-500/40 bg-yellow-950/30",
  },
  "in-progress": {
    dot: "bg-fuchsia-400 shadow-[0_0_12px_rgba(232,121,249,0.9)]",
    badge: "text-fuchsia-300 border-fuchsia-500/40 bg-fuchsia-950/30",
  },
  prs: {
    dot: "bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]",
    badge: "text-cyan-300 border-cyan-500/40 bg-cyan-950/30",
  },
};

export default function Timeline() {
  return (
    <ol className="relative border-l border-cyan-900/50 ml-2 space-y-10">
      {entries.map((entry) => {
        const style = statusStyles[entry.status];
        return (
          <li key={entry.title} className="relative pl-8">
            <span
              aria-hidden
              className={`absolute -left-[5px] top-6 w-2.5 h-2.5 rounded-full ${style.dot}`}
            />
            <div className="p-6 rounded-lg border border-cyan-500/15 bg-cyan-950/10 backdrop-blur-md shadow-[0_0_30px_rgba(8,145,178,0.06)] transition-colors hover:border-cyan-400/30">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-bold tracking-wider text-white">{entry.title}</h3>
                <span
                  className={`text-[10px] uppercase tracking-widest font-bold px-2 py-1 border rounded-sm ${style.badge}`}
                >
                  {entry.statusLabel}
                </span>
              </div>
              <p className="mt-3 text-sm text-cyan-100/70 leading-relaxed font-light">{entry.detail}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
