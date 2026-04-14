import { createServerFn } from "@tanstack/react-start";

export const proxySearchDrugs = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => {
    const data = input as { query: string };
    if (!data.query || typeof data.query !== "string") throw new Error("query required");
    return data;
  })
  .handler(async ({ data }: { data: { query: string } }) => {
    const url = `http://moelshafey.top/API/MD/search.php?name=${encodeURIComponent(data.query)}`;
    const res = await fetch(url);
    const json = await res.json();

    if (Array.isArray(json)) return json;
    if (json?.products) return json.products;
    if (json?.data) return json.data;
    return [];
  });

export const proxyGetDrugInfo = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => {
    const data = input as { id: string };
    if (!data.id || typeof data.id !== "string") throw new Error("id required");
    return data;
  })
  .handler(async ({ data }: { data: { id: string } }) => {
    const url = `http://moelshafey.top/API/MD/info.php?id=${encodeURIComponent(data.id)}`;
    const res = await fetch(url);
    const json = await res.json();
    if (json && !json.error) {
      return String(json.msg || "");
    }
    return "";
  });
