import { useEffect, useState } from "react";
import { Play, ChevronRight, Star, Eye } from "lucide-react";
import RubberSegment from "./RubberSegment";
import WarpText from "./text-animations/WarpText";
import VIEWS from "../data/youtube-views.json";

const formatViews = (n) =>
  new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n);

const FILTERS = ["All", "Motion Graphics", "Short Form", "Long Form"];

const CATEGORY_DOT = {
  "Long Form": "bg-blue-400",
  "Motion Graphics": "bg-red-400",
  "Short Form": "bg-fuchsia-400"
};

const PROJECTS = [
  {
    id: "Mdgq44cAzFI",
    hideViews: true,
    title: "VSL for Alex Eubank's Website",
    channel: "Alex Eubank",
    category: ["Long Form", "Motion Graphics"],
    featured: true,
    featuredNote: "VSL edited for Alex Eubank's website — 1.34M subscribers on YouTube"
  },
  {
    id: "zklMMpslxNg",
    title: "They COULDN'T Stop LAUGHING...",
    channel: "slater",
    category: "Long Form",
    featured: true,
    featuredNote: "Edited for slater — 2.61M subscribers on YouTube"
  },
  {
    id: "Bz8Kr8cU4kQ",
    title: "Your Life a Year From Now Starts With What You Do Today",
    channel: "Alex Eubank",
    category: "Long Form",
    featured: true,
    featuredNote: "Edited for Alex Eubank — 1.34M subscribers on YouTube"
  },
  {
    id: "sMffEVNdgyc",
    title: "Scoring 1 Amazing Goal For Every Letter in Illegal Soccer! (Roblox)",
    channel: "chizmo",
    category: "Long Form",
    featured: true,
    featuredNote: "Edited for chizmo — 3.8K subscribers on YouTube"
  },
  {
    id: "_7BB6hyUNOQ",
    title: "Steel Ball Run... But It's Real Life",
    channel: "Zander Small",
    category: "Long Form",
    featured: true,
    featuredNote: "Edited for Zander Small — 99.7K subscribers on YouTube"
  },
  {
    id: "28zfHgZ0WNw",
    title: "I Tested 1 Soccer Game From EVERY YEAR on Roblox",
    channel: "chizmo",
    category: "Long Form"
  },
  {
    id: "go-8lf_GbMs",
    title: "I Risked $25,000 Playing Online Blackjack… For This?!",
    channel: "Jakeywakey 2",
    category: "Long Form"
  },
  {
    id: "8agtEpOX0xg",
    title: "I Spent $100,000 on PRIVÉ Blackjack For THIS...",
    channel: "Jakeywakey 2",
    category: "Long Form"
  },
  {
    id: "-ILNn89JGxQ",
    hideViews: true,
    title: "SlaterSpins — Gambling Vlog",
    channel: "SlaterSpins",
    category: "Long Form"
  },
  {
    id: "-Sfxc-AzT1U",
    title: "Whatever I Win Gambling I Spend At Dinner",
    channel: "SlaterSpins",
    category: "Long Form"
  },
  {
    id: "IjO4vIjEwbE",
    title: "Scoring as Cristiano Ronaldo in EVERY Roblox Soccer Game",
    channel: "chizmo",
    category: "Long Form"
  },
  {
    id: "unvro80-GP0",
    title: "Playing Until I GET OP POWERS in Roblox Racket Rivals..",
    channel: "chizmo",
    category: "Long Form"
  },
  {
    id: "PkFPuLBshgc",
    title: "I Became YOUNG RONALDO in Roblox Soccer!",
    channel: "chizmo",
    category: "Long Form"
  },
  {
    id: "7_R27pa_NR4",
    title: "Spending $8,592,587 for The BEST JUMPSHOT in Arcade Basketball!",
    channel: "chizmo",
    category: "Long Form"
  },
  {
    id: "F-Bszz6Nwnc",
    title: "I Became LAMINE YAMAL in Roblox Soccer!",
    channel: "chizmo",
    category: "Long Form"
  },
  {
    id: "EBX_utIUtiw",
    title: "Scoring as Lionel Messi in EVERY Roblox Soccer Game",
    channel: "chizmo",
    category: "Long Form"
  },
  {
    id: "fk4cXXfkpdI",
    title: "I Spent 24 Hours as EMI MARTINEZ in Roblox!",
    channel: "chizmo",
    category: "Long Form"
  },
  {
    id: "-fXcTT15okg",
    title: "I Tested Roblox Soccer Games..",
    channel: "chizmo",
    category: "Long Form"
  },
  {
    id: "iPaFTnesEj4",
    title: "I Spent 24 Hours as CRISTIANO RONALDO in Roblox!",
    channel: "chizmo",
    category: "Long Form"
  },
  {
    id: "gT3Pi2Hk5qo",
    hideViews: true,
    title: "Ganley Documentary",
    channel: "RWZ PLAYER",
    category: "Motion Graphics"
  },
  {
    id: "0__jGsiR3Ys",
    hideViews: true,
    title: "Alex Eubank — Fitness Short #1",
    channel: "Alex Eubank",
    category: "Short Form",
    featured: true,
    featuredNote: "Edited for Alex Eubank — 2.6M followers on Instagram"
  },
  {
    id: "GBCtoUEdH0Q",
    hideViews: true,
    title: "Alex Eubank — Fitness Short #2",
    channel: "Alex Eubank",
    category: "Short Form",
    featured: true,
    featuredNote: "Edited for Alex Eubank — 2.6M followers on Instagram"
  },
  {
    id: "3j4uKFOkuD4",
    hideViews: true,
    title: "Short-Form Edit #1",
    channel: "RWZ PLAYER",
    category: "Short Form"
  },
  {
    id: "uzB6o93GKQI",
    hideViews: true,
    title: "Short-Form Edit #2",
    channel: "RWZ PLAYER",
    category: "Short Form"
  },
  {
    id: "jOoo_D-jLhE",
    hideViews: true,
    title: "Podcast Clip",
    channel: "RWZ PLAYER",
    category: "Short Form"
  }
].map((project) => ({
  ...project,
  categories: [project.category].flat(),
  // Re-uploads on my own channel would show my view counts, not the creator's
  views: project.hideViews ? null : (VIEWS[project.id] ?? null),
  url: `https://www.youtube.com/watch?v=${project.id}`,
  thumbnail: `https://i.ytimg.com/vi/${project.id}/hqdefault.jpg`
}));

