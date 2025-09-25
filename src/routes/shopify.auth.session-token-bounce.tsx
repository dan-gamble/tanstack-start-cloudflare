import { createFileRoute, redirect } from "@tanstack/react-router";
import { addShopifyHeaders } from "~/integrations/shopify/auth/utils/headers.ts";
import { sanitizeShop } from "~/integrations/shopify/auth/utils/shop.ts";
import { shopifyConfig } from "~/integrations/shopify/config.tsx";
import { APP_BRIDGE_UI_COMPONENTS_URL, APP_BRIDGE_URL } from "~/integrations/shopify/constants.tsx";

export const Route = createFileRoute('/shopify/auth/session-token-bounce')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const shop = sanitizeShop(url.searchParams.get("shop")!);
        if (!shop) {
          console.log(`Unable to find shop so redirecting to login`);

          return redirect({
            href: "/shopify/auth/login"
          });
        }

        const headers = new Headers({
          "content-type": "text/html;charset=utf-8",
        });

        addShopifyHeaders(request, headers);

        return new Response(
          /* html */ `<head>
          <meta name="shopify-api-key" content="${shopifyConfig.apiKey}" />
    
          <script src="${APP_BRIDGE_URL}"></script>
          <script src="${APP_BRIDGE_UI_COMPONENTS_URL}"></script>
        </head>`,
          { headers },
        );
      }
    }
  }
})
