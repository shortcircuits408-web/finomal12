import { useMemo, useState } from 'react';
import { Network, ShieldAlert } from 'lucide-react';
import { getEcosystemCopy } from '../../i18n/ecosystemLocalization';
import type { Language, NetworkNode, RiskTier } from '../../shared/types';
import type { NetworkGraphResponse } from './types';

interface FraudNetworkAnalysisViewProps {
  language: Language;
  graph: NetworkGraphResponse | null;
}

function nodeFill(tier: RiskTier): string {
  switch (tier) {
    case 'CRITICAL':
      return '#e11d48';
    case 'HIGH':
      return '#ea580c';
    case 'MEDIUM':
      return '#d97706';
    default:
      return '#059669';
  }
}

export function FraudNetworkAnalysisView({ language, graph }: FraudNetworkAnalysisViewProps) {
  const eco = getEcosystemCopy(language);
  const [selectedCluster, setSelectedCluster] = useState<string>('ALL');
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null);

  const clusterList = useMemo(() => {
    if (!graph) return [];
    const set = new Set<string>();
    for (const c of graph.muleClusters ?? []) {
      if (c.clusterId) set.add(c.clusterId);
    }
    for (const n of graph.nodes ?? []) {
      if (n.clusterId) set.add(n.clusterId);
    }
    return Array.from(set);
  }, [graph]);

  const visibleNodes = useMemo(() => {
    if (!graph) return [];
    const base =
      selectedCluster === 'ALL'
        ? graph.nodes
        : graph.nodes.filter((n) => n.clusterId === selectedCluster || !n.clusterId);
    return base.slice(0, 18);
  }, [graph, selectedCluster]);

  const visibleNodeIds = useMemo(
    () => new Set(visibleNodes.map((n) => n.id.toLowerCase())),
    [visibleNodes]
  );

  const visibleEdges = useMemo(() => {
    if (!graph) return [];
    return graph.edges.filter(
      (e) =>
        visibleNodeIds.has(e.from.toLowerCase()) &&
        visibleNodeIds.has(e.to.toLowerCase())
    );
  }, [graph, visibleNodeIds]);

  const positionedNodes = useMemo(() => {
    const cx = 360;
    const cy = 210;
    const radius = 155;
    return visibleNodes.map((node, idx) => {
      const angle = (2 * Math.PI * idx) / Math.max(1, visibleNodes.length);
      return {
        ...node,
        x: cx + Math.cos(angle) * radius,
        y: cy + Math.sin(angle) * radius,
      };
    });
  }, [visibleNodes]);

  const posMap = useMemo(
    () => new Map(positionedNodes.map((n) => [n.id.toLowerCase(), n])),
    [positionedNodes]
  );

  const connectedEdges = useMemo(() => {
    if (!selectedNode) return [];
    const targetId = selectedNode.id.toLowerCase();
    return visibleEdges.filter(
      (e) => e.from.toLowerCase() === targetId || e.to.toLowerCase() === targetId
    );
  }, [visibleEdges, selectedNode]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            {eco.bankNetwork.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
            {eco.bankNetwork.subtitle}
          </p>
        </div>

        <select
          value={selectedCluster}
          onChange={(e) => {
            setSelectedCluster(e.target.value);
            setSelectedNode(null);
          }}
          aria-label="Filter fraud cluster"
          className="min-h-[40px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-xs font-semibold text-slate-800 dark:text-slate-100"
        >
          <option value="ALL">
            {eco.bankNetwork.allClusters} ({clusterList.length})
          </option>
          {clusterList.map((cl) => (
            <option key={cl} value={cl}>
              {cl}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Interactive SVG Graph */}
        <section className="xl:col-span-2 rounded-2xl bg-slate-950 border border-slate-800 p-4 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <Network className="w-4 h-4 text-indigo-400" aria-hidden="true" />
              <span className="font-semibold">
                {positionedNodes.length} {eco.bankNetwork.accountsLabel} · {visibleEdges.length}{' '}
                {eco.bankNetwork.edgesLabel}
              </span>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="text-rose-400">● {eco.riskTiers.CRITICAL}</span>
              <span className="text-orange-400">● {eco.riskTiers.HIGH}</span>
              <span className="text-amber-400">● {eco.riskTiers.MEDIUM}</span>
              <span className="text-emerald-400">● {eco.riskTiers.LOW}</span>
            </div>
          </div>

          <svg
            viewBox="0 0 720 420"
            className="w-full h-[360px] sm:h-[420px] select-none"
            role="img"
            aria-label="Interactive Fraud Network Relationship Graph"
          >
            <defs>
              <marker
                id="arrow-susp"
                markerWidth="8"
                markerHeight="8"
                refX="18"
                refY="3"
                orient="auto"
              >
                <path d="M0,0 L0,6 L7,3 z" fill="#f43f5e" />
              </marker>
              <marker
                id="arrow-safe"
                markerWidth="8"
                markerHeight="8"
                refX="18"
                refY="3"
                orient="auto"
              >
                <path d="M0,0 L0,6 L7,3 z" fill="#475569" />
              </marker>
            </defs>

            {visibleEdges.map((edge) => {
              const from = posMap.get(edge.from.toLowerCase());
              const to = posMap.get(edge.to.toLowerCase());
              if (!from || !to) return null;
              const selId = selectedNode?.id.toLowerCase();
              const isHighlighted =
                Boolean(selId) &&
                (edge.from.toLowerCase() === selId || edge.to.toLowerCase() === selId);
              return (
                <line
                  key={edge.id}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={edge.suspicious ? '#f43f5e' : '#475569'}
                  strokeWidth={isHighlighted ? 2.8 : edge.suspicious ? 1.8 : 1.1}
                  strokeOpacity={selectedNode && !isHighlighted ? 0.25 : 0.85}
                  strokeDasharray={edge.relationship === 'shared_device' ? '4 3' : undefined}
                  markerEnd={edge.suspicious ? 'url(#arrow-susp)' : 'url(#arrow-safe)'}
                />
              );
            })}

            {positionedNodes.map((node) => {
              const isSelected = selectedNode?.id === node.id;
              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={() => setSelectedNode(node)}
                  className="cursor-pointer"
                >
                  <circle
                    r={isSelected ? 19 : 14}
                    fill={nodeFill(node.riskTier)}
                    stroke={isSelected ? '#ffffff' : '#0f172a'}
                    strokeWidth={isSelected ? 3 : 2}
                  />
                  <text
                    y={26}
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {node.label.slice(0, 18)}
                  </text>
                </g>
              );
            })}
          </svg>
        </section>

        {/* Node Relationship Inspector */}
        <aside className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4 self-start">
          {!selectedNode ? (
            <div className="py-10 text-center space-y-2">
              <ShieldAlert className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {eco.bankNetwork.inspectorEmpty}
              </p>
            </div>
          ) : (
            <>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {selectedNode.type.replace(/_/g, ' ')}
                </p>
                <h2 className="text-base font-bold font-mono text-slate-900 dark:text-white break-all">
                  {selectedNode.id}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 tabular-nums">
                  {eco.bankNetwork.tierLabel}:{' '}
                  <strong>{eco.riskTiers[selectedNode.riskTier]}</strong> ·{' '}
                  {eco.bankNetwork.riskScoreLabel}: <strong>{selectedNode.riskScore}/100</strong>
                </p>
                {selectedNode.clusterId && (
                  <p className="text-xs font-mono text-slate-500 mt-0.5">
                    {eco.bankNetwork.clusterLabel}: {selectedNode.clusterId}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white">
                  {eco.bankNetwork.connectedLinks} ({connectedEdges.length})
                </h3>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {connectedEdges.map((edge) => {
                    const peer = edge.from === selectedNode.id ? edge.to : edge.from;
                    const direction =
                      edge.from === selectedNode.id
                        ? eco.bankNetwork.outbound
                        : eco.bankNetwork.inbound;
                    return (
                      <div
                        key={edge.id}
                        className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-slate-700 dark:text-slate-300">
                            {direction} {edge.relationship.replace(/_/g, ' ')}
                          </span>
                          {edge.suspicious && (
                            <span className="text-rose-600 font-bold">
                              {eco.bankNetwork.suspiciousTag}
                            </span>
                          )}
                        </div>
                        <p className="font-mono text-slate-900 dark:text-white truncate mt-0.5">
                          {peer}
                        </p>
                        {edge.amount && (
                          <p className="text-[11px] text-slate-500 tabular-nums">
                            {eco.bankDashboard.colAmount}: ₹{edge.amount.toLocaleString('en-IN')}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
