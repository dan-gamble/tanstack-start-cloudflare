import { createServerFn } from "@tanstack/react-start";
import { shopifyAuthMiddleware } from "~/integrations/shopify/auth/middleware";

export const handleShopifyAuth = createServerFn()
  .middleware([shopifyAuthMiddleware])
  .handler(async ({ context }) => {
    return "";
  });
