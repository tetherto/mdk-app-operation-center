import { vi } from "vitest";

export type SavedFile = { name: string; blob: Blob };

/**
 * Records the files the page saves through a link click, instead of jsdom
 * trying to navigate: object URLs are stubbed, and each `<a download>` click
 * pushes its name and blob. Restored by `vi.restoreAllMocks()`.
 */
export const recordDownloads = (): SavedFile[] => {
  const saved: SavedFile[] = [];
  const blobs = new Map<string, Blob>();
  let next = 0;
  vi.spyOn(URL, "createObjectURL").mockImplementation((blob) => {
    const url = `blob:test/${next++}`;
    if (blob instanceof Blob) blobs.set(url, blob);
    return url;
  });
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => undefined);
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (
    this: HTMLAnchorElement,
  ) {
    const blob = blobs.get(this.href);
    if (blob !== undefined) saved.push({ name: this.download, blob });
  });
  return saved;
};
