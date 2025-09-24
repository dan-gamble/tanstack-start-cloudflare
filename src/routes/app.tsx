import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { env } from "cloudflare:workers";
import { useEffect } from "react";

const getShopifyApiKey = createServerFn({ method: "GET" }).handler(async () => {
  return env.SHOPIFY_API_KEY;
});

export const Route = createFileRoute("/app")({
  component: App,
  loader: async () => ({
    shopifyApiKey: await getShopifyApiKey(),
  }),
});

function App() {
  const { shopifyApiKey } = Route.useLoaderData();

  return (
    <>
      <AppBridge apiKey={shopifyApiKey} />
      <script src="https://cdn.shopify.com/shopifycloud/polaris.js" />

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
      src="https://cdn.shopify.com/shopifycloud/app-bridge.js"
      data-api-key={apiKey}
    />
  );
}
