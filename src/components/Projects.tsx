import { Reveal } from "@/components/Reveal";

type Project = {
  title: string;
  kicker: string;
  subtitle: string;
  bullets: string[];
  stack: string[];
  links: { label: string; href: string }[];
  layout: "imageLeft" | "imageRight";
  imageSrc: string; // path relative to /public
};

function withBasePath(publicPath: string) {
  const base =
    (process.env.NEXT_PUBLIC_BASE_PATH ?? "").trim().replace(/\/+$/, "");
  const path = publicPath.startsWith("/") ? publicPath : `/${publicPath}`;
  return `${base}${path}`;
}

const projects: Project[] = [
  {
    title: "Health Checker (React Native)",
    kicker: "Mobile App • React Native",
    subtitle:
      "A health checking mobile app to track inputs and show clear results. Built with React Native and TypeScript with a utility-first UI approach.",
    bullets: [
      "Built with React Native + TypeScript + XML + Tailwind CSS styling",
      "Clean validation and friendly results UI",
      "Structured for adding more checks/features later",
    ],
    stack: ["React Native", "TypeScript", "XML", "Tailwind CSS"],
    links: [
      { label: "GitHub", href: "https://github.com/rahilkunwar3/Health-Checker-App" },
      { label: "Demo", href: "https://github.com/rahilkunwar3/Health-Checker-App" },
    ],
    layout: "imageLeft",
    imageSrc: "projects/health-checker.svg",
  },
  {
    title: "Simple Ballon d’Or Rating App",
    kicker: "Web App • Ratings",
    subtitle:
      "A simple rating app to compare players and track scoring criteria with a clean UI and fast interactions.",
    bullets: [
      "Built using React Native (JSX) with smooth UI flows",
      "Structured rating logic and clear comparison screens",
      "Designed for rapid iteration and UX clarity",
    ],
    stack: ["React Native", "JSX"],
    links: [
      { label: "GitHub", href: "https://github.com/rahilkunwar3/SimpleBallondor" },
      { label: "Live", href: "https://github.com/rahilkunwar3/SimpleBallondor" },
    ],
    layout: "imageRight",
    imageSrc: "projects/ballon-rating.svg",
  },
  {
    title: "Dashboard App",
    kicker: "Web App • Admin Dashboard",
    subtitle:
      "A dashboard-style application built in React Native with reusable components and scalable screen structure.",
    bullets: [
      "React Native (JSX) dashboard layout with consistent design system",
      "Reusable cards/sections designed for real data",
      "Extendable structure for API integration",
    ],
    stack: ["React Native", "JSX"],
    links: [
      { label: "GitHub", href: "https://github.com/rahilkunwar3/DashboardApp" },
      { label: "Live", href: "https://github.com/rahilkunwar3/DashboardApp" },
    ],
    layout: "imageLeft",
    imageSrc: "projects/dashboard.svg",
  },
];

export function Projects() {
  return (
    <div className="space-y-8">
      {projects.map((p, idx) => {
        const image = (
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-4 shadow-[0_12px_50px_rgba(0,0,0,0.35)] backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/7">
            <div className="absolute inset-0 bg-[radial-gradient(420px_220px_at_25%_20%,rgba(34,211,238,0.12),transparent_60%)]" />
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#071022] via-[#0a1630] to-[#081a1a]">
              <img
                alt={`${p.title} preview`}
                src={withBasePath(p.imageSrc)}
                className="absolute inset-0 h-full w-full object-cover"
                loading={idx === 0 ? "eager" : "lazy"}
              />
              <div className="absolute inset-0 opacity-40 [background:linear-gradient(110deg,transparent,rgba(34,211,238,0.10),transparent)] [background-size:200%_100%] animate-[shimmer_3s_ease-in-out_infinite]" />
            </div>
          </div>
        );

        const content = (
          <div>
            <p className="text-xs font-semibold tracking-wide text-cyan-200/70">
              {p.kicker}
            </p>
            <h3 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {p.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-white/65">{p.subtitle}</p>

            <ul className="mt-5 space-y-2 text-sm text-white/70">
              {p.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/80" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/75"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
              {p.links.map((l) => (
                <a
                  key={l.label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-white transition hover:bg-white/10"
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  {l.label}
                  <span aria-hidden className="transition group-hover:translate-x-0.5">
                    →
                  </span>
                </a>
              ))}
            </div>
          </div>
        );

        const isRight = p.layout === "imageRight";
        return (
          <Reveal key={p.title} delayMs={80 + idx * 60}>
            <article className="grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
              {isRight ? (
                <>
                  {content}
                  {image}
                </>
              ) : (
                <>
                  {image}
                  {content}
                </>
              )}
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

