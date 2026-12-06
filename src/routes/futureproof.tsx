import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Wallet } from "lucide-react";
import { PageHeading, Notice, useVisit } from "@/components/layout";
import { useDemo } from "@/components/demo-provider";
import { expenses, costRange, money } from "@/lib/homepilot";
export const Route = createFileRoute("/futureproof")({
  head: () => ({
    meta: [
      { title: "FutureProof — HomePilot" },
      {
        name: "description",
        content:
          "Stress-test an illustrative interior quotation against possible additional costs.",
      },
      { property: "og:title", content: "FutureProof — HomePilot" },
      { property: "og:description", content: "A budget that sees ahead." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: FutureProof,
});
function FutureProof() {
  useVisit("FutureProof");
  const { state, update } = useDemo();
  const range = costRange(state.expenses);
  const over = range.max > state.budget;
  return (
    <div className="container module-page">
      <PageHeading
        eyebrow="FutureProof"
        title="Make room for the what-ifs."
        description="Explore how possible additional expenses could affect your comfort zone. No surprises, just perspective."
      />
      <div className="two-column">
        <section className="panel">
          <span className="eyebrow">BUILD YOUR SCENARIO</span>
          <h2>What might your home need?</h2>
          <p className="muted">
            Select possible extras. These are hypothetical ranges, not estimates for your actual
            site.
          </p>
          <div className="expense-list">
            {expenses.map((e) => (
              <label
                key={e.id}
                className={`expense-item ${state.expenses.includes(e.id) ? "checked" : ""}`}
              >
                <input
                  type="checkbox"
                  checked={state.expenses.includes(e.id)}
                  onChange={() =>
                    update({
                      expenses: state.expenses.includes(e.id)
                        ? state.expenses.filter((x) => x !== e.id)
                        : [...state.expenses, e.id],
                    })
                  }
                />
                <div>
                  <strong>{e.name}</strong>
                  <small>{e.description}</small>
                  <span className="verify">Requires designer verification</span>
                </div>
                <span>
                  {money(e.min)}–{money(e.max)}
                </span>
              </label>
            ))}
          </div>
          <label className="slider-label" htmlFor="budget">
            Your comfortable budget <strong>{money(state.budget)}</strong>
          </label>
          <input
            id="budget"
            type="range"
            min={500000}
            max={1000000}
            step={5000}
            value={state.budget}
            onChange={(e) => update({ budget: Number(e.target.value) })}
          />
          <div className="range-labels">
            <span>₹5,00,000</span>
            <span>₹10,00,000</span>
          </div>
        </section>
        <aside className="panel result-panel">
          <span className="module-icon rose">
            <Wallet size={25} />
          </span>
          <span className="eyebrow">YOUR SIMULATED OUTLOOK</span>
          <h2>
            {money(range.min)}
            <br />
            <span className="muted">to {money(range.max)}</span>
          </h2>
          <p>Base quotation + selected potential extras</p>
          <div className="budget-bars">
            <label>
              Base quotation <strong>₹6,00,000</strong>
            </label>
            <div>
              <span style={{ width: "60%" }} />
            </div>
            <label>
              Simulated maximum <strong>{money(range.max)}</strong>
            </label>
            <div>
              <span
                className={over ? "over-budget" : ""}
                style={{ width: `${range.max / 10000}%` }}
              />
            </div>
            <label>
              Comfortable budget <strong>{money(state.budget)}</strong>
            </label>
            <div>
              <span className="budget-limit" style={{ width: `${state.budget / 10000}%` }} />
            </div>
          </div>
          <div className={`budget-status ${over ? "warning" : "success"}`} aria-live="polite">
            <Check size={18} />
            <div>
              <strong>
                {over
                  ? `${money(range.max - state.budget)} above your comfort zone`
                  : `${money(state.budget - range.max)} of breathing room`}
              </strong>
              <p>
                {over
                  ? "Consider adjusting scope or asking which extras are essential."
                  : "Your selected scenario stays within your comfortable budget."}
              </p>
            </div>
          </div>
          <Link to="/report" className="button">
            See my decision report <ArrowRight size={17} />
          </Link>
        </aside>
      </div>
      <section className="panel room-breakdown">
        <h3>What’s inside the ₹6 lakh quotation?</h3>
        <div>
          {[
            ["Kitchen", 240000],
            ["Bedroom", 150000],
            ["Living room", 120000],
            ["Other interiors", 90000],
          ].map(([name, value]) => (
            <div key={name}>
              <span>{name}</span>
              <strong>{money(Number(value))}</strong>
            </div>
          ))}
        </div>
      </section>
      <Notice>
        All figures are hypothetical. Selected extras may overlap or may not be needed. Ask your
        designer for an itemised, site-specific revision.
      </Notice>
    </div>
  );
}
