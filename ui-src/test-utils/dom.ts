import { cleanup } from "@testing-library/react";
import { afterEach, beforeAll } from "vitest";

// Loaded for every test file (vitest.config.ts `setupFiles`); does nothing
// outside jsdom. What the devkit reaches for that jsdom lacks: Radix Select uses pointer
// capture and scrolling, the charts use matchMedia, ResizeObserver and a 2D canvas.
const noop = () => undefined;

/**
 * A 2D context that accepts every drawing call and measures all text as empty:
 * enough for the charts to lay out, though they draw nothing.
 */
const stubContext2d = (): object => {
  const target = {
    measureText: () => ({ width: 0, actualBoundingBoxAscent: 0, actualBoundingBoxDescent: 0 }),
  };
  return new Proxy(target, {
    get: (object, key) => (key in object ? Reflect.get(object, key) : noop),
    set: () => true,
  });
};

class StubResizeObserver {
  observe = noop;
  unobserve = noop;
  disconnect = noop;
}

const inJsdom = typeof window !== "undefined";

beforeAll(() => {
  if (!inJsdom) return;
  Element.prototype.hasPointerCapture = () => false;
  Element.prototype.releasePointerCapture = noop;
  Element.prototype.scrollIntoView = noop;
  if (typeof window.matchMedia !== "function") {
    window.matchMedia = (query: string): MediaQueryList => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: noop,
      removeListener: noop,
      addEventListener: noop,
      removeEventListener: noop,
      dispatchEvent: () => false,
    });
  }
  if (typeof globalThis.ResizeObserver !== "function") {
    globalThis.ResizeObserver = StubResizeObserver;
  }
  Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
    configurable: true,
    value: (kind: string) => (kind === "2d" ? stubContext2d() : null),
  });
});

afterEach(() => {
  if (inJsdom) cleanup();
});
