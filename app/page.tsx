import Image from "next/image";
import Link from "next/link";
import Timeline, { cncfFixes } from "./components/Timeline";

// Must match next.config.ts (set NEXT_PUBLIC_BASE_PATH when hosting under a sub-path).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const GITHUB_HANDLE = "debanganghosh08";
const GITHUB_URL = `https://github.com/${GITHUB_HANDLE}`;

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050510] text-cyan-50 font-mono selection:bg-fuchsia-500/30 selection:text-fuchsia-200 overflow-x-hidden">
      {/* Page-wide ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 right-0 h-[50vh] bg-gradient-to-t from-fuchsia-900/20 to-transparent opacity-30" />
        {/* Static colour blobs give the glass cards something to blur */}
        <div className="absolute top-[35%] -left-40 w-[32rem] h-[32rem] rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute top-[55%] -right-40 w-[36rem] h-[36rem] rounded-full bg-fuchsia-600/10 blur-3xl" />
        <div className="absolute bottom-[-10rem] left-1/3 w-[28rem] h-[28rem] rounded-full bg-purple-600/10 blur-3xl" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050510]/70 backdrop-blur-md border-b border-cyan-900/30">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="text-lg font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400 hover:to-cyan-400 transition-all duration-300"
          >
            DEBANGAN.GHOSH
          </Link>
          <div className="hidden sm:flex gap-8 text-xs font-bold tracking-widest uppercase text-cyan-700/80">
            <Link href="#timeline" className="hover:text-cyan-400 hover:drop-shadow-[0_0_5px_rgba(34,211,238,0.8)] transition-all">TIMELINE</Link>
            <Link href="#fixes" className="hover:text-fuchsia-400 hover:drop-shadow-[0_0_5px_rgba(232,121,249,0.8)] transition-all">FIX_QUEUE</Link>
            <Link href="#about" className="hover:text-purple-400 hover:drop-shadow-[0_0_5px_rgba(168,85,247,0.8)] transition-all">ABOUT</Link>
            <Link href="#contact" className="hover:text-yellow-400 hover:drop-shadow-[0_0_5px_rgba(250,204,21,0.8)] transition-all">CONTACT</Link>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        {/* Hero Section with animated grid */}
        <section className="relative overflow-hidden pt-32">
          <div aria-hidden className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#22d3ee22_1px,transparent_1px),linear-gradient(to_bottom,#22d3ee22_1px,transparent_1px)] bg-[size:4rem_4rem] animate-grid-drift [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_60%,transparent_100%)]" />
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[48rem] h-[28rem] rounded-full bg-[radial-gradient(closest-side,rgba(217,70,239,0.25),rgba(34,211,238,0.12),transparent)] blur-3xl animate-glow-pulse" />
          </div>

          <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-28 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/20 backdrop-blur-sm text-cyan-400 text-xs font-bold tracking-widest uppercase">
                <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,1)] animate-pulse" />
                OPEN-SOURCE CONTRIBUTOR
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white leading-[1.1] drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]">
                DEBANGAN <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-purple-500 to-cyan-500 animate-gradient-x">GHOSH</span>
              </h1>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-sm text-cyan-500 hover:text-cyan-300 transition-colors"
              >
                @{GITHUB_HANDLE}
              </a>
            </div>
            <p className="text-lg md:text-xl text-cyan-100/70 max-w-2xl leading-relaxed font-light border-l-2 border-fuchsia-500/50 pl-6">
              Open-source contributor focused on CNCF and Linux Foundation projects, on the path to GSoC, LFX Mentorship and Outreachy.
            </p>
            <div className="pt-4 flex flex-wrap gap-6">
              <Link
                href="#timeline"
                className="group relative px-8 py-3 bg-cyan-950/30 backdrop-blur-sm border border-cyan-500/50 text-cyan-300 font-bold tracking-widest uppercase text-sm overflow-hidden hover:bg-cyan-900/50 transition-all hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  VIEW CONTRIBUTIONS <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent -translate-x-full group-hover:animate-shimmer" />
              </Link>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-6 pb-20">
          {/* Contributions timeline */}
          <section id="timeline" className="py-20 space-y-12 scroll-mt-16">
            <SectionHeading title="// CONTRIBUTION_LOG" subtitle="Newest first" color="cyan" />
            <Timeline />
          </section>

          {/* CNCF fixes, pending submission */}
          <section id="fixes" className="py-20 space-y-12 border-t border-cyan-900/30 scroll-mt-16">
            <SectionHeading
              title="// FIX_QUEUE"
              subtitle="Local fixes, not yet opened as PRs"
              color="fuchsia"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {cncfFixes.map((fix, i) => (
                <ProjectCard
                  key={`${fix.project}${fix.ref}`}
                  title={`${fix.project} ${fix.ref}`}
                  description={fix.summary}
                  status="FIX READY · PENDING SUBMISSION"
                  color={(["cyan", "fuchsia", "purple", "yellow"] as const)[i % 4]}
                />
              ))}
            </div>
          </section>

          {/* About */}
          <section id="about" className="py-20 grid md:grid-cols-12 gap-12 border-t border-cyan-900/30 scroll-mt-16">
            <div className="md:col-span-4 space-y-8">
              <h2 className="text-2xl font-bold tracking-widest text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]">
                {"// ABOUT_ME"}
              </h2>

              {/* PLACEHOLDER AVATAR: public/me.png is the template's stock image.
                  Replace public/me.png with your own photo (keep the same filename). */}
              <div className="relative w-full aspect-[4/5] border border-cyan-500/30 rounded-sm overflow-hidden bg-cyan-950/30 group">
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(5,5,16,0.8)_100%)] z-10" />
                {/* Scanline effect */}
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(34,211,238,0.05)_1px,transparent_1px)] bg-[size:100%_4px] z-20 pointer-events-none" />

                <Image
                  src={`${basePath}/me.png`}
                  alt="Debangan Ghosh"
                  fill
                  className="object-cover z-0 opacity-60 group-hover:opacity-100 transition-all duration-500 grayscale group-hover:grayscale-0"
                />
              </div>
            </div>
            <div className="md:col-span-8 space-y-8 text-cyan-100/80 leading-relaxed font-light">
              <p>
                I&apos;m Debangan Ghosh (<span className="text-cyan-400">@{GITHUB_HANDLE}</span>). I contribute to open source, with pull requests to jax_privacy and openMF/community-ai and a set of CNCF fixes ready for submission. <strong className="text-fuchsia-400 font-bold">Current goal: GSoC 2027 / LFX Mentorship / Outreachy via CNCF.</strong>
              </p>
              <div className="p-6 bg-cyan-950/15 backdrop-blur-md border border-cyan-500/20 rounded-lg relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-cyan-500" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 font-mono text-sm">
                  <div>
                    <h3 className="text-cyan-400 mb-4 tracking-widest uppercase text-xs border-b border-cyan-800 pb-2">PULL_REQUESTS</h3>
                    <ul className="space-y-2 text-cyan-200/70">
                      <li className="flex items-center gap-2"><span className="text-fuchsia-500">›</span> jax_privacy: 10 PRs</li>
                      <li className="flex items-center gap-2"><span className="text-fuchsia-500">›</span> openMF/community-ai: 2 PRs</li>
                      <li className="flex items-center gap-2"><span className="text-fuchsia-500">›</span> Personal repositories</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-cyan-400 mb-4 tracking-widest uppercase text-xs border-b border-cyan-800 pb-2">IN_PROGRESS</h3>
                    <ul className="space-y-2 text-cyan-200/70">
                      <li className="flex items-center gap-2"><span className="text-fuchsia-500">›</span> kgateway, Jaeger, OpenKruise</li>
                      <li className="flex items-center gap-2"><span className="text-fuchsia-500">›</span> Kyverno, Volcano</li>
                      <li className="flex items-center gap-2"><span className="text-fuchsia-500">›</span> {cncfFixes.length} fixes pending submission</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact */}
          <section id="contact" className="py-20 border-t border-cyan-900/30 scroll-mt-16">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                LET&apos;S <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">CONNECT</span>
              </h2>
              <p className="text-cyan-200/60 text-lg">
                Maintainers and mentors: I&apos;m always glad to talk about issues, reviews, or project ideas.
              </p>
              <div className="flex flex-col items-center gap-6">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-10 py-4 bg-fuchsia-600 text-white font-bold tracking-widest uppercase text-sm hover:bg-fuchsia-500 transition-all hover:shadow-[0_0_30px_rgba(232,121,249,0.6)] hover:scale-105 duration-300"
                >
                  GITHUB / {GITHUB_HANDLE}
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="relative z-10 py-8 text-center text-xs font-mono text-cyan-900/70 border-t border-cyan-900/20">
        <p>
          © Debangan Ghosh · Built on the{" "}
          <a href="https://github.com/github-samples/gitfolio" target="_blank" rel="noopener noreferrer" className="text-cyan-700 hover:text-cyan-400 transition-all">
            GitFolio template
          </a>{" "}
          (MIT)
        </p>
      </footer>
    </div>
  );
}

