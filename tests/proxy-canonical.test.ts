import { afterEach, expect, it, vi } from "vitest";
import { NextRequest, NextResponse } from "next/server";
import { proxy } from "../proxy";

vi.mock("../lib/supabase/proxy", () => ({
  updateSupabaseSession: async () => NextResponse.next(),
}));

afterEach(() => vi.unstubAllEnvs());

it("permanently redirects the alternate OralNex host to the configured canonical host", async () => {
  vi.stubEnv("SITE_URL", "https://oralnex.com");
  const response = await proxy(
    new NextRequest("http://www.oralnex.com:3100/shop/gloves?sort=price"),
  );

  expect(response.status).toBe(308);
  expect(response.headers.get("location")).toBe("https://oralnex.com/shop/gloves?sort=price");
});

it("permanently redirects legacy category queries to category pages", async () => {
  vi.stubEnv("SITE_URL", "https://oralnex.com");
  const response = await proxy(new NextRequest("https://www.oralnex.com/shop?category=gloves"));

  expect(response.status).toBe(308);
  expect(response.headers.get("location")).toBe("https://oralnex.com/shop/gloves");
});

it("does not redirect unrelated hosts to OralNex", async () => {
  vi.stubEnv("SITE_URL", "https://oralnex.com");
  const response = await proxy(new NextRequest("https://preview.example/shop/gloves"));

  expect(response.status).toBe(200);
  expect(response.headers.get("location")).toBeNull();
});
