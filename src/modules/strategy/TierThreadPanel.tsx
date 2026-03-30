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
      <div className="panel-body tier-thread__grid">
        {tiers.map((tier) => {
          const tierMappings = mapping.filter((item) => item.tierId === tier.id);

          return (
            <article key={tier.id} className="tier-thread__column">
              <h3>
                {tier.label} - {tier.title}
              </h3>
              <p>{tier.description}</p>
              <ul>
                {tierMappings.map((item) => (
                  <li key={item.nodeId}>
                    <span>{item.nodeLabel}</span>
                    <small>Rolls up to: {item.rollsUpTo}</small>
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
