import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Printer, ArrowRight, Check, FileText } from "lucide-react";
import { PageHeading, Notice, Modal, moduleLinks } from "@/components/layout";
import { useDemo } from "@/components/demo-provider";
import { costRange, money, familySummary, comparisonGaps, scenarios } from "@/lib/homepilot";
export const Route = createFileRoute("/report")({
  head: () => ({
    meta: [
      { title: "My Decision Report — HomePilot" },
      {
        name: "description",
        content:
          "Your illustrative budget, comparison gaps, family priorities and open questions in one printable report.",
      },
      { property: "og:title", content: "My Decision Report — HomePilot" },
      { property: "og:description", content: "A clearer picture. A more confident you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Report,
});
function Report() {
  const { state } = useDemo();
  const [booking, setBooking] = useState(false);
  const [previewed, setPreviewed] = useState(false);
  const range = costRange(state.expenses);
  const family = familySummary(state.family);
  const gaps = state.compared ? comparisonGaps(state.alternative) : [];
  return (
    <div className="container module-page report-page">
      <PageHeading
        eyebrow="My decision report"
        title="Your clarity, all in one place."
        description="A personal snapshot of what you’ve explored, what matters, and what’s still worth asking."
      />
      <div className="report-toolbar no-print">
        <span className="demo-label">Illustrative decision summary</span>
        <button className="button secondary" onClick={() => window.print()}>
          <Printer size={16} /> Print my report
        </button>
      </div>
      <section className="report-overview panel">
        <div>
          <span className="eyebrow">YOUR DEMO HOME</span>
          <h2>2BHK · Bhilai, Chhattisgarh</h2>
          <p>Independent HomePilot case study · Not a booking recommendation</p>
        </div>
        <FileText size={38} strokeWidth={1.3} />
        <div className="report-stats">
          <div>
            <span>Quotation</span>
            <strong>₹6,00,000</strong>
          </div>
          <div>
            <span>Simulated expenditure</span>
            <strong>
              {money(range.min)}–{money(range.max)}
            </strong>
          </div>
          <div>
            <span>Comfortable budget</span>
            <strong>{money(state.budget)}</strong>
          </div>
          <div>
            <span>Perspectives explored</span>
            <strong>{state.visited.length} / 5</strong>
          </div>
        </div>
      </section>
      <div className="report-grid">
        <section className="panel">
          <span className="eyebrow">01 · FINANCIAL OUTLOOK</span>
          <h2>Your comfort zone</h2>
          <p>
            {state.visited.includes("FutureProof")
              ? range.max > state.budget
                ? `${money(range.max - state.budget)} above your budget at the simulated maximum. Ask what can be adjusted.`
                : `${money(state.budget - range.max)} remains within your budget at the simulated maximum.`
              : "FutureProof has not been explored. The range currently shows the base quotation only."}
          </p>
          <p>
            Selected extras: {state.expenses.length ? state.expenses.join(", ") : "None selected"}.
          </p>
          <Link to="/futureproof" className="text-button no-print">
            Review budget <ArrowRight size={14} />
          </Link>
        </section>
        <section className="panel">
          <span className="eyebrow">02 · HOME PERSPECTIVE</span>
          <h2>Learning from similar homes</h2>
          <p>
            {state.homes.length
              ? `${state.homes.length} fictional home ${state.homes.length === 1 ? "journey" : "journeys"} viewed. Cost changes in these stories are illustrative, not predictive.`
              : "No detailed home journeys viewed yet. Explore fictional examples for a little context."}
          </p>
          <Link to="/hometwin" className="text-button no-print">
            Explore HomeTwin <ArrowRight size={14} />
          </Link>
        </section>
        <section className="panel">
          <span className="eyebrow">03 · COMPARISON GAPS</span>
          <h2>Details behind the prices</h2>
          {state.compared ? (
            <>
              <p>Alternative quotation: {money(state.alternativeAmount)}.</p>
              <ul>
                {gaps.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
              {gaps.length === 0 && (
                <p>Entered specifications match. Verify the written terms with both providers.</p>
              )}
            </>
          ) : (
            <p>
              No comparison generated yet. Compare the specifications before interpreting the price
              difference.
            </p>
          )}
          <Link to="/quote-dna" className="text-button no-print">
            Review comparison <ArrowRight size={14} />
          </Link>
        </section>
        <section className="panel">
          <span className="eyebrow">04 · FAMILY PRIORITIES</span>
          <h2>What matters at home</h2>
          <p>
            Shared:{" "}
            {family.shared.map((p) => p.name).join(", ") || "No shared priorities selected yet"}.
          </p>
          <p>
            Discuss:{" "}
            {family.discussion.map((p) => p.name).join(", ") ||
              "No individual differences recorded"}
            .
          </p>
          <Link to="/consensus" className="text-button no-print">
            Review household brief <ArrowRight size={14} />
          </Link>
        </section>
        <section className="panel">
          <span className="eyebrow">05 · DECISION REHEARSAL</span>
          <h2>Moments you’ve considered</h2>
          {scenarios.map((s) => (
            <p key={s.id}>
              <strong>{s.name}:</strong> {state.rehearsal[s.id] || "Not explored yet"}
            </p>
          ))}
          <Link to="/decision-rehearsal" className="text-button no-print">
            Continue rehearsal <ArrowRight size={14} />
          </Link>
        </section>
        <section className="panel">
          <span className="eyebrow">TAKE THIS INTO YOUR NEXT CONVERSATION</span>
          <h2>Questions still worth asking</h2>
          <ul>
            <li>Which extras are actually required for my site?</li>
            <li>Can both providers confirm identical scope and quantities?</li>
            <li>What are the written warranty and exclusion terms?</li>
            <li>When are changes approved, priced and documented?</li>
            <li>What are the payment, cancellation and refund terms?</li>
            {moduleLinks
              .filter((m) => !state.visited.includes(m.name))
              .map((m) => (
                <li key={m.name}>Explore {m.name} for additional perspective.</li>
              ))}
          </ul>
        </section>
      </div>
      <section className="completion-panel no-print">
        <h2>Curious about the next step?</h2>
        <p>Preview what a booking review might look like. No commitment or payment is involved.</p>
        <button
          className="button"
          onClick={() => {
            setBooking(true);
            setPreviewed(false);
          }}
        >
          Explore demo booking preview <ArrowRight size={16} />
        </button>
      </section>
      <Notice>
        This report is illustrative, not financial advice, a verified quote or a contract. It
        reflects activity saved in this browser only.
      </Notice>
      {booking && (
        <Modal title="A pause before the commitment." onClose={() => setBooking(false)}>
          <span className="demo-label">Simulated booking preview · No real booking</span>
          <p>2BHK apartment · Bhilai · Illustrative quotation ₹6,00,000</p>
          <h3>Before a real booking, confirm:</h3>
          <ul>
            <li>The final scope and itemised quotation</li>
            <li>Your family’s priorities and approved design</li>
            <li>Payment milestones and cancellation terms</li>
            <li>Any unresolved questions in your report</li>
          </ul>
          <Notice>No official policies, payment amounts or guarantees are represented here.</Notice>
          <button className="button" disabled={previewed} onClick={() => setPreviewed(true)}>
            {previewed ? (
              <>
                <Check size={16} /> Demo preview completed
              </>
            ) : (
              "Complete simulated preview"
            )}
          </button>
          {previewed && (
            <p role="status">
              You have not booked anything. No payment, contact request or personal information was
              collected.
            </p>
          )}
        </Modal>
      )}
    </div>
  );
}
