import { createFileRoute } from "@tanstack/react-router";
import { Users, Check } from "lucide-react";
import { PageHeading, Notice, useVisit } from "@/components/layout";
import { useDemo } from "@/components/demo-provider";
import { members, priorities, familySummary } from "@/lib/homepilot";
export const Route = createFileRoute("/consensus")({
  head: () => ({
    meta: [
      { title: "Consensus — HomePilot" },
      {
        name: "description",
        content: "Bring simulated family priorities into a shared household brief.",
      },
      { property: "og:title", content: "Consensus — HomePilot" },
      { property: "og:description", content: "One home. Everyone heard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Consensus,
});
function Consensus() {
  useVisit("Consensus");
  const { state, update } = useDemo();
  const summary = familySummary(state.family);
  const active = members.filter((m) => (state.family[m]?.length ?? 0) > 0).length;
  return (
    <div className="container module-page">
      <PageHeading
        eyebrow="Consensus"
        title="A home that feels right for everyone."
        description="Step into each family member’s shoes. Select their priorities and turn individual wishes into a shared direction."
      />
      <div className="family-grid">
        {members.map((m, i) => (
          <section className="panel family-card" key={m}>
            <div className={`family-avatar avatar-${i}`}>
              <Users size={23} />
            </div>
            <h2>{m}</h2>
            <span className="muted">{i === 0 ? "Customer" : "Simulated family member"}</span>
            <div className="priority-options">
              {priorities.map((p) => (
                <label
                  className={`priority-option ${state.family[m]?.includes(p) ? "selected" : ""}`}
                  key={p}
                >
                  <input
                    type="checkbox"
                    aria-label={`${m}: ${p}`}
                    checked={state.family[m]?.includes(p) ?? false}
                    onChange={() => {
                      const current = state.family[m] ?? [];
                      update({
                        family: {
                          ...state.family,
                          [m]: current.includes(p)
                            ? current.filter((x) => x !== p)
                            : [...current, p],
                        },
                      });
                    }}
                  />
                  {p}
                  <Check size={15} />
                </label>
              ))}
            </div>
          </section>
        ))}
      </div>
      <section className="panel consensus-summary" aria-live="polite">
        <span className="eyebrow">YOUR HOUSEHOLD BRIEF · {active} OF 4 VOICES INCLUDED</span>
        <h2>Common ground, made visible.</h2>
        <div className="question-grid">
          <div>
            <h3>Shared priorities</h3>
            <p className="muted">Chosen by two or more family members.</p>
            {summary.shared.length ? (
              summary.shared.map((p) => (
                <div className="summary-priority" key={p.name}>
                  <Check size={15} />
                  <strong>{p.name}</strong>
                  <span>{p.count}/4 members</span>
                </div>
              ))
            ) : (
              <p>No shared priorities yet. Add each member’s preferences above.</p>
            )}
          </div>
          <div>
            <h3>Worth a conversation</h3>
            <p className="muted">Chosen by one member. Individual priorities still matter.</p>
            {summary.discussion.length ? (
              summary.discussion.map((p) => (
                <span className="chip" key={p.name}>
                  {p.name}
                </span>
              ))
            ) : (
              <p>No individual differences identified yet.</p>
            )}
          </div>
        </div>
        <div className="household-brief">
          <strong>Consolidated preference summary</strong>
          <p>
            {active === 0
              ? "Your household brief will take shape as you select priorities."
              : `Your household shares an interest in ${summary.shared.map((p) => p.name.toLowerCase()).join(", ") || "no common priorities yet"}. ${summary.discussion.length ? `Discuss ${summary.discussion.map((p) => p.name.toLowerCase()).join(", ")} before finalising the design.` : "Review the scope together and confirm everyone has been heard."} ${active < 4 ? "Include the remaining voices for a fuller picture." : ""}`}
          </p>
        </div>
      </section>
      <Notice>
        All family profiles are simulated. No invitations or notifications are sent. Shared
        priorities indicate agreement, not a final design decision.
      </Notice>
    </div>
  );
}
