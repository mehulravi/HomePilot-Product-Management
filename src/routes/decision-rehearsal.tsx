import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { PageHeading, Notice, useVisit } from "@/components/layout";
import { useDemo } from "@/components/demo-provider";
import { scenarios } from "@/lib/homepilot";
export const Route = createFileRoute("/decision-rehearsal")({
  head: () => ({
    meta: [
      { title: "Decision Rehearsal — HomePilot" },
      {
        name: "description",
        content: "Explore branching, hypothetical post-booking situations before committing.",
      },
      { property: "og:title", content: "Decision Rehearsal — HomePilot" },
      { property: "og:description", content: "A little practice. A lot of clarity." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Rehearsal,
});
function Rehearsal() {
  useVisit("Decision Rehearsal");
  const { state, update } = useDemo();
  const count = Object.keys(state.rehearsal).length;
  return (
    <div className="container module-page">
      <PageHeading
        eyebrow="Decision Rehearsal"
        title="Try the decision. Not the commitment."
        description="Walk through four possible moments in an interior project. Your choices reveal trade-offs, not right or wrong answers."
      />
      <div className="rehearsal-progress">
        <span>{count} of 4 scenarios explored</span>
        <div>
          <span style={{ width: `${count * 25}%` }} />
        </div>
        <button className="text-button" onClick={() => update({ rehearsal: {} })}>
          <RotateCcw size={14} /> Restart rehearsal
        </button>
      </div>
      <div className="scenario-list">
        {scenarios.map((s, i) => {
          const choice = state.rehearsal[s.id];
          const option = s.options.find((o) => o.title === choice);
          return (
            <section className="panel scenario" key={s.id}>
              <span className="scenario-number">0{i + 1}</span>
              <div className="scenario-body">
                <span className="eyebrow">{s.name}</span>
                <h2>{s.situation}</h2>
                <div className="scenario-options">
                  {s.options.map((o) => (
                    <button
                      key={o.title}
                      className={`scenario-option ${choice === o.title ? "selected" : ""}`}
                      onClick={() => update({ rehearsal: { ...state.rehearsal, [s.id]: o.title } })}
                    >
                      {o.title}
                      {choice === o.title ? <Check size={18} /> : <ArrowRight size={18} />}
                    </button>
                  ))}
                </div>
                {option && (
                  <div className="consequence" aria-live="polite">
                    <span className="eyebrow">A POSSIBLE CONSEQUENCE</span>
                    <p>{option.effect}</p>
                    {choice === s.options[1]?.title && (
                      <button
                        className="text-button"
                        onClick={() =>
                          update({
                            rehearsal: { ...state.rehearsal, [s.id]: s.options[0]?.title ?? "" },
                          })
                        }
                      >
                        Rehearse asking for clarity first <ArrowRight size={14} />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
      {count === 4 && (
        <section className="completion-panel">
          <h2>You’ve given the what-ifs some thought.</h2>
          <p>Take your unresolved questions into a real conversation with your designer.</p>
          <Link to="/report" className="button">
            Bring it all together <ArrowRight size={17} />
          </Link>
        </section>
      )}
      <Notice>
        These scenarios are hypothetical and do not represent official Livspace policies, payment
        requirements, contractual guarantees or promised outcomes. Refer to your provider’s actual
        written agreement.
      </Notice>
    </div>
  );
}
