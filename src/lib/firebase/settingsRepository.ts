import { collection, getDocs } from "firebase/firestore";
import { db } from "./config";

export type UiSetting = {
  key: string;
  value: string;
};

export async function getUiSettings(): Promise<UiSetting[]> {
  if (!db) {
    return [];
  }

  const settings = await getDocs(collection(db, "uiSettings"));
  return settings.docs.map((doc) => ({
    key: doc.id,
    value: String(doc.data().value ?? ""),
  }));
}
