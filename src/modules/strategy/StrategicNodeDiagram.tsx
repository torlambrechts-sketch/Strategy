export type DiagramNode = {
  id: string;
  label: string;
  lane: "source" | "center" | "target";
  active?: boolean;
};

export type DiagramEdge = {
  from: string;
  to: string;
  state: "active" | "potential";
};

type StrategicNodeDiagramProps = {
  title: string;
  caption: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
};

function lineClass(state: DiagramEdge["state"]) {
  return state === "active" ? "diagram-line-active" : "diagram-line-potential";
}

export function StrategicNodeDiagram({
  title,
  caption,
  nodes,
  edges,
}: StrategicNodeDiagramProps) {
  const sources = nodes.filter((node) => node.lane === "source");
  const centers = nodes.filter((node) => node.lane === "center");
  const targets = nodes.filter((node) => node.lane === "target");

  const resolveNode = (id: string) => nodes.find((node) => node.id === id);

  const nodePosition = (node: DiagramNode) => {
    const laneNodes = nodes.filter((candidate) => candidate.lane === node.lane);
    const idx = laneNodes.findIndex((candidate) => candidate.id === node.id);
    const count = laneNodes.length || 1;
    const y = ((idx + 1) / (count + 1)) * 320 + 20;
    return y;
  };

  const laneToX = (lane: DiagramNode["lane"]) => {
    if (lane === "source") {
      return 180;
    }
    if (lane === "center") {
      return 500;
    }
    return 820;
  };

  return (
    <section className="panel diagram-panel">
      <div className="panel-header">
        <h2 className="section-title">{title}</h2>
        <p className="section-caption">{caption}</p>
      </div>

      <div className="panel-body">
        <div className="diagram-grid" role="img" aria-label="Strategic alignment node pipeline">
          <div className="diagram-column">
            {sources.map((node) => (
              <div key={node.id} className={`diagram-node ${node.active ? "is-active" : ""}`}>
                {node.label}
              </div>
            ))}
          </div>

          <div className="diagram-column center">
            {centers.map((node) => (
              <div key={node.id} className={`diagram-node center-node ${node.active ? "is-active" : ""}`}>
                {node.label}
              </div>
            ))}
          </div>

          <div className="diagram-column">
            {targets.map((node) => (
              <div key={node.id} className={`diagram-node ${node.active ? "is-active" : ""}`}>
                {node.label}
              </div>
            ))}
          </div>

          <svg className="diagram-overlay" viewBox="0 0 1000 360" preserveAspectRatio="none">
            {edges.map((edge) => {
              const from = resolveNode(edge.from);
              const to = resolveNode(edge.to);
              if (!from || !to) {
                return null;
              }

              const startX = laneToX(from.lane);
              const startY = nodePosition(from);
              const endX = laneToX(to.lane);
              const endY = nodePosition(to);
              const midX = (startX + endX) / 2;

              return (
                <path
                  key={`${edge.from}-${edge.to}`}
                  className={lineClass(edge.state)}
                  d={`M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`}
                />
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
