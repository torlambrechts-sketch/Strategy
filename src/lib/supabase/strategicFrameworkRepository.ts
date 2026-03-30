import { supabase } from "./config";
import type { StrategicTierId, StrategicTierRecord, TierTraceRecord } from "@/types/strategy";

type StrategicTierRow = {
  id: string;
  organization_id: string;
  tier_id: StrategicTierId;
  title: string;
  description: string | null;
  parent_id: string | null;
  owner_user_id: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

type CreateTierInput = {
  organizationId: string;
  tierId: StrategicTierId;
  title: string;
  description?: string;
  parentId?: string | null;
  ownerUserId?: string | null;
  sortOrder?: number;
};

type UpdateTierInput = {
  id: string;
  title?: string;
  description?: string | null;
  parentId?: string | null;
  ownerUserId?: string | null;
  sortOrder?: number;
};

function mapTier(row: StrategicTierRow): StrategicTierRecord {
  return {
    id: row.id,
    organizationId: row.organization_id,
    tierId: row.tier_id,
    title: row.title,
    description: row.description,
    parentId: row.parent_id,
    ownerUserId: row.owner_user_id,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function listStrategicTiers(
  organizationId: string,
  tierId?: StrategicTierId,
): Promise<StrategicTierRecord[]> {
  if (!supabase) {
    return [];
  }

  let query = supabase
    .from("strategic_tier_items")
    .select(
      "id, organization_id, tier_id, title, description, parent_id, owner_user_id, sort_order, created_at, updated_at",
    )
    .eq("organization_id", organizationId)
    .order("sort_order", { ascending: true });

  if (tierId) {
    query = query.eq("tier_id", tierId);
  }

  const { data, error } = await query;
  if (error || !data) {
    return [];
  }

  return (data as StrategicTierRow[]).map(mapTier);
}

export async function createStrategicTier(input: CreateTierInput): Promise<StrategicTierRecord | null> {
  if (!supabase) {
    return null;
  }

  const payload = {
    organization_id: input.organizationId,
    tier_id: input.tierId,
    title: input.title,
    description: input.description ?? null,
    parent_id: input.parentId ?? null,
    owner_user_id: input.ownerUserId ?? null,
    sort_order: input.sortOrder ?? 0,
  };

  const { data, error } = await supabase
    .from("strategic_tier_items")
    .insert(payload)
    .select(
      "id, organization_id, tier_id, title, description, parent_id, owner_user_id, sort_order, created_at, updated_at",
    )
    .single();

  if (error || !data) {
    return null;
  }

  return mapTier(data as StrategicTierRow);
}

export async function updateStrategicTier(input: UpdateTierInput): Promise<StrategicTierRecord | null> {
  if (!supabase) {
    return null;
  }

  const patch: Record<string, string | number | null | undefined> = {};
  if (input.title !== undefined) {
    patch.title = input.title;
  }
  if (input.description !== undefined) {
    patch.description = input.description;
  }
  if (input.parentId !== undefined) {
    patch.parent_id = input.parentId;
  }
  if (input.ownerUserId !== undefined) {
    patch.owner_user_id = input.ownerUserId;
  }
  if (input.sortOrder !== undefined) {
    patch.sort_order = input.sortOrder;
  }

  const { data, error } = await supabase
    .from("strategic_tier_items")
    .update(patch)
    .eq("id", input.id)
    .select(
      "id, organization_id, tier_id, title, description, parent_id, owner_user_id, sort_order, created_at, updated_at",
    )
    .single();

  if (error || !data) {
    return null;
  }

  return mapTier(data as StrategicTierRow);
}

export async function deleteStrategicTier(id: string): Promise<boolean> {
  if (!supabase) {
    return false;
  }

  const { error } = await supabase.from("strategic_tier_items").delete().eq("id", id);
  return !error;
}

export async function getTier5Traceability(organizationId: string): Promise<TierTraceRecord[]> {
  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from("v_tier5_traceability")
    .select("*")
    .eq("organization_id", organizationId)
    .order("tier5_title", { ascending: true });

  if (error || !data) {
    return [];
  }

  type TierTraceRow = {
    tier5_id: string;
    tier5_title: string;
    tier4_id: string | null;
    tier4_title: string | null;
    tier3_id: string | null;
    tier3_title: string | null;
    tier2_id: string | null;
    tier2_title: string | null;
    tier1_id: string | null;
    tier1_title: string | null;
  };

  return (data as TierTraceRow[]).map((row) => ({
    tier5Id: row.tier5_id,
    tier5Title: row.tier5_title,
    tier4Id: row.tier4_id,
    tier4Title: row.tier4_title,
    tier3Id: row.tier3_id,
    tier3Title: row.tier3_title,
    tier2Id: row.tier2_id,
    tier2Title: row.tier2_title,
    tier1Id: row.tier1_id,
    tier1Title: row.tier1_title,
  }));
}
