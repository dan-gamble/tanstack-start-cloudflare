import { sanitizeShop } from "~/integrations/shopify/auth/utils/shop.ts";
import { APP_BRIDGE_UI_COMPONENTS_URL, APP_BRIDGE_URL } from "~/integrations/shopify/constants.tsx";

export function addShopifyHeaders(request: Request, responseHeaders: Headers) {
  const url = new URL(request.url);
  const shop = sanitizeShop(url.searchParams.get("shop")!);

  if (shop && !url.pathname.startsWith("/apps")) {
    responseHeaders.set(
      "Link",
      `<${APP_BRIDGE_URL}>; rel="preload"; as="script";`,
    );

    responseHeaders.set(
      "Link",
      `<${APP_BRIDGE_UI_COMPONENTS_URL}>; rel="preload"; as="script";`,
    );

    responseHeaders.set(
      "Content-Security-Policy",
      `frame-ancestors https://${shop} https://admin.shopify.com https://*.spin.dev https://admin.myshopify.io https://admin.shop.dev;`,
    );
  }
}
