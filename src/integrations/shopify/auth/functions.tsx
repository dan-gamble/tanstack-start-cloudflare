import { createServerFn } from "@tanstack/react-start";
import { shopifyAuthMiddleware } from "~/integrations/shopify/auth/middleware.ts";

export const handleShopifyAuth = createServerFn()
  .middleware([shopifyAuthMiddleware])
  .handler(async ({ context }) => {
    return context.session;
  });
