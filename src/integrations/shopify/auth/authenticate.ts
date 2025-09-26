import { db } from "~/db";
import { shops } from "~/db/schema/shops";
import { tokenExchange } from "~/integrations/shopify/auth/token-exchange";
import { ShopifyException } from "~/integrations/shopify/error";
import type { Session } from "~/integrations/shopify/session/session";
import { Sessions } from "~/integrations/shopify/session/storage";

interface SessionContext {
  shop: string;
  session?: Session | null;
  sessionToken?: string;
}

export async function authenticate (request: Request, { shop, session, sessionToken }: SessionContext): Promise<Session> {
  if (!sessionToken) {
    throw new ShopifyException("Invalid JWT Error", {
      type: "JWT",
      status: 500,
    })
  }

  if (!session || !session.isActive(undefined)) {
    console.info("No valid session found", { shop })
    console.info("Request offline access token", { shop })

    const { session: offlineSession } = await tokenExchange(request, {
      sessionToken,
      shop,
    });

    await Sessions.put(offlineSession)

    await db
      .insert(shops)
      .values({
        shopDomain: offlineSession.shop,
      })
      .onConflictDoNothing();

    console.debug("Request is valid, loaded session from session token", {
      shop: offlineSession.shop,
      isOnline: offlineSession.isOnline,
    });

    return offlineSession;
  }

  return session
}