const MOBILE_QUERY = "(max-width: 639px)";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches);

  useEffect(() => {
    const mql = window.matchMedia(MOBILE_QUERY);
    const onChange = (e) => setIsMobile(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return isMobile;
}

export default function MyWork() {
  const [filter, setFilter] = useState("All");
  const isMobile = useIsMobile();
  const projects = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter));

  return (
    <section id="my-work" className="scroll-mt-28 mx-auto max-w-7xl px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-neutral-300">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          My Work
        </span>
        <WarpText
          text="A showcase of viral-ready edits"
          color="#f8f5ff"
          warpStrength={0.18}
          warpScale={1.7}
          speed={1.5}
          pointerInfluence={0.42}
          pointerStrength={0.45}
          refraction={0.018}
          ripple
          fontSize="clamp(2.25rem, 6vw, 4rem)"
          fontWeight={800}
          fontFamily="inherit"
          letterSpacing="-0.02em"
          lineHeight={1.1}
          style={{ height: "110px" }}
          className="mt-4"
        />
        <p className="mt-4 text-neutral-400">
          Long-form and short-form edits — click any card to watch it on YouTube.
        </p>
      </div>

      {/* Horizontal scroll is only a fallback for very narrow phones */}
      <div className="mt-8 flex overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden">
        <RubberSegment
          className="mx-auto shrink-0 text-xs sm:text-sm"
          items={FILTERS}
          value={filter}
          onChange={(next) => setFilter(next)}
          trackColor="#18181b"
          thumbColor="#5227FF"
          textColor="#a3a3a3"
          activeTextColor="#ffffff"
          size={isMobile ? "xs" : "md"}
          equalSlots={!isMobile}
          radius={12}
          inset={3}
        />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <a
            key={project.id}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/60 transition-colors hover:border-white/20"
          >
            <div className="relative aspect-video overflow-hidden bg-neutral-950">
              <img
                src={project.thumbnail}
                alt={project.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/5 to-transparent" />

              <div className="absolute left-3 right-12 top-3 flex flex-wrap gap-1.5">
                {project.categories.map((category) => (
                  <div
                    key={category}
                    className="flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur"
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${CATEGORY_DOT[category]}`} />
                    {category}
                  </div>
                ))}
              </div>

              {project.featured && (
                <div className="group/star absolute right-3 top-3 z-10">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-brand backdrop-blur">
                    <Star className="h-4 w-4 fill-current" strokeWidth={0} />
                  </span>
                  <div className="pointer-events-none absolute right-0 top-full z-20 mt-2 w-56 rounded-lg border border-white/10 bg-neutral-900 p-3 text-xs leading-relaxed text-neutral-300 opacity-0 shadow-xl transition-opacity duration-150 group-hover/star:opacity-100">
                    {project.featuredNote}
                  </div>
                </div>
              )}

              <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-200 group-hover:bg-black/30 group-hover:opacity-100">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-xl transition-transform group-hover:scale-105">
                  <Play className="h-5 w-5 translate-x-0.5 fill-current" strokeWidth={0} />
                </span>
              </div>

              {project.views != null && (
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur transition-all duration-200 sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                  <Eye className="h-3.5 w-3.5" />
                  {formatViews(project.views)} views
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 p-3.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{project.title}</p>
                <p className="mt-0.5 text-xs text-neutral-500">{project.channel}</p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-neutral-600 transition-transform group-hover:translate-x-0.5 group-hover:text-neutral-400" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
