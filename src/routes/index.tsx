import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import homeCss from "../components/home/home.css?url";
import { ALL_PROJECTS } from "../components/work/data";

const TITLE = "Sprint Labs · AI-native product studio, London";
const DESCRIPTION =
  "Sprint Labs is an AI-native product studio in London, run by Luke. I turn ideas into working products in days or weeks, not quarters.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: "https://sprintlabs.uk" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap",
      },
      { rel: "stylesheet", href: homeCss },
    ],
  }),
  component: Index,
});

const EMAIL = "luke@sprintlabs.uk";
const CTA_EMAIL = `mailto:${EMAIL}?subject=Sprint%20Labs%20enquiry`;

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight"];
const TOTAL = NUMBER_WORDS[ALL_PROJECTS.length] ?? String(ALL_PROJECTS.length);

const STATUS_DOT = { Live: "#ff5e00", "In development": "#e8c547", Prototype: "#8ab4ff" };

// Speed bars behind "momentum.", furthest first. x and w place each bar at rest; dx and s move it
// to the next bar's place, so every cycle ends exactly where it started.
const TRAIL = [
  { x: "0.585em", w: "0.022em", dx: "-0.13em", s: 0 },
  { x: "0.43em", w: "0.048em", dx: "-0.155em", s: 0.458 },
  { x: "0.255em", w: "0.085em", dx: "-0.175em", s: 0.565 },
  { x: "0.045em", w: "0.135em", dx: "-0.21em", s: 0.63 },
];
const REPLAY_GAP_MS = 3300;

const STEPS = [
  {
    name: "Brief",
    body: "We start with a conversation, not a form. You tell me what you're trying to achieve, and I ask the questions that find the real problem.",
  },
  {
    name: "Build",
    body: "I use AI-native tools and a lean process to move faster than a traditional agency. You see working software in days, not tickets and weekly stand-ups.",
  },
  {
    name: "Ship",
    body: "I put it live and hand it over cleanly. You own everything: the code, the design and the infrastructure. No lock-in.",
  },
];

