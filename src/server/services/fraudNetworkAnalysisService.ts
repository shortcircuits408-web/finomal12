import type {
  FraudNetworkSummary,
  NetworkEdge,
  NetworkNode,
  RiskReason,
} from '../../shared/types';
import {
  SYNTHETIC_GRAPH_EDGES,
  SYNTHETIC_GRAPH_NODES,
} from '../syntheticDataset';

export interface NetworkAssessment {
  networkPoints: number;
  summary: FraudNetworkSummary;
  reasons: RiskReason[];
}

export class FraudNetworkAnalysisService {
  private readonly baseNodes: NetworkNode[] = [...SYNTHETIC_GRAPH_NODES];
  private readonly baseEdges: NetworkEdge[] = [...SYNTHETIC_GRAPH_EDGES];

  getFullGraph(dynamicEdges: NetworkEdge[] = [], dynamicNodes: NetworkNode[] = []): {
    nodes: NetworkNode[];
    edges: NetworkEdge[];
    muleClusters: Array<{ clusterId: string; flaggedNodes: number; totalAmount: number }>;
  } {
    const nodeMap = new Map<string, NetworkNode>();
    for (const n of this.baseNodes) nodeMap.set(n.id.toLowerCase(), n);
    for (const n of dynamicNodes) {
      if (!nodeMap.has(n.id.toLowerCase())) nodeMap.set(n.id.toLowerCase(), n);
    }

    const edgeMap = new Map<string, NetworkEdge>();
    for (const e of this.baseEdges) edgeMap.set(e.id, e);
    for (const e of dynamicEdges) edgeMap.set(e.id, e);

    const nodes = Array.from(nodeMap.values());
    const edges = Array.from(edgeMap.values());

    const clusterTotals = new Map<string, { flaggedNodes: number; totalAmount: number }>();
    for (const n of nodes) {
      if (n.clusterId && n.flagged) {
        const entry = clusterTotals.get(n.clusterId) ?? { flaggedNodes: 0, totalAmount: 0 };
        entry.flaggedNodes += 1;
        clusterTotals.set(n.clusterId, entry);
      }
    }
    for (const e of edges) {
      const fromNode = nodeMap.get(e.from.toLowerCase());
      const toNode = nodeMap.get(e.to.toLowerCase());
      const cid = toNode?.clusterId || fromNode?.clusterId;
      if (cid && e.suspicious) {
        const entry = clusterTotals.get(cid) ?? { flaggedNodes: 0, totalAmount: 0 };
        entry.totalAmount += e.amount ?? 0;
        clusterTotals.set(cid, entry);
      }
    }

    const muleClusters = Array.from(clusterTotals.entries()).map(([clusterId, stats]) => ({
      clusterId,
      ...stats,
    }));

    return { nodes, edges, muleClusters };
  }

