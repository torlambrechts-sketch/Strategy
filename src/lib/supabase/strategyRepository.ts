import { supabase } from "./config";
import type {
  ChecklistState,
  DiagramEdge,
  DiagramNode,
  SidebarItem,
  SidebarSection,
  TierDefinition,
  TierMapping,
} from "@/types/strategy";

type ChecklistDoc = {
  id: string;
  title: string;
  status: ChecklistState;
  description?: string;
  sort_order: number;
};

type SidebarSectionRow = {
  id: string;
  title?: string | null;
  sort_order: number;
};

type SidebarItemRow = SidebarItem & {
  section_id: string;
  sort_order: number;
};

function bySortOrder<T extends { sort_order: number }>(a: T, b: T): number {
  return a.sort_order - b.sort_order;
}

export async function fetchSidebarSections(): Promise<SidebarSection[]> {
  if (!supabase) {
    return [];
  }

  const [{ data: sectionsData, error: sectionsError }, { data: itemsData, error: itemsError }] =
    await Promise.all([
      supabase.from("ui_sidebar_sections").select("*").order("sort_order", { ascending: true }),
      supabase.from("ui_sidebar_items").select("*").order("sort_order", { ascending: true }),
    ]);

  if (sectionsError || itemsError || !sectionsData || !itemsData) {
    return [];
  }

  const sections = (sectionsData as SidebarSectionRow[]).sort(bySortOrder);
  const items = (itemsData as SidebarItemRow[]).sort(bySortOrder);

  return sections.map((section) => ({
    id: section.id,
    title: section.title ?? undefined,
    items: items
      .filter((item) => item.section_id === section.id)
      .map((item) => ({
        id: item.id,
        label: item.label,
        href: item.href,
        icon: item.icon,
        active: item.active,
      })),
  }));
}

export async function fetchSetupChecklist(): Promise<ChecklistDoc[]> {
  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from("strategy_setup_steps")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data) {
    return [];
  }

  return (data as ChecklistDoc[]).sort(bySortOrder);
}

export async function fetchTierDefinitions(): Promise<TierDefinition[]> {
  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from("strategy_tiers")
    .select("id, label, title, description")
    .order("sort_order", { ascending: true });

  if (error || !data) {
    return [];
  }

  return data as TierDefinition[];
}

export async function fetchTierMappings(): Promise<TierMapping[]> {
  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from("tier_mappings")
    .select("id, tierId:tier_id, nodeId:node_id, nodeLabel:node_label, rollsUpTo:rolls_up_to")
    .order("sort_order", { ascending: true });

  if (error || !data) {
    return [];
  }

  return data as TierMapping[];
}

export async function fetchDiagram(): Promise<{ nodes: DiagramNode[]; edges: DiagramEdge[] }> {
  if (!supabase) {
    return { nodes: [], edges: [] };
  }

  const [{ data: nodesData, error: nodesError }, { data: edgesData, error: edgesError }] =
    await Promise.all([
      supabase
        .from("strategy_diagram_nodes")
        .select("id, label, lane, active")
        .order("sort_order", { ascending: true }),
      supabase
        .from("strategy_diagram_edges")
        .select("from, to, state")
        .order("sort_order", { ascending: true }),
    ]);

  if (nodesError || edgesError || !nodesData || !edgesData) {
    return { nodes: [], edges: [] };
  }

  return {
    nodes: nodesData as DiagramNode[],
    edges: edgesData as DiagramEdge[],
  };
}
