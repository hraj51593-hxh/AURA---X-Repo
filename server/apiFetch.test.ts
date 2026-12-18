import { describe, expect, it, vi } from "vitest";
import { createApiFetch } from "../client/src/lib/apiFetch";

describe("createApiFetch", () => {
  it("preserves JSON API responses and includes session credentials", async () => {
    const fetcher = vi.fn<typeof fetch>(
      async () =>
        new Response('{"ok":true}', {
          status: 200,
          headers: { "content-type": "application/json; charset=utf-8" },
        })
    );
    const apiFetch = createApiFetch(fetcher);

    const response = await apiFetch("/api/trpc/test.query", { method: "GET" });

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(fetcher).toHaveBeenCalledWith("/api/trpc/test.query", {
      method: "GET",
      credentials: "include",
    });
  });

  it("reports an HTML fallback as an actionable API transport error", async () => {
    const fetcher = vi.fn<typeof fetch>(
      async () =>
        new Response("<!doctype html><html><body>Not Found</body></html>", {
          status: 200,
          headers: { "content-type": "text/html; charset=utf-8" },
        })
    );
    const apiFetch = createApiFetch(fetcher);

    await expect(
      apiFetch("/api/trpc/auth.login", { method: "POST" })
    ).rejects.toThrow(
      /AURA-X API returned an HTML page \(HTTP 200\).*\/api\/trpc\/auth\.login.*Check whether the action completed before trying again/
    );
  });
});
