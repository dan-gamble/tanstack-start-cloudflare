import { createRouter } from "@tanstack/react-router";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";
import * as React from "react";
import * as TanstackQuery from "./integrations/tanstack-query/root-provider";

import { routeTree } from "./routeTree.gen";

export function getRouter() {
  const reactQueryContext = TanstackQuery.getContext();

  const router = createRouter({
    routeTree,
    context: { ...reactQueryContext },
    scrollRestoration: true,
    defaultPreload: "intent",
    Wrap: (props: { children: React.ReactNode }) => {
      return (
        <TanstackQuery.Provider {...reactQueryContext}>
          {props.children}
        </TanstackQuery.Provider>
      );
    },
  });

  setupRouterSsrQueryIntegration({
    router,
    queryClient: reactQueryContext.queryClient,
  });

  return router;
}