function project(id: string) {
  const p = ALL_PROJECTS.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown project: ${id}`);
  return p;
}

function Caption({ id }: { id: string }) {
  const p = project(id);
  return (
    <div className="hm-cap">
      <h3 className="hm-name">{p.name}</h3>
      <span className="hm-status" style={{ "--dot": STATUS_DOT[p.status] } as CSSProperties}>
        {p.status}
      </span>
      <p className="hm-line">{p.headline}</p>
    </div>
  );
}

function Chevrons() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 4l8 8-8 8M12 4l8 8-8 8"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// BUILD goes up letter by letter, then "momentum." charges in. Pointing at it or tapping it kicks
// it off again. The timing lives in home.css, and nothing moves if the visitor prefers less motion.
function Headline() {
  const [kicks, setKicks] = useState(0);
  const lastRun = useRef(0);
  useEffect(() => {
    lastRun.current = performance.now();
  }, []);
  const kick = () => {
    if (performance.now() - lastRun.current < REPLAY_GAP_MS) return;
    lastRun.current = performance.now();
    setKicks((n) => n + 1);
  };
  return (
    <h1 className="hm-h1" aria-label="BUILD momentum." onPointerEnter={kick}>
      <span className="hm-build">
        {[..."BUILD"].map((letter, i) => (
          <span key={letter} className="hm-letter" style={{ "--i": i } as CSSProperties}>
            {letter}
          </span>
        ))}
      </span>{" "}
      <span key={kicks} className={kicks ? "hm-mom hm-again" : "hm-mom"}>
        <span className="hm-trail" aria-hidden="true">
          {TRAIL.map((t) => (
            <i
              key={t.x}
              style={{ "--x": t.x, "--w": t.w, "--dx": t.dx, "--s": t.s } as CSSProperties}
            />
          ))}
          <i className="hm-next" style={{ "--x": "0.045em", "--w": "0.135em" } as CSSProperties} />
        </span>
        <span className="hm-word">momentum.</span>
      </span>
    </h1>
  );
}

function Index() {
  return (
    <div className="hm">
      <nav className="hm-nav" aria-label="Main">
        <div className="hm-wrap hm-nav-in">
          <Link to="/" className="hm-mark">
            Sprint<span className="hm-a">Labs.</span>
          </Link>
          <div className="hm-links">
            <Link to="/work" className="hm-link">
              Work
            </Link>
            <a href="#how" className="hm-link hm-wide">
              How I work
            </a>
            <a href="/client-portal" rel="nofollow" className="hm-link">
              <svg width="11" height="12" viewBox="0 0 18 20" fill="none" aria-hidden="true">
                <rect x="2" y="8" width="14" height="10" rx="2" stroke="currentColor" />
                <path d="M5 8V6a4 4 0 0 1 8 0v2" stroke="currentColor" strokeWidth="2" />
              </svg>
              Client Portal
            </a>
            <a href={CTA_EMAIL} className="hm-navbtn hm-wide">
              Email me
            </a>
          </div>
        </div>
      </nav>

      <main>
        <header className="hm-hero">
          <div className="hm-grid" aria-hidden="true" />
          <div className="hm-wrap">
            <Headline />
            <div className="hm-lede">
              <p>
                I'm Luke. Sprint Labs is my AI-native product studio in London. I turn ideas into
                working products in days or weeks, not quarters.
              </p>
              <div className="hm-acts">
                <a href={CTA_EMAIL} className="hm-btn">
                  Email me
                </a>
                <Link to="/work" className="hm-text">
                  See the work
                </Link>
              </div>
            </div>
          </div>
        </header>

        <section className="hm-work" aria-labelledby="work-h">
          <div className="hm-wrap">
            <div className="hm-head">
              <h2 id="work-h" className="hm-h2">
                Recent work
              </h2>
              <Link to="/work" className="hm-text">
                See all {TOTAL} projects
              </Link>
            </div>
            <div className="hm-projects">
              <Link to="/work" hash="mentor-hub" className="hm-project hm-lead">
                <div className="hm-shot">
                  <img
                    src="/work/mentor-hub.webp"
                    width={1920}
                    height={1200}
                    alt="Mentor Hub dashboard showing match reports, welfare flags and this week's calendar"
                  />
                </div>
                <Caption id="mentor-hub" />
              </Link>
              <Link to="/work" hash="founders-way" className="hm-project">
                <div className="hm-shot hm-pair hm-screen">
                  <img
                    src="/work/founders-way.webp"
                    width={1920}
                    height={1200}
                    loading="lazy"
                    alt="The Founders' Way home page with a featured episode and the latest episodes"
                  />
                </div>
                <Caption id="founders-way" />
              </Link>
              <Link to="/work" hash="gk-icon" className="hm-project">
                <div className="hm-shot hm-pair">
                  <div className="hm-phone">
                    <img
                      src="/work/gk-icon.webp"
                      width={780}
                      height={1688}
                      loading="lazy"
                      alt="GK Icon app home screen with a training streak and today's drill"
                    />
                  </div>
                </div>
                <Caption id="gk-icon" />
              </Link>
            </div>
            <Link to="/work" className="hm-text hm-narrow hm-all">
              See all {TOTAL} projects
            </Link>
          </div>
        </section>

        <section id="how" className="hm-how" aria-labelledby="how-h">
          <div className="hm-wrap">
            <h2 id="how-h" className="hm-h2">
              How I work
            </h2>
            <ol className="hm-steps">
              {STEPS.map((s, i) => (
                <li key={s.name} className="hm-step">
                  <h3>
                    {s.name}
                    {i < STEPS.length - 1 && <Chevrons />}
                  </h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="hm-end" aria-labelledby="end-h">
          <div className="hm-wrap hm-end-in">
            <h2 id="end-h">
              Ready to build <span className="hm-a">momentum?</span>
            </h2>
            <div>
              <p>
                Tell me what you're trying to build. I'll give you a straight view on what's
                possible, how long it takes and what it costs. You deal with me directly, from first
                email to handover.
              </p>
              <div className="hm-acts">
                <a href={CTA_EMAIL} className="hm-btn">
                  Email me
                </a>
                <a href={CTA_EMAIL} className="hm-text">
                  {EMAIL}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="hm-foot">
        <div className="hm-wrap hm-foot-in">
          <span className="hm-mark">
            Sprint<span className="hm-a">Labs.</span>
          </span>
          <span>© {new Date().getFullYear()} Sprint Labs, North London</span>
        </div>
      </footer>
    </div>
  );
}
