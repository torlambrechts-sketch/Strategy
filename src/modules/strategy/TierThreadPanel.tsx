import type { TierDefinition, TierMapping } from "@/types/strategy";

type TierThreadPanelProps = {
  tiers: TierDefinition[];
  mapping: TierMapping[];
};

export function TierThreadPanel({ tiers, mapping }: TierThreadPanelProps) {
  return (
    <section className="panel">
      <header className="panel-header">
        <h2 className="section-title">Tier traceability</h2>
        <p className="section-caption">
          Unbroken thread from Tier 5 operational KPI back to Tier 1 corporate purpose.
        </p>
      </header>
      <div className="panel-body tier-thread-grid">
        {tiers.map((tier) => {
          const tierMappings = mapping.filter((item) => item.tierId === tier.id);

          return (
            <article key={tier.id} className="tier-column">
              <h3 className="tier-label">
                {tier.label} - {tier.title}
              </h3>
              <p className="tier-description">{tier.description}</p>
              <ul className="tier-list">
                {tierMappings.map((item) => (
                  <li key={item.nodeId} className="tier-list-item">
                    <span className="tier-item">{item.nodeLabel}</span>
                    <small className="tier-rollup">Rolls up to: {item.rollsUpTo}</small>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
