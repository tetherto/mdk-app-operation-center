import { cleanup } from "@testing-library/react";
import { afterEach, beforeAll } from "vitest";

// What the devkit reaches for that jsdom lacks: Radix Select uses pointer
// capture and scrolling, the charts use matchMedia and ResizeObserver.
const noop = () => undefined;

class StubResizeObserver {
  observe = noop;
  unobserve = noop;
  disconnect = noop;
}

beforeAll(() => {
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
});

afterEach(cleanup);
