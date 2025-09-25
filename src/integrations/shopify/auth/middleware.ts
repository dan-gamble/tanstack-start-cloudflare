import { createMiddleware } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { db } from "~/db";
import { shops } from "~/db/schema/shops.ts";
import { tokenExchange } from "~/integrations/shopify/auth/token-exchange.tsx";
import { throwShopifyOptionsResponse } from "~/integrations/shopify/auth/utils/cors.tsx";
import { Sessions } from "~/integrations/shopify/sessions.ts";

export const shopifyAuthMiddleware = createMiddleware({ type: "function" })
  .server(async ({ next }) => {
    const request = getRequest();

    if (request.method === "OPTIONS") {
      throwShopifyOptionsResponse(request);
    }

    const { session: offlineSession } = await tokenExchange(request);

    await Sessions.put(offlineSession);

    // Not sure if we need online access tokens

    // console.info("Requesting online access token", { shop: offlineSession.shop });
    //
    // const { session: onlineSession } = await tokenExchange(request, RequestedTokenType.OnlineAccessToken);
    //
    // await Sessions.put(onlineSession);

    await db
      .insert(shops)
      .values({
        shopDomain: offlineSession.shop,
      })
      .onConflictDoNothing()

    console.debug("Request is valid, loaded session from session token", {
      shop: offlineSession.shop,
      isOnline: offlineSession.isOnline,
    })

    return next({
      context: {
        session: offlineSession
      }
    });
  });
