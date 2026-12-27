import RouteMap from "./RouteMap";
import { Cockatoo, WhaleTail, Wombat } from "./Animals";
import { LighthousePoster, PaperBoatPoster, TextSunsetPoster } from "./Posters";
import { Bridge, OperaHouse, Skyline, Train } from "./Scenery";
import { dsaRepo, education, mortgageIQ, projects, site, skills } from "@/lib/data";

const wrap = "relative mx-auto max-w-7xl px-5 sm:px-8";
const heading = "poster-type text-5xl sm:text-7xl";

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-link">
      {children}
    </a>
  );
}

export function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden bg-dawn pb-[30rem] md:min-h-[max(100svh,calc(44vw+15rem))] md:pb-72">
      <svg
        viewBox="0 0 1600 900"
        role="img"
        aria-label="Illustration of Sydney Harbour at dawn. Abishkar's portrait is inside the rising sun, a train crosses the Harbour Bridge with a cockatoo on its pylon, and a whale dives nearby."
        className="absolute bottom-0 right-0 w-[max(100%,62rem)] max-w-none overflow-visible"
      >
        <circle cx="1240" cy="400" r="640" fill="#f9b1b4" />
        <circle cx="1240" cy="400" r="460" fill="#fbc5ae" />
        <circle cx="1240" cy="400" r="320" fill="#fdd9a0" />
        <circle cx="1240" cy="400" r="222" fill="#ffc23d" />
        <image
          href="/assets/portrait.png"
          x="1018"
          y="178"
          width="444"
          height="444"
        />
        <path d="M-400,660 Q-100,600 180,640 T620,620 T1040,650 T1420,600 T2000,640 V900 H-400 Z" fill="#b45a9a" />
        <g transform="translate(70 700)">
          <Bridge fill="#7650c9" pylon="#5b3aa8" />
        </g>
        <svg x="150" y="614" width="640" height="80" className="overflow-visible">
          <g className="hero-train">
            <Train width="640" height="80" />
          </g>
        </svg>
        <rect x="-600" y="692" width="2800" height="18" fill="#1d1548" />
        <rect x="-600" y="770" width="2800" height="400" fill="#0b6c8a" />
        <g transform="translate(1010 782) scale(1.1)">
          <OperaHouse sail="#fffaf0" shade="#f79fb4" base="#1d1548" />
        </g>
        <g transform="translate(925 486)">
          <Cockatoo />
        </g>
        <g transform="translate(1476 772) scale(.8)">
          <WhaleTail fill="#4a3a9c" />
          <path d="M10,122 H110" stroke="#3d9ab3" strokeWidth="10" strokeLinecap="round" />
        </g>
        <g fill="#ffc23d">
          <rect x="1120" y="812" width="250" height="9" rx="4.5" />
          <rect x="1170" y="838" width="180" height="9" rx="4.5" />
          <rect x="1100" y="864" width="210" height="9" rx="4.5" />
        </g>
        <g fill="#3d9ab3">
          <rect x="160" y="818" width="220" height="8" rx="4" />
          <rect x="420" y="846" width="150" height="8" rx="4" />
          <rect x="700" y="826" width="190" height="8" rx="4" />
          <rect x="60" y="872" width="170" height="8" rx="4" />
        </g>
      </svg>

      <div className="relative w-full px-5 pt-28 sm:px-8 md:pt-32 xl:px-[7.75vw]">
        <h1 className="poster-type text-[clamp(2.9rem,5.9vw,9rem)] md:max-w-[56vw] md:portrait:max-w-none md:portrait:text-[10.5vw]">
          Abishkar&nbsp;Rai builds AI agents that know when to ask a human.
        </h1>
        <p className="mt-5 max-w-[40ch] text-lg font-semibold md:text-xl">
          I&apos;m a software and DevOps engineer at Mortgage House in Sydney.
        </p>
      </div>
    </section>
  );
}

export function MortgageIQ() {
  return (
    <section id="mortgageiq" className="relative bg-sandstone pb-24">
      {/* Harbour floor: the water above meets the rock the tunnels run through. */}
      <svg viewBox="0 0 1600 150" preserveAspectRatio="none" className="-mt-px block h-24 w-full sm:h-36" aria-hidden="true">
        <rect width="1600" height="150" fill="#0b6c8a" />
        <path d="M0,70 Q200,20 420,64 T860,60 T1240,76 T1600,44 V150 H0 Z" fill="#c4692f" />
        <path d="M0,104 Q240,60 520,98 T1020,92 T1600,86 V150 H0 Z" fill="#e59a4c" />
        <path d="M0,136 Q300,98 640,128 T1200,122 T1600,126 V151 H0 Z" fill="#f9cf86" />
      </svg>
      <div className={`${wrap} pt-12`}>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className={heading}>Under the harbour, MortgageIQ</h2>
            <p className="mt-5 max-w-[60ch] text-lg sm:text-xl">
              A multi-agent system I built to answer home loan questions. Pick one and follow it
              through the tunnels.
            </p>
          </div>
          <svg viewBox="0 0 260 170" className="w-52 shrink-0 md:w-64" aria-hidden="true">
            <path d="M0,170 V120 C0,40 56,0 130,0 C204,0 260,40 260,120 V170 Z" fill="#c4692f" />
            <path d="M20,170 V124 C20,58 70,20 130,20 C190,20 240,58 240,124 V170 Z" fill="#1d1548" />
            <g transform="translate(46 50)">
              <Wombat />
            </g>
          </svg>
        </div>
        <div className="mt-12">
          <RouteMap />
        </div>
        <p className="mt-6 max-w-[80ch] text-ink-muted">
          This demo runs in your browser. The calculator and eligibility results use rules from the
          MortgageIQ code, and the other answers are pre-written. It isn&apos;t financial advice.
        </p>
        <p className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
          <ExternalLink href={mortgageIQ.live}>Open the live app</ExternalLink>
          <ExternalLink href={mortgageIQ.code}>Read the code</ExternalLink>
        </p>

        <dl className="mt-20 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {mortgageIQ.decisions.map((d) => (
            <div key={d.title}>
              <dt className="sign-type text-xl">{d.title}</dt>
              <dd className="mt-2 max-w-[56ch] text-lg">{d.body}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-ink-muted">Built with {mortgageIQ.stack}.</p>
      </div>
    </section>
  );
}

