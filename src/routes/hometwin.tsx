import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, MapPin, Users, Check } from "lucide-react";
import { PageHeading, Notice, Modal, useVisit } from "@/components/layout";
import { useDemo } from "@/components/demo-provider";
import { money } from "@/lib/homepilot";
import hero from "@/assets/hero.asset.json";
import kitchen from "@/assets/kitchen.asset.json";
import bedroom from "@/assets/bedroom.asset.json";
import living from "@/assets/living.asset.json";
export const homes = [
  {
    id: "1",
    name: "The warm minimalist",
    location: "Bhilai",
    type: "2BHK",
    household: 3,
    quote: 600000,
    final: 645000,
    image: hero.url,
    change:
      "₹25,000 for additional electrical points and ₹20,000 for wardrobe upgrades. These additions were chosen by the fictional household.",
  },
  {
    id: "2",
    name: "A home for everyday living",
    location: "Raipur",
    type: "2BHK",
    household: 4,
    quote: 560000,
    final: 590000,
    image: kitchen.url,
    change:
      "₹15,000 for site adjustments and ₹15,000 for extra kitchen storage. The final scope differs from the initial quotation.",
  },
  {
    id: "3",
    name: "Room to grow",
    location: "Bhilai",
    type: "3BHK",
    household: 5,
    quote: 780000,
    final: 835000,
    image: bedroom.url,
    change:
      "₹30,000 for an additional wardrobe and ₹25,000 for civil work. A larger household chose more storage.",
  },
  {
    id: "4",
    name: "Simple, thoughtful spaces",
    location: "Durg",
    type: "2BHK",
    household: 2,
    quote: 480000,
    final: 510000,
    image: living.url,
    change:
      "₹20,000 for hardware upgrades and ₹10,000 for on-site adjustments. The original finish choices were retained.",
  },
];
export const Route = createFileRoute("/hometwin")({
  validateSearch: (
    s: Record<string, unknown>,
  ): { location?: string; property?: string; budget?: string } => ({
    location: typeof s["location"] === "string" ? s["location"] : "All locations",
    property: typeof s["property"] === "string" ? s["property"] : "All properties",
    budget: typeof s["budget"] === "string" ? s["budget"] : "All budgets",
  }),
  head: () => ({
    meta: [
      { title: "HomeTwin — HomePilot" },
      {
        name: "description",
        content: "Explore four fictional home journeys and illustrative cost variations.",
      },
      { property: "og:title", content: "HomeTwin — HomePilot" },
      { property: "og:description", content: "Similar homes. New perspective." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HomeTwin,
});
function HomeTwin() {
  useVisit("HomeTwin");
  const { state, update } = useDemo();
  const rawFilters = Route.useSearch();
  const filters = {
    location: rawFilters.location ?? "All locations",
    property: rawFilters.property ?? "All properties",
    budget: rawFilters.budget ?? "All budgets",
  };
  const navigate = Route.useNavigate();
  const [selected, setSelected] = useState<(typeof homes)[number] | null>(null);
  const [requested, setRequested] = useState(false);
  const filtered = homes.filter(
    (h) =>
      (filters.location === "All locations" || h.location === filters.location) &&
      (filters.property === "All properties" || h.type === filters.property) &&
      (filters.budget === "All budgets" ||
        (filters.budget === "Up to ₹6.5 lakh" ? h.final <= 650000 : h.final > 650000)),
  );
  return (
    <div className="container module-page">
      <PageHeading
        eyebrow="HomeTwin"
        title="A different home. A familiar journey."
        description="Find a little perspective in homes like yours. Explore fictional stories, not verified customer results."
      />
      <div className="filter-bar">
        {[
          {
            key: "location",
            name: "Location",
            values: ["All locations", "Bhilai", "Raipur", "Durg"],
          },
          { key: "property", name: "Property type", values: ["All properties", "2BHK", "3BHK"] },
          {
            key: "budget",
            name: "Final expenditure",
            values: ["All budgets", "Up to ₹6.5 lakh", "Above ₹6.5 lakh"],
          },
        ].map((f) => (
          <label key={f.key}>
            {f.name}
            <select
              aria-label={f.name}
              value={filters[f.key as keyof typeof filters]}
              onChange={(e) =>
                navigate({ search: (prev) => ({ ...prev, [f.key]: e.target.value }) })
              }
            >
              {f.values.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
        ))}
        <span>{filtered.length} illustrative homes</span>
      </div>
      <div className="homes-grid">
        {filtered.map((h) => (
          <button
            className="home-card"
            key={h.id}
            onClick={() => {
              setSelected(h);
              setRequested(false);
              if (!state.homes.includes(h.id)) update({ homes: [...state.homes, h.id] });
            }}
          >
            <div className="home-image">
              <img
                src={h.image}
                alt={`Interior reference for ${h.name}`}
                width={800}
                height={550}
                loading="lazy"
              />
              <span className="demo-label">Fictional home</span>
            </div>
            <div className="home-card-copy">
              <h2>
                {h.name}
                <ArrowUpRight size={20} />
              </h2>
              <p>
                <MapPin size={14} />
                {h.location}, Chhattisgarh · {h.type}
              </p>
              <p>
                <Users size={14} />
                {h.household} household members
              </p>
              <div className="home-cost">
                <div>
                  <small>Initial quotation</small>
                  <strong>{money(h.quote)}</strong>
                </div>
                <div>
                  <small>Illustrative final cost</small>
                  <strong>{money(h.final)}</strong>
                </div>
              </div>
              <span className="module-action">
                Explore the journey <ArrowUpRight size={17} />
              </span>
            </div>
          </button>
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="panel empty-state">
          <h2>No matching demo homes</h2>
          <p>Try another filter to explore these four fictional examples.</p>
          <button
            className="button secondary"
            onClick={() =>
              navigate({
                search: {
                  location: "All locations",
                  property: "All properties",
                  budget: "All budgets",
                },
              })
            }
          >
            Clear filters
          </button>
        </div>
      )}
      <Notice>
        All four profiles, costs and household stories are fictional. Photographs are interior
        references, not photos of these households.
      </Notice>
      {selected && (
        <Modal title={selected.name} onClose={() => setSelected(null)}>
          <img
            className="modal-image"
            src={selected.image}
            alt="Illustrative interior reference"
            width={800}
            height={500}
          />
          <span className="demo-label">Fictional demonstration profile</span>
          <p>
            {selected.location}, Chhattisgarh · {selected.type} · {selected.household} members
          </p>
          <div className="home-cost">
            <div>
              <small>Initial quotation</small>
              <strong>{money(selected.quote)}</strong>
            </div>
            <div>
              <small>Final expenditure</small>
              <strong>{money(selected.final)}</strong>
            </div>
          </div>
          <h3>Why did the cost change?</h3>
          <p>{selected.change}</p>
          <h3>A useful question for your designer</h3>
          <p>
            “Which site adjustments or upgrades could change my quotation, and when would I approve
            them?”
          </p>
          <button
            className="button secondary"
            onClick={() => setRequested(true)}
            disabled={requested}
          >
            {requested ? (
              <>
                <Check size={16} /> Simulated request noted
              </>
            ) : (
              "Preview a connection request"
            )}
          </button>
          {requested && (
            <p role="status">Demo only. No person was contacted and no request was sent.</p>
          )}
        </Modal>
      )}
    </div>
  );
}
