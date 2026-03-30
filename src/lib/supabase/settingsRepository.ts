import { supabase } from "./config";

export type UiSetting = {
  key: string;
  value: string;
};

type UiSettingRow = {
  key: string;
  value: string | null;
};

export async function getUiSettings(): Promise<UiSetting[]> {
  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase.from("ui_settings").select("key, value");
  if (error) {
    console.error("Failed to fetch UI settings", error);
    return [];
  }

  return (data as UiSettingRow[]).map((row) => ({
    key: row.key,
    value: row.value ?? "",
  }));
}
