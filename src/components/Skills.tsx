import { Reveal } from "@/components/Reveal";

type SkillCard = {
  title: string;
  subtitle: string;
  icon:
    | "html"
    | "css"
    | "js"
    | "react"
    | "next"
    | "node"
    | "express"
    | "mongo"
    | "python"
    | "spring"
    | "servlet"
    | "git"
    | "figma";
};

const cards: SkillCard[] = [
  { title: "HTML", subtitle: "Semantic & accessible markup", icon: "html" },
  { title: "CSS", subtitle: "Responsive layouts & styling", icon: "css" },
  { title: "JavaScript", subtitle: "Modern ES features & patterns", icon: "js" },
  { title: "React", subtitle: "Component-driven UI", icon: "react" },
  { title: "Next.js", subtitle: "SSR/SSG, routing, performance", icon: "next" },
  { title: "Node.js", subtitle: "APIs, auth, integrations", icon: "node" },
  { title: "Express.js", subtitle: "REST APIs & middleware", icon: "express" },
  { title: "MongoDB", subtitle: "Schemas, indexes, queries", icon: "mongo" },
  { title: "Python", subtitle: "Scripting & backend basics", icon: "python" },
  { title: "Spring Boot", subtitle: "Java backend services", icon: "spring" },
  { title: "Java Servlet", subtitle: "Server-side web fundamentals", icon: "servlet" },
  { title: "Git", subtitle: "Branching, PRs, teamwork", icon: "git" },
  { title: "Figma", subtitle: "UI collaboration & systems", icon: "figma" },
];

function Icon({ name }: { name: SkillCard["icon"] }) {
  const common =
    "h-5 w-5 text-cyan-300/90 drop-shadow-[0_0_10px_rgba(34,211,238,0.25)]";
  switch (name) {
    case "html":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none">
          <path
            d="M4 3h16l-1.6 18L12 22l-6.4-1L4 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M8 7h8M8 11h8M8 15h6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "css":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none">
          <path
            d="M4 3h16l-1.6 18L12 22l-6.4-1L4 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M8 8h8l-.5 5H9l-.2 2 3.2 1 3.2-1 .1-1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "js":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none">
          <path
            d="M4 4h16v16H4V4Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M11 9v7a2 2 0 0 1-2 2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M14 16c.2 1.3 1.2 2 2.6 2 1.3 0 2.4-.7 2.4-2 0-1.2-1-1.7-2.4-2l-.8-.2c-1.3-.3-1.8-.7-1.8-1.6 0-1 .9-1.7 2.1-1.7 1 0 1.8.4 2.2 1.3"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "react":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="1.6" fill="currentColor" />
          <path
            d="M12 4c2.8 0 5 3.6 5 8s-2.2 8-5 8-5-3.6-5-8 2.2-8 5-8Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M5.1 8.2c1.4-2.4 5.6-2.3 9.7.1 4.1 2.4 6.5 6.1 5.1 8.5-1.4 2.4-5.6 2.3-9.7-.1-4.1-2.4-6.5-6.1-5.1-8.5Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M5.1 15.8c-1.4-2.4 1-6.1 5.1-8.5 4.1-2.4 8.3-2.5 9.7-.1 1.4 2.4-1 6.1-5.1 8.5-4.1 2.4-8.3 2.5-9.7.1Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      );
    case "next":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 21c5 0 9-4 9-9s-4-9-9-9-9 4-9 9 4 9 9 9Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M9.2 15.9V8.2l5.6 7.7"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.8 15.9V8.2"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "node":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3 20 7.5v9L12 21 4 16.5v-9L12 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M9 11.5v4m6-4v4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "express":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none">
          <path
            d="M4 7h16M4 12h11M4 17h16"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M18 10.5 20 12l-2 1.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "mongo":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3c3 3 5 6.1 5 10 0 4-2.2 6.9-5 8-2.8-1.1-5-4-5-8 0-3.9 2-7 5-10Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12 6v15"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "python":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none">
          <path
            d="M9 11h6a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H10a3 3 0 0 0-3 3v1"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 13H9a3 3 0 0 0-3 3v1a3 3 0 0 0 3 3h5a3 3 0 0 0 3-3v-1"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="7.5" r="0.9" fill="currentColor" />
          <circle cx="14" cy="16.5" r="0.9" fill="currentColor" />
        </svg>
      );
    case "spring":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 20c4.7 0 8.5-3.3 8.5-7.4C20.5 7 16.7 4 12 4S3.5 7 3.5 12.6C3.5 16.7 7.3 20 12 20Z"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <path
            d="M8.2 14.6c1.2-3.1 4.6-6 7.9-6.4-1.2 1.7-1.6 3.5-1.2 5.3.4 1.7 1.5 3 2.9 3.7-3.1.7-7.6-.4-9.6-2.6Z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "servlet":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none">
          <path
            d="M7 3h7l3 3v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M14 3v4h4"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M8 12h8M8 15h8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "git":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none">
          <path
            d="M6 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm12-8a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM6 16h6a2 2 0 0 0 2-2V10h4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "figma":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2h-2.5a3.5 3.5 0 1 0 0 7H12V2Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M12 9H9.5a3.5 3.5 0 1 0 0 7H12V9Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M12 16v2.5a3.5 3.5 0 1 0 3.5-3.5H12Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M12 2h2.5a3.5 3.5 0 1 1 0 7H12V2Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M12 9h2.5a3.5 3.5 0 1 1 0 7H12V9Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
  }
}

export function Skills() {
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <p className="max-w-2xl text-sm leading-6 text-white/65">
          A suite of modern technologies engineered for scalable solutions,
          exceptional performance, and intuitive user interfaces.
        </p>
        <p className="hidden text-xs font-semibold tracking-wide text-white/40 sm:block">
          CORE_COMPETENCY_01
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, i) => (
          <Reveal key={c.title} delayMs={60 + i * 45}>
            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/7">
              <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100 bg-[radial-gradient(220px_120px_at_30%_20%,rgba(34,211,238,0.16),transparent_55%)]" />
              <div className="relative flex items-start gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-black/20">
                  <Icon name={c.icon} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{c.title}</p>
                  <p className="mt-1 text-xs leading-5 text-white/60">
                    {c.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