  analyzeTarget(params: {
    upiId: string;
    senderAccountRef?: string;
    clusterId?: string;
  }): NetworkAssessment {
    const target = params.upiId.trim().toLowerCase();
    const { nodes, edges } = this.getFullGraph();
    const nodeById = new Map(nodes.map((n) => [n.id.toLowerCase(), n]));

    // Build undirected adjacency for hop-distance discovery to flagged nodes
    const adj = new Map<string, string[]>();
    for (const edge of edges) {
      const u = edge.from.toLowerCase();
      const v = edge.to.toLowerCase();
      adj.set(u, [...(adj.get(u) ?? []), v]);
      adj.set(v, [...(adj.get(v) ?? []), u]);
    }

    const visited = new Map<string, number>();
    const queue: Array<{ id: string; dist: number }> = [{ id: target, dist: 0 }];
    visited.set(target, 0);

    const connectedFlagged: Array<{ id: string; dist: number }> = [];
    while (queue.length > 0) {
      const curr = queue.shift()!;
      if (curr.dist >= 2) continue;
      for (const next of adj.get(curr.id) ?? []) {
        if (!visited.has(next)) {
          const nextDist = curr.dist + 1;
          visited.set(next, nextDist);
          queue.push({ id: next, dist: nextDist });
          const nextNode = nodeById.get(next);
          if (nextNode?.flagged) {
            connectedFlagged.push({ id: next, dist: nextDist });
          }
        }
      }
    }

    const targetNode = nodeById.get(target);
    const effectiveCluster = params.clusterId ?? targetNode?.clusterId ?? null;

    if (effectiveCluster) {
      for (const n of nodes) {
        if (
          n.clusterId === effectiveCluster &&
          n.id.toLowerCase() !== target &&
          n.flagged &&
          !connectedFlagged.some((c) => c.id === n.id.toLowerCase())
        ) {
          connectedFlagged.push({ id: n.id.toLowerCase(), dist: 1 });
        }
      }
    }

    const shortestFlaggedHops =
      connectedFlagged.length > 0
        ? Math.min(...connectedFlagged.map((c) => c.dist))
        : null;

    const potentialMuleChain =
      targetNode?.type === 'mule' ||
      edges.some(
        (e) =>
          (e.from.toLowerCase() === target || e.to.toLowerCase() === target) &&
          e.relationship === 'mule_relay'
      );

    let networkPoints = 0;
    const reasons: RiskReason[] = [];

    if (targetNode?.flagged && shortestFlaggedHops === 1) {
      networkPoints = 15;
    } else if (shortestFlaggedHops === 1) {
      networkPoints = 13;
    } else if (shortestFlaggedHops === 2) {
      networkPoints = 9;
    } else if (effectiveCluster) {
      networkPoints = 10;
    }

    if (networkPoints > 0) {
      reasons.push({
        code: 'NETWORK_FLAGGED_CLUSTER_LINK',
        severity: potentialMuleChain || networkPoints >= 13 ? 'critical' : 'warning',
        engineSource: 'network',
        points: networkPoints,
        titleEn: potentialMuleChain
          ? 'Account linked to potential mule relay chain'
          : 'Connected to flagged accounts in fraud network',
        titleTa: 'மோசடிப் பணப் பரிமாற்ற வலையமைப்புடன் தொடர்பு கண்டறியப்பட்டது',
        detailEn: `Graph analysis found ${connectedFlagged.length} connected flagged account(s) within ${shortestFlaggedHops ?? 1} hop(s)${effectiveCluster ? ` (${effectiveCluster})` : ''}.`,
        detailTa: `வரைபட பகுப்பாய்வில் ${connectedFlagged.length} சந்தேகக் கணக்குகளுடன் தொடர்பு இருப்பது கண்டறியப்பட்டது.`,
      });
    }

    // Collect local subgraph for display
    const subNodeIds = new Set<string>([target, ...visited.keys()]);
    if (params.senderAccountRef) subNodeIds.add(params.senderAccountRef.toLowerCase());
    const subNodes = nodes.filter((n) => subNodeIds.has(n.id.toLowerCase()));
    if (!nodeById.has(target)) {
      subNodes.push({
        id: target,
        label: target.split('@')[0],
        type: 'beneficiary',
        riskTier: networkPoints >= 13 ? 'HIGH' : 'LOW',
        riskScore: networkPoints,
        flagged: false,
      });
    }
    const subEdges = edges.filter(
      (e) =>
        subNodeIds.has(e.from.toLowerCase()) && subNodeIds.has(e.to.toLowerCase())
    );

    return {
      networkPoints: Math.min(15, networkPoints),
      summary: {
        connectedFlaggedCount: connectedFlagged.length,
        shortestFlaggedHops,
        potentialMuleChain,
        clusterId: effectiveCluster,
        connectedAccounts: connectedFlagged.map((c) => c.id),
        nodes: subNodes,
        edges: subEdges,
      },
      reasons,
    };
  }
}