function SectionHeading({ title, subtitle, color }: { title: string; subtitle: string; color: "cyan" | "fuchsia" }) {
  const titleColor =
    color === "cyan"
      ? "text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]"
      : "text-fuchsia-400 drop-shadow-[0_0_8px_rgba(232,121,249,0.6)]";
  return (
    <div className="flex flex-wrap items-end justify-between gap-2 border-b border-cyan-900/30 pb-4">
      <h2 className={`text-2xl font-bold tracking-widest ${titleColor}`}>{title}</h2>
      <span className="text-xs font-mono text-cyan-700">{subtitle}</span>
    </div>
  );
}

function ProjectCard({
  title,
  description,
  status,
  color,
}: {
  title: string;
  description: string;
  status: string;
  color: "cyan" | "fuchsia" | "purple" | "yellow";
}) {
  const colorClasses = {
    cyan: "hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]",
    fuchsia: "hover:border-fuchsia-500/50 hover:shadow-[0_0_20px_rgba(232,121,249,0.2)]",
    purple: "hover:border-purple-500/50 hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]",
    yellow: "hover:border-yellow-500/50 hover:shadow-[0_0_20px_rgba(234,179,8,0.2)]",
  };

  const textColors = {
    cyan: "group-hover:text-cyan-400",
    fuchsia: "group-hover:text-fuchsia-400",
    purple: "group-hover:text-purple-400",
    yellow: "group-hover:text-yellow-400",
  };

  return (
    <div
      className={`group space-y-4 p-6 rounded-lg bg-[#0a0a1a]/40 backdrop-blur-md border border-cyan-900/40 transition-all duration-300 ${colorClasses[color]}`}
    >
      <h3 className={`text-xl font-bold text-white tracking-wider transition-colors ${textColors[color]}`}>
        {title}
      </h3>
      <p className="text-sm text-cyan-100/60 leading-relaxed font-light border-l border-cyan-900/50 pl-4">
        {description}
      </p>
      <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-fuchsia-300 bg-fuchsia-950/30 px-2 py-1 border border-fuchsia-500/30 rounded-sm">
        {status}
      </span>
    </div>
  );
}

// Simple Icons
function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