const art = [LighthousePoster, PaperBoatPoster, TextSunsetPoster];

export function Projects() {
  return (
    <section id="projects" className="bg-jacaranda py-24 text-white">
      <div className={wrap}>
        <h2 className={heading}>More projects</h2>
        <div className="mt-14 grid gap-x-10 gap-y-20 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => {
            const Art = art[i];
            return (
              <article key={p.title}>
                <div className="bg-sail p-3 text-ink">
                  <Art />
                  <h3 className="poster-type px-1 pb-2 pt-5 text-[2.6rem]">{p.title}</h3>
                </div>
                <p className="mt-7 text-lg">{p.description}</p>
                <ol className="stops mt-6 font-bold">
                  {p.stops.map((stop) => (
                    <li key={stop}>{stop}</li>
                  ))}
                </ol>
                <p className="mt-6">{p.stack}</p>
                <p className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                  {p.links.map((l) => (
                    <ExternalLink key={l.href} href={l.href}>
                      {l.label}
                    </ExternalLink>
                  ))}
                </p>
              </article>
            );
          })}
        </div>
        <p className="mt-20 text-lg">
          I also keep my{" "}
          <ExternalLink href={dsaRepo}>algorithm solutions in JavaScript</ExternalLink> on GitHub.
        </p>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="bg-ink py-24 text-sail">
      <div className={`${wrap} grid gap-16 lg:grid-cols-2`}>
        <div>
          <h2 className={heading}>About me</h2>
          <div className="mt-8 max-w-[60ch] space-y-5 text-lg sm:text-xl">
            <p>
              I work in FinTech lending, on the APIs, partner integrations and release pipelines
              behind a loan platform, and on the AI agent its credit assessors use.
            </p>
            <p>
              I care most about reliability, security and automation: shorter release cycles,
              stronger authentication, and AI that takes manual work out of regulated systems.
            </p>
          </div>
          <h3 className="sign-type mt-12 text-xl">Education and certifications</h3>
          <p className="mt-3 text-lg">
            {education.degree}
            <br />
            {education.school}
          </p>
          <ul className="mt-4 text-lg">
            {education.certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={heading}>Skills</h2>
          <dl className="mt-8 border-t-4 border-sun">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-1 border-b border-white/25 py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-extrabold text-sun">{s.group}</dt>
                <dd>{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-[#32246e] pb-72 pt-24 text-sail sm:pb-96">
      <div className={wrap}>
        <h2 className={heading}>Talk to me</h2>
        <p className="mt-5 max-w-[56ch] text-lg sm:text-xl">
          I&apos;m open to new roles, collaborations and interesting projects. Email is the quickest
          way to reach me.
        </p>
        <p className="mt-10">
          <a
            href={`mailto:${site.email}`}
            className="poster-type break-all text-[clamp(1.9rem,6.5vw,5.5rem)] text-sun underline decoration-4 underline-offset-8 hover:decoration-8"
          >
            {site.email}
          </a>
        </p>
        <p className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-lg">
          <a href={site.phoneHref} className="text-link">
            {site.phone}
          </a>
          <ExternalLink href={site.linkedin}>LinkedIn</ExternalLink>
          <ExternalLink href={site.github}>GitHub</ExternalLink>
          <ExternalLink href={site.resume}>Resume (PDF)</ExternalLink>
        </p>
      </div>
      <svg
        viewBox="0 0 2160 460"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-0 h-64 w-full sm:h-80"
        aria-hidden="true"
      >
        <g transform="translate(0 390) scale(.68)">
          <Skyline fill="#1d1548" lights="1" />
        </g>
        <g transform="translate(730 390) scale(.68)">
          <Skyline fill="#1d1548" tower="#1d1548" lights="1" />
        </g>
        <g transform="translate(1460 390) scale(.68)">
          <Skyline fill="#1d1548" lights="1" />
        </g>
        <rect y="388" width="2160" height="72" fill="#120c33" />
      </svg>
    </footer>
  );
}
