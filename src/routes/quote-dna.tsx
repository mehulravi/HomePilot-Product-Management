import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AlertCircle, Check } from "lucide-react";
import { PageHeading, Notice, useVisit } from "@/components/layout";
import { useDemo } from "@/components/demo-provider";
import { specs, baseSpecs, alternativeSpecs, comparisonGaps, money } from "@/lib/homepilot";
export const Route = createFileRoute("/quote-dna")({
  head: () => ({
    meta: [
      { title: "Quote DNA — HomePilot" },
      {
        name: "description",
        content: "Compare interior quotations fairly on specifications, not price alone.",
      },
      { property: "og:title", content: "Quote DNA — HomePilot" },
      { property: "og:description", content: "Compare more than the price." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: QuoteDNA,
});
function QuoteDNA() {
  useVisit("Quote DNA");
  const { state, update } = useDemo();
  const [mode, setMode] = useState("sample");
  const gaps = comparisonGaps(state.alternative);
  return (
    <div className="container module-page">
      <PageHeading
        eyebrow="Quote DNA"
        title="Look beyond the bottom line."
        description="A lower price may mean a different scope. Compare the details, then ask both providers the right questions."
      />
      <div className="quote-controls">
        <label>
          Alternative quotation
          <select
            aria-label="Alternative quotation"
            value={mode}
            onChange={(e) => {
              setMode(e.target.value);
              if (e.target.value === "sample")
                update({
                  alternative: [...alternativeSpecs],
                  alternativeAmount: 480000,
                  compared: false,
                });
            }}
          >
            <option value="sample">Sample alternative · ₹4.8 lakh</option>
            <option value="manual">Enter my own specifications</option>
          </select>
        </label>
        {mode === "manual" && (
          <label>
            Alternative amount (₹)
            <input
              type="number"
              min={0}
              max={10000000}
              value={state.alternativeAmount}
              onChange={(e) =>
                update({ alternativeAmount: Math.max(0, Number(e.target.value)), compared: false })
              }
            />
          </label>
        )}
        <span className="demo-label">Both quotations are illustrative</span>
      </div>
      <section className="panel quote-panel">
        <div className="comparison-table">
          <div className="comparison-row table-heading">
            <strong>What’s being compared</strong>
            <div>
              <span>Quotation A · Livspace demo</span>
              <h2>₹6,00,000</h2>
            </div>
            <div>
              <span>Quotation B · Alternative demo</span>
              <h2>{money(state.alternativeAmount)}</h2>
            </div>
          </div>
          {specs.map((s, i) => (
            <div className="comparison-row" key={s}>
              <strong>{s}</strong>
              <span>{baseSpecs[i]}</span>
              <div>
                {mode === "manual" ? (
                  <input
                    aria-label={`Alternative ${s.toLowerCase()}`}
                    value={state.alternative[i] ?? ""}
                    placeholder="Not specified"
                    onChange={(e) => {
                      const next = [...state.alternative];
                      next[i] = e.target.value;
                      update({ alternative: next, compared: false });
                    }}
                  />
                ) : (
                  <span>{state.alternative[i]}</span>
                )}
                {!state.alternative[i]?.trim() ||
                /unspecified|not specified/i.test(state.alternative[i] ?? "") ? (
                  <small className="gap">
                    <AlertCircle size={13} /> Information missing
                  </small>
                ) : state.alternative[i] !== baseSpecs[i] ? (
                  <small className="gap">Different scope — verify</small>
                ) : (
                  <small className="match">
                    <Check size={13} /> Specification matches
                  </small>
                )}
              </div>
            </div>
          ))}
        </div>
        <button className="button" onClick={() => update({ compared: true })}>
          Generate comparison questions
        </button>
      </section>
      {state.compared && (
        <section className="panel questions-panel" aria-live="polite">
          <span className="eyebrow">A FAIRER CONVERSATION</span>
          <h2>{gaps.length} details to clarify before deciding</h2>
          <p>Ask both providers these questions. Neither quotation is a recommendation.</p>
          <div className="question-grid">
            <div>
              <h3>For Quotation A</h3>
              <ul>
                <li>Can you confirm each item’s exact grade, dimensions and quantity?</li>
                <li>What does the illustrative warranty cover and exclude?</li>
                <li>Can you provide a revised quote using the same scope as Quotation B?</li>
              </ul>
            </div>
            <div>
              <h3>For Quotation B</h3>
              <ul>
                {gaps.map((q) => (
                  <li key={q}>{q}</li>
                ))}
                <li>Are taxes, delivery, installation and all site work included in the total?</li>
              </ul>
            </div>
          </div>
        </section>
      )}
      <Notice>
        A price difference alone cannot determine value. These are fictional specifications, not
        official Livspace offerings or warranty terms.
      </Notice>
    </div>
  );
}
