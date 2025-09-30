import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { handleShopifyAuth } from "~/integrations/shopify/auth/functions";
import { APP_BRIDGE_UI_COMPONENTS_URL, APP_BRIDGE_URL } from "~/integrations/shopify/constants";
import { getShopifyApiKey, setAppInfo } from "~/integrations/shopify/functions";

 export const Route = createFileRoute("/app")({
  head: async () => (
    {
      meta: [
        {
          name: "shopify-debug",
          content: "web-vitals",
        },
      ],
    }
  ),
  component: App,
  beforeLoad: async () => await handleShopifyAuth(),
  loader: async ({ route }) => {
    console.log("/app", { route });

    await setAppInfo()

    return {
      shopifyApiKey: await getShopifyApiKey(),
    };
  },
});

function App () {
  const { shopifyApiKey } = Route.useLoaderData();

  return (
    <>
      <AppBridge apiKey={shopifyApiKey} />
      <script src={APP_BRIDGE_UI_COMPONENTS_URL} />

      <ui-nav-menu>
        <Link to="/app/dashboard" rel="home">Dashboard</Link>
        <Link to="/app/branding">Branding</Link>
        <Link to="/app/stores">Stores</Link>
      </ui-nav-menu>

      <Outlet />
    </>
  );
}

function AppBridge ({ apiKey }: { apiKey: string }) {
  const navigate = useNavigate();

  useEffect(() => {
    const handleNavigate = (event: Event) => {
      const href = (
        event.target as HTMLElement
      )?.getAttribute("href");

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
