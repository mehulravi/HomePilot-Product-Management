import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  MapPin,
  House,
  IndianRupee,
  Check,
  Wallet,
  Copy,
  ScanLine,
  Users,
  Route as RouteIcon,
  Sparkles,
  ChevronRight,
  FileText,
} from "lucide-react";
import hero from "@/assets/hero.asset.json";
import { useDemo } from "@/components/demo-provider";
import { money } from "@/lib/homepilot";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HomePilot — Your dream home. Without the guesswork." },
      {
        name: "description",
        content:
          "Explore your interior budget, compare quotations and make a more confident home decision. Independent illustrative case study.",
      },
      { property: "og:title", content: "Livspace HomePilot" },
      {
        property: "og:description",
        content: "Experience the decision before making the commitment.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});
const modules = [
  {
    name: "FutureProof",
    path: "/futureproof",
    icon: Wallet,
    number: "01",
    title: "A budget that sees ahead.",
    description:
      "Stress-test your quotation against the what-ifs. Find a comfortable financial cushion.",
    action: "Explore my budget",
    color: "rose",
    detail: "FINANCIAL CLARITY",
  },
  {
    name: "HomeTwin",
    path: "/hometwin",
    icon: Copy,
    number: "02",
    title: "Similar homes. New perspective.",
    description:
      "Discover journeys like yours and understand what made their final costs different.",
    action: "Find my home twin",
    color: "sage",
    detail: "REAL-WORLD PERSPECTIVE",
  },
  {
    name: "Quote DNA",
    path: "/quote-dna",
    icon: ScanLine,
    number: "03",
    title: "Compare more than the price.",
    description: "Put two quotations side by side. Spot the differences hiding behind the totals.",
    action: "Compare quotations",
    color: "sand",
    detail: "LIKE-FOR-LIKE COMPARISON",
  },
  {
    name: "Consensus",
    path: "/consensus",
    icon: Users,
    number: "04",
    title: "One home. Everyone heard.",
    description:
      "Bring your family’s priorities together. Find common ground before the big decisions.",
    action: "Align family priorities",
    color: "blue",
    detail: "FAMILY ALIGNMENT",
  },
  {
    name: "Decision Rehearsal",
    path: "/decision-rehearsal",
    icon: RouteIcon,
    number: "05",
    title: "A little practice. A lot of clarity.",
    description: "Walk through possible post-booking moments, without making a commitment.",
    action: "Rehearse my decision",
    color: "lavender",
    detail: "WHAT HAPPENS NEXT",
  },
] as const;
function Home() {
  const { state, update } = useDemo();
  const concerns = [
    { name: "Unexpected costs", path: "/futureproof" },
    { name: "Comparing options", path: "/quote-dna" },
    { name: "Family preferences", path: "/consensus" },
    { name: "What happens after booking", path: "/decision-rehearsal" },
  ] as const;
  return (
    <>
      <section className="home-hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="short-line" /> YOUR HOME. YOUR CLARITY.
          </div>
          <h1>
            Your dream home.
            <br />
            Without the{" "}
            <br />
            <em>guesswork.</em>
          </h1>
          <p>
            A little more clarity before a big commitment.
            <br className="desktop-break" /> Understand your quotation, explore possibilities,
            <br className="desktop-break" /> and decide with confidence.
          </p>
          <a href="#explore" className="button">
            Explore my home journey <ArrowRight size={17} />
          </a>
          <div className="hero-assurance">
            <ShieldCheck size={16} />
            <span>No commitment. Just a more informed you.</span>
          </div>
        </div>
        <div className="hero-photo">
          <img
            src={hero.url}
            alt="Sunlit living room with natural materials, warm seating and leafy plants"
            width={1600}
            height={1200}
            fetchPriority="high"
          />
          <div className="hero-photo-top">
            <span className="photo-pill">
              <span /> MADE FOR YOUR PEACE OF MIND
            </span>
          </div>
          <div className="photo-caption">
            <span>GOOD HOMES BEGIN WITH GOOD DECISIONS.</span>
            <p>
              Experience the decision.
              <br />
              <em>Before making the commitment.</em>
            </p>
          </div>
          <span className="photo-counter">01 — THE POSSIBILITIES</span>
        </div>
      </section>
      <div className="container">
        <section className="project-strip">
          <div className="project-label">
            <span className="project-icon">
              <House size={23} />
            </span>
            <div>
              <span className="eyebrow">YOUR DEMO PROJECT</span>
              <h3>A fresh start in Bhilai</h3>
              <span className="project-location">
                <MapPin size={12} /> Bhilai, Chhattisgarh <span>·</span> 2BHK apartment
              </span>
            </div>
          </div>
          <div className="project-number">
            <span>Current quotation</span>
            <strong>₹6,00,000</strong>
          </div>
          <div className="project-number">
            <span>Comfortable budget</span>
            <strong>{money(state.budget)}</strong>
          </div>
          <span className="demo-label">
            Illustrative project <span className="tiny-dot" />
          </span>
        </section>
        <section className="concern-section">
          <div>
            <span className="eyebrow">LET’S START WITH WHAT’S ON YOUR MIND</span>
            <h2>What would make you feel more confident?</h2>
            <p>Pick a concern for a little direction, or explore freely below.</p>
          </div>
          <div className="concern-chips">
            {concerns.map((c) => (
              <button
                key={c.name}
                aria-label={c.name}
                aria-pressed={state.concerns.includes(c.name)}
                className={`chip ${state.concerns.includes(c.name) ? "selected" : ""}`}
                onClick={() =>
                  update({
                    concerns: state.concerns.includes(c.name)
                      ? state.concerns.filter((x) => x !== c.name)
                      : [...state.concerns, c.name],
                  })
                }
              >
                {state.concerns.includes(c.name) ? (
                  <Check size={14} />
                ) : (
                  <span className="chip-plus">+</span>
                )}
                {c.name}
              </button>
            ))}
          </div>
          {state.concerns.length > 0 && (
            <div className="recommendations">
              <Sparkles size={16} /> A good place to start:{" "}
              {concerns
                .filter((c) => state.concerns.includes(c.name))
                .map((c) => (
                  <Link key={c.path} to={c.path}>
                    {modules.find((m) => m.path === c.path)?.name}
                    <ArrowUpRight size={13} />
                  </Link>
                ))}
            </div>
          )}
        </section>
        <section id="explore" className="explore-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">FIVE WAYS TO FIND YOUR CLARITY</span>
              <h2>Your home decision, from every angle.</h2>
              <p>Start anywhere. Take your time. Every step brings a little more certainty.</p>
            </div>
            <span className="explore-note">
              Your journey, your pace <span>↗</span>
            </span>
          </div>
          <div className="module-grid">
            {modules.map((m) => (
              <Link key={m.path} to={m.path} className={`module-card ${m.color}`}>
                <div className="module-top">
                  <span className="module-icon">
                    <m.icon size={25} strokeWidth={1.6} />
                  </span>
                  <span className="module-number">
                    {state.visited.includes(m.name) ? <Check size={17} /> : m.number}
                  </span>
                </div>
                <span className="module-name">{m.name}</span>
                <h3>{m.title}</h3>
                <p>{m.description}</p>
                <span className="module-action">
                  {m.action}
                  <ArrowUpRight size={18} />
                </span>
              </Link>
            ))}
            <div className="report-card">
              <div className="report-card-icon">
                <FileText size={26} strokeWidth={1.4} />
              </div>
              <span className="eyebrow">BRING IT ALL TOGETHER</span>
              <h3>
                A clearer picture.
                <br />A more confident you.
              </h3>
              <p>
                Your discoveries, preferences and open questions. All in one personal decision
                report.
              </p>
              <Link to="/report" className="report-card-link">
                View my decision report <ArrowRight size={16} />
              </Link>
              <span className="report-progress">
                {state.visited.length} of 5 perspectives explored
              </span>
            </div>
          </div>
        </section>
        <section className="closing-note">
          <ShieldCheck size={22} strokeWidth={1.4} />
          <div>
            <h3>Clarity first. Commitment later.</h3>
            <p>
              No booking pressure. No right or wrong answers. Just the space to make a decision that
              feels right for you.
            </p>
          </div>
          <Link to="/decision-rehearsal" aria-label="Explore decision rehearsal">
            <ChevronRight size={22} />
          </Link>
        </section>
      </div>
    </>
  );
}
