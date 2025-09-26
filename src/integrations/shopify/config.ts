import { env } from "cloudflare:workers";
import { SHOPIFY_API_VERSION } from "~/integrations/shopify/constants";

export const shopifyConfig = {
  apiKey: env.SHOPIFY_API_KEY,
  apiSecretKey: env.SHOPIFY_API_SECRET,
  scopes: env.SCOPES.split(",") ?? [],
  apiVersion: SHOPIFY_API_VERSION,
  appUrl: env.SHOPIFY_APP_URL,
} as const;
