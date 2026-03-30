import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "./config";
import type {
  ChecklistState,
  DiagramEdge,
  DiagramNode,
  SidebarItem,
  SidebarSection,
  TierDefinition,
  TierMapping,
} from "@/types/strategy";

type FirebaseChecklistDoc = {
  id: string;
  title: string;
  status: ChecklistState;
  description?: string;
};

export async function fetchSidebarSections(): Promise<SidebarSection[]> {
  if (!db) {
    return [];
  }

  const snapshot = await getDocs(query(collection(db, "ui_sidebar"), orderBy("sortOrder", "asc")));
  return snapshot.docs.map((doc) => {
    const data = doc.data() as { title?: string; items?: SidebarItem[] };
    return {
      id: doc.id,
      title: data.title,
      items: data.items ?? [],
    };
  });
}

export async function fetchSetupChecklist(): Promise<FirebaseChecklistDoc[]> {
  if (!db) {
    return [];
  }

  const snapshot = await getDocs(query(collection(db, "strategy_setup_steps"), orderBy("sortOrder", "asc")));
  return snapshot.docs.map((doc) => {
    const data = doc.data() as FirebaseChecklistDoc;
    return {
      id: doc.id,
      title: data.title,
      status: data.status,
      description: data.description,
    };
  });
}

export async function fetchTierDefinitions(): Promise<TierDefinition[]> {
  if (!db) {
    return [];
  }

  const snapshot = await getDocs(query(collection(db, "strategy_tiers"), orderBy("order", "asc")));
  return snapshot.docs.map((doc) => {
    const data = doc.data() as TierDefinition;
    return {
      id: data.id,
      label: data.label,
      title: data.title,
      description: data.description,
    };
  });
}

export async function fetchTierMappings(): Promise<TierMapping[]> {
  if (!db) {
    return [];
  }

  const snapshot = await getDocs(query(collection(db, "tier_mappings"), orderBy("sortOrder", "asc")));
  return snapshot.docs.map((doc) => {
    const data = doc.data() as TierMapping;
    return {
      id: doc.id,
      tierId: data.tierId,
      nodeId: data.nodeId,
      nodeLabel: data.nodeLabel,
      rollsUpTo: data.rollsUpTo,
    };
  });
}

export async function fetchDiagram(): Promise<{ nodes: DiagramNode[]; edges: DiagramEdge[] }> {
  if (!db) {
    return { nodes: [], edges: [] };
  }

  const [nodesSnapshot, edgesSnapshot] = await Promise.all([
    getDocs(query(collection(db, "strategy_diagram_nodes"), orderBy("sortOrder", "asc"))),
    getDocs(query(collection(db, "strategy_diagram_edges"), orderBy("sortOrder", "asc"))),
  ]);

  const nodes = nodesSnapshot.docs.map((doc) => {
    const data = doc.data() as DiagramNode;
    return {
      id: data.id,
      label: data.label,
      lane: data.lane,
      active: data.active,
    };
  });

  const edges = edgesSnapshot.docs.map((doc) => {
    const data = doc.data() as DiagramEdge;
    return {
      from: data.from,
      to: data.to,
      state: data.state,
    };
  });

  return { nodes, edges };
}
