import { proxySearchDrugs, proxyGetDrugInfo } from "./api.functions";

export interface Drug {
  id: string;
  name: string;
  price: string;
  image: string;
  info?: string;
}

export async function searchDrugs(query: string): Promise<Drug[]> {
  try {
    const data = await proxySearchDrugs({ data: { query } });
    if (Array.isArray(data)) {
      return data.map(normalizeDrug);
    }
    return [];
  } catch {
    return [];
  }
}

export async function getDrugInfo(id: string): Promise<string> {
  try {
    const result = await proxyGetDrugInfo({ data: { id } });
    return typeof result === "string" ? result : "";
  } catch {
    return "";
  }
}

function normalizeDrug(json: Record<string, unknown>): Drug {
  return {
    id: String(json.id ?? ""),
    name: String(json.name ?? ""),
    price: String(json.price ?? "0"),
    image: String(json.image ?? ""),
    info: json.info ? String(json.info) : undefined,
  };
}
