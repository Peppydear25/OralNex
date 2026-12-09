import { afterEach, beforeEach, expect, it, vi } from "vitest";
afterEach(() => vi.useRealTimers());

vi.mock("server-only", () => ({}));
vi.mock("../lib/errors/report-service-failure", () => ({ reportServiceFailure: vi.fn() }));
const { load, createClient, cached, connection } = vi.hoisted(() => ({
  load: vi.fn(),
  createClient: vi.fn(() => ({ anonymous: true })),
  cached: vi.fn((fn: (...args: unknown[]) => unknown) => fn),
  connection: vi.fn(),
}));
vi.mock("next/cache", () => ({ unstable_cache: cached }));
vi.mock("next/server", () => ({ connection }));
vi.mock("@supabase/supabase-js", () => ({ createClient }));
vi.mock("../lib/supabase/config", () => ({
  isSupabaseConfigured: () => true,
  getSupabaseConfig: () => ({
    url: "https://example.supabase.co",
    publishableKey: "public-test-key",
  }),
}));
vi.mock("../app/data/supabase-catalog", () => ({ loadSupabaseCatalog: load }));
import { getPublicCatalog } from "../app/data/server-catalog";

beforeEach(() => {
  load.mockReset();
  createClient.mockClear();
});

it("caches only anonymous catalog reads with short revalidation", async () => {
  load.mockResolvedValue({ catalog: { products: [], collections: [] }, error: null });
  expect(await getPublicCatalog()).toMatchObject({ products: [], collections: [] });
  expect(cached).toHaveBeenCalledWith(expect.any(Function), ["public-catalog-v4"], {
    revalidate: 15,
  });
  expect(createClient).toHaveBeenCalledWith("https://example.supabase.co", "public-test-key", {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: { fetch: expect.any(Function) },
  });
  expect(load).toHaveBeenCalledWith({ anonymous: true });
});

it("rejects failed refreshes so Next does not cache an empty catalog", async () => {
  load.mockResolvedValue({ catalog: null, error: new Error("unavailable") });
  const cachedRead = cached.mock.calls[0][0];
  await expect(cachedRead("scope")).rejects.toThrow("The public catalog refresh failed.");
});

it("serves last-good data briefly, then fails closed during a continued outage", async () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-10-06T00:00:00Z"));
  load.mockResolvedValue({ catalog: { products: [], collections: [] }, error: null });
  const good = await getPublicCatalog();
  load.mockResolvedValue({ catalog: null, error: new Error("offline") });
  vi.setSystemTime(new Date("2026-10-06T00:01:00Z"));
  expect(await getPublicCatalog()).toEqual(good);
  vi.setSystemTime(new Date("2026-10-06T00:06:00Z"));
  expect(await getPublicCatalog()).toBeNull();
});

it("logs the failed catalog query and sanitized provider message in development", async () => {
  vi.stubEnv("NODE_ENV", "development");
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  load.mockResolvedValue({
    catalog: null,
    error: {
      code: "42703",
      message: "column products.missing does not exist at https://example.com?key=secret",
    },
    diagnostic: { table: "products", status: 400 },
  });
  try {
    await expect(cached.mock.calls[0][0]("scope")).rejects.toThrow(
      "The public catalog refresh failed.",
    );
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining("table=products status=400 code=42703"),
    );
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining("column products.missing does not exist"),
    );
    expect(warn.mock.calls[0][0]).not.toContain("secret");
  } finally {
    warn.mockRestore();
    vi.unstubAllEnvs();
  }
});

it("summarizes an upstream HTML error without dumping the page", async () => {
  vi.stubEnv("NODE_ENV", "development");
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  load.mockResolvedValue({
    catalog: null,
    error: { message: "<!DOCTYPE html><html><title>Invalid SSL certificate</title></html>" },
    diagnostic: { table: "categories", status: 526 },
  });
  try {
    await expect(cached.mock.calls[0][0]("scope")).rejects.toThrow();
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining(
        "status=526 code=unknown message=Upstream returned an HTML error page",
      ),
    );
    expect(warn.mock.calls[0][0]).not.toContain("DOCTYPE");
  } finally {
    warn.mockRestore();
    vi.unstubAllEnvs();
  }
});
