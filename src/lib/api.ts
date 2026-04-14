const BASE_URL = "https://moelshafey.top/API/MD";

export interface Drug {
  id: string;
  name: string;
  price: string;
  image: string;
  info?: string;
}

export async function searchDrugs(query: string): Promise<Drug[]> {
  try {
    const res = await fetch(`${BASE_URL}/search.php?name=${encodeURIComponent(query)}`);
    const data = await res.json();

    if (Array.isArray(data)) {
      return data.map(normalizeDrug);
    } else if (data?.products) {
      return data.products.map(normalizeDrug);
    } else if (data?.data) {
      return data.data.map(normalizeDrug);
    }
    return [];
  } catch {
    return [];
  }
}

export async function getDrugInfo(id: string): Promise<string> {
  try {
    const res = await fetch(`${BASE_URL}/info.php?id=${encodeURIComponent(id)}`);
    const data = await res.json();
    if (data && !data.error) {
      return String(data.msg || "");
    }
    return "";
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
