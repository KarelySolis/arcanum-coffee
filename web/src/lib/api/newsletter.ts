import { PaginatedResponse, ApiResponse, Newsletter } from "@/types";

const BASE = `${process.env.API_URL ?? "http://localhost:8000"}/api/v1/newsletter`;

export async function getNewsletters(page = 1, page_size = 10): Promise<PaginatedResponse<Newsletter>> {
  const res = await fetch(`${BASE}/?page=${page}&page_size=${page_size}`, { cache: "no-store" });
  return res.json();
}

export async function getNewsletter(id: number): Promise<ApiResponse<Newsletter>> {
  const res = await fetch(`${BASE}/${id}`, { cache: "no-store" });
  return res.json();
}

export async function getNewslettersTotal(): Promise<number> {
  const res = await fetch(`${BASE}/?page=1&page_size=1`, { cache: "no-store" });
  const data: PaginatedResponse<Newsletter> = await res.json();
  return data.meta.total;
}

export async function createNewsletter(data: { Email: string }): Promise<ApiResponse<Newsletter>> {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteNewsletter(id: number): Promise<void> {
  await fetch(`${BASE}/${id}`, { method: "DELETE" });
}
