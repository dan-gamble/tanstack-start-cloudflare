import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { env } from "cloudflare:workers";
import { useEffect } from "react";
import { APP_BRIDGE_UI_COMPONENTS_URL, APP_BRIDGE_URL } from "~/integrations/shopify/constants.tsx";
import { handleShopifyAuth } from "../integrations/shopify/auth/functions";

const getShopifyApiKey = createServerFn({ method: "GET" }).handler(async () => {
  return env.SHOPIFY_API_KEY;
});

export const Route = createFileRoute("/app")({
  head: async () => ({
    meta: [
      {
        name: 'shopify-debug',
        content: 'web-vitals',
      },
      {
        name: 'shopify-api-key',
        content: await getShopifyApiKey(),
      },
    ]
  }),
  component: App,
  beforeLoad: async () => await handleShopifyAuth(),
  loader: async () => ({
    shopifyApiKey: await getShopifyApiKey(),
  }),
});

function App() {
  const { shopifyApiKey } = Route.useLoaderData();

  return (
    <>
      <AppBridge apiKey={shopifyApiKey} />
      <script src={APP_BRIDGE_UI_COMPONENTS_URL} />

      <Outlet />
    </>
  );
}

function AppBridge({ apiKey }: { apiKey: string }) {
  const navigate = useNavigate();

  useEffect(() => {
    const handleNavigate = (event: Event) => {
      const href = (event.target as HTMLElement)?.getAttribute("href");

      if (href) {
        navigate({
          to: href,
        });
      }
    };

    document.addEventListener("shopify:navigate", handleNavigate);

    return () => {
      document.removeEventListener("shopify:navigate", handleNavigate);
    };
  }, [navigate]);

  return (
    <script
      src={APP_BRIDGE_URL}
      data-api-key={apiKey}
    />
  );
}
