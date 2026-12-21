import { QueryClient } from "@tanstack/react-query";
import { MdkAppProvider, MdkProvider } from "@tetherto/mdk-react-adapter";
import { noAuth } from "@tetherto/mdk-ui-foundation";
import { render, renderHook } from "@testing-library/react";
import type { ReactElement, ReactNode } from "react";
import { MemoryRouter, Route, Routes } from "react-router";
import { afterEach, vi } from "vitest";

import { createFakeGateway, type FakeGateway, TEST_API_BASE } from "./fake-gateway";

export type AppRenderOptions = {
  gateway?: FakeGateway;
  /** The URL the router starts at. */
  initialPath?: string;
  /** The route pattern the element renders under (for `useParams`). */
  routePath?: string;
  /**
   * Where the dashboard mounts the app (`/app/<name>`): `routePath` is then
   * relative to it and nested in it, as the dashboard nests an app's pages,
   * so `relative="route"` links leave the page for the app root.
   */
  mountPath?: string;
  /**
   * Rendered in the router but outside the route, so it stays mounted when
   * the page navigates away from `routePath` (e.g. a location readout).
   */
  outsideRoute?: ReactNode;
};

const TEST_APP = {
  name: "test",
  id: "io.tether.opcentrelite",
  version: "0.0.0",
  displayName: "Operation Center Lite",
  apiBase: TEST_API_BASE,
  ui: null,
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

/** The providers the dashboard wraps an app page in, over a fake Gateway. */
const setUp = (options: AppRenderOptions) => {
  const gateway = options.gateway ?? createFakeGateway();
  vi.stubGlobal("fetch", gateway.fetch);
  const queryClient = new QueryClient({
    // A hook that sets its own `retry` keeps it, without the backoff between tries.
    defaultOptions: {
      queries: { retry: false, retryDelay: 0, gcTime: Number.POSITIVE_INFINITY },
    },
  });
  const routePath = options.routePath ?? "*";
  const Wrapper = ({ children }: { children: ReactNode }) => (
    <MdkProvider apiBaseUrl="" auth={noAuth()} queryClient={queryClient}>
      <MdkAppProvider app={TEST_APP}>
        <MemoryRouter initialEntries={[options.initialPath ?? "/"]}>
          <Routes>
            {options.mountPath === undefined ? (
              <Route path={routePath} element={children} />
            ) : (
              <Route path={options.mountPath}>
                <Route path={routePath} element={children} />
              </Route>
            )}
          </Routes>
          {options.outsideRoute}
        </MemoryRouter>
      </MdkAppProvider>
    </MdkProvider>
  );
  return { gateway, queryClient, Wrapper };
};

export const renderWithApp = (ui: ReactElement, options: AppRenderOptions = {}) => {
  const { gateway, queryClient, Wrapper } = setUp(options);
  return { ...render(ui, { wrapper: Wrapper }), gateway, queryClient };
};

export const renderHookWithApp = <Result,>(hook: () => Result, options: AppRenderOptions = {}) => {
  const { gateway, queryClient, Wrapper } = setUp(options);
  return { ...renderHook(hook, { wrapper: Wrapper }), gateway, queryClient };
};
