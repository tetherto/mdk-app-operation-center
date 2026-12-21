// @vitest-environment jsdom
import { authStore, MdkFetchError } from "@tetherto/mdk-ui-foundation";
import { afterEach, describe, expect, it, vi } from "vitest";

import { recordDownloads } from "../test-utils/downloads";
import { downloadFile, fileNameFrom } from "./download";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("fileNameFrom", () => {
  it("prefers the RFC 5987 name, then the plain one", () => {
    expect(fileNameFrom(`attachment; filename="a.txt"; filename*=UTF-8''b%20c.txt`)).toBe(
      "b c.txt",
    );
    expect(fileNameFrom('attachment; filename="a.txt"')).toBe("a.txt");
    expect(fileNameFrom("attachment; filename=plain.tgz")).toBe("plain.tgz");
  });

  it("falls back to the plain name for a malformed encoding", () => {
    expect(fileNameFrom(`attachment; filename="ok.txt"; filename*=UTF-8''%E0%A4%A`)).toBe("ok.txt");
  });

  it("is undefined without a header or a name", () => {
    expect(fileNameFrom(null)).toBeUndefined();
    expect(fileNameFrom("attachment")).toBeUndefined();
  });
});

describe("downloadFile", () => {
  it("fetches the bytes with the bearer token and saves them under the route's name", async () => {
    vi.useFakeTimers();
    const saved = recordDownloads();
    const revoke = vi.spyOn(URL, "revokeObjectURL");
    vi.spyOn(authStore, "getState").mockReturnValue({ ...authStore.getState(), token: "t0ken" });
    const fetch = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(
      async () =>
        new Response(new Uint8Array([1, 2, 3]), {
          headers: { "content-disposition": 'attachment; filename="m-logs.tgz"' },
        }),
    );
    vi.stubGlobal("fetch", fetch);

    await downloadFile("/apps/test/api/miners/m/logs", "fallback.tgz");
    vi.runAllTimers();
    vi.useRealTimers();

    const headers = new Headers(fetch.mock.calls[0]?.[1]?.headers);
    expect(headers.get("Authorization")).toBe("Bearer t0ken");
    expect(saved.map((file) => file.name)).toEqual(["m-logs.tgz"]);
    expect(new Uint8Array(await (saved[0]?.blob.arrayBuffer() ?? new ArrayBuffer(0)))).toEqual(
      new Uint8Array([1, 2, 3]),
    );
    expect(revoke).toHaveBeenCalledOnce();
  });

  it("uses the fallback name and sends no token when signed out", async () => {
    const saved = recordDownloads();
    vi.spyOn(authStore, "getState").mockReturnValue({ ...authStore.getState(), token: null });
    const fetch = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(
      async () => new Response("x"),
    );
    vi.stubGlobal("fetch", fetch);

    await downloadFile("/x", "fallback.tgz");

    expect(new Headers(fetch.mock.calls[0]?.[1]?.headers).has("Authorization")).toBe(false);
    expect(saved.map((file) => file.name)).toEqual(["fallback.tgz"]);
  });

  it("throws the status of a failed response", async () => {
    recordDownloads();
    vi.stubGlobal("fetch", async () => new Response("", { status: 404, statusText: "Not Found" }));

    const failure = downloadFile("/x", "f");

    await expect(failure).rejects.toBeInstanceOf(MdkFetchError);
    await expect(failure).rejects.toMatchObject({ status: 404 });
  });
});
