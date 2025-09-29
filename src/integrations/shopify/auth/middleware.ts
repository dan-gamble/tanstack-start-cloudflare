import { createMiddleware } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { authenticate } from "~/integrations/shopify/auth/authenticate";
import {
  ensureSessionTokenSearchParamIfRequired,
  getSessionTokenContext,
  getSessionTokenHeader,
} from "~/integrations/shopify/auth/session-token";
import {
  ensureCORSHeaders,
  respondToBotRequest,
  respondToBouncePageRequest,
  respondToExitIframeRequest,
  respondToOptionsRequest,
} from "~/integrations/shopify/auth/utils/response";
import { getShopFromRequest } from "~/integrations/shopify/auth/utils/shop";
import { validateShopAndHostParams } from "~/integrations/shopify/auth/utils/validate-shop-and-host-params";
import { createShopifyClient } from "~/integrations/shopify/graphql-client";
import type { Session } from "~/integrations/shopify/session/session";
import { Sessions } from "~/integrations/shopify/session/storage";

export const shopifyAuthMiddleware = createMiddleware({ type: "function" })
  .server(async ({ filename, functionId, next }) => {
    const request = getRequest();

    try {
      respondToBotRequest(request);
      respondToOptionsRequest(request);
      await respondToBouncePageRequest(request);
      await respondToExitIframeRequest(request);

      if (!getSessionTokenHeader(request)) {
        validateShopAndHostParams(request);

        await ensureSessionTokenSearchParamIfRequired(request);
      }

      console.info("Authenticating admin request", {
        shop: getShopFromRequest(request),
      })

      const { shop, sessionId, sessionToken } = await getSessionTokenContext(request);

      console.debug("Loading session from storage", { shop, sessionId });

      const existingSession = sessionId
        ? await Sessions.get(sessionId)
        : undefined;

      const session = await authenticate(request, {
        session: existingSession,
        sessionToken,
        shop,
      })

      const context = createShopifyAuthContext(session)

      console.debug("Creating auth context", {
        context,
        filename,
        functionId,
      })

      return next({
        context,
      });
    } catch (errorOrResponse: any) {
      if (errorOrResponse instanceof Response) {
        console.debug("Authenticate returned a response", {
          shop: getShopFromRequest(request),
        });

        ensureCORSHeaders(request, errorOrResponse);
      }

      throw errorOrResponse;
    }
  });

function createShopifyAuthContext (
  session: Session,
) {
  return {
    client: createShopifyClient({
      accessToken: session.accessToken,
      shop: session.shop,
    }),
    session,
  }
}
