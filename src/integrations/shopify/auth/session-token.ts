import { redirect } from "@tanstack/react-router";
import { type JWTPayload, jwtVerify } from "jose";
import { ensureCORSHeaders, redirectToBouncePage } from "~/integrations/shopify/auth/utils/response";
import { getShopFromRequest } from "~/integrations/shopify/auth/utils/shop";
import { getOfflineId } from "~/integrations/shopify/session-utils";
import { shopifyConfig } from "~/integrations/shopify/config";
import { ShopifyException } from "../error";

export async function getSessionTokenContext (request: Request) {
  const headerSessionToken = getSessionTokenHeader(request);
  const searchParamsSessionToken = getSessionTokenFromUrlParam(request);
  const sessionToken = headerSessionToken || searchParamsSessionToken;

  console.debug("Attempting to authenticate session token", {
    shop: getShopFromRequest(request),
    sessionToken: JSON.stringify({ header: headerSessionToken, search: searchParamsSessionToken }),
  });

  if (!sessionToken) {
    throw new Error("Session token not found");
  }

  const payload = await validateSessionToken(request, sessionToken)
  const dest = new URL(payload.dest)
  const shop = dest.hostname

  console.debug("Session token is valid - authenticated", { shop, payload })

  const sessionId = getOfflineId(shop)

  return {
    shop,
    payload,
    sessionId,
    sessionToken,
  }
}

const SESSION_TOKEN_PARAM = 'id_token';

export function getSessionTokenHeader(request: Request): string | undefined {
  return request.headers.get('authorization')?.replace('Bearer ', '');
}

export function getSessionTokenFromUrlParam(request: Request): string | null {
  const url = new URL(request.url);

  return url.searchParams.get(SESSION_TOKEN_PARAM);
}

export async function ensureSessionTokenSearchParamIfRequired (
  request: Request,
) {
  const url = new URL(request.url);

  const shop = url.searchParams.get("shop")!;
  const searchParamSessionToken = url.searchParams.get(SESSION_TOKEN_PARAM);
  const isEmbedded = url.searchParams.get("embedded") === "1";

  if (
    isEmbedded &&
    !searchParamSessionToken
  ) {
    console.debug(
      "Missing session token in search params, going to bounce page",
      { shop },
    );

    redirectToBouncePage(url);
  }
}

export function extractSessionToken(request: Request) {
  const url = new URL(request.url);

  console.info(`Extracting session token`);

  const headerAuthorization = request.headers
    .get("Authorization")
    ?.replace("Bearer ", "");
  if (headerAuthorization) {
    console.info(`Found session token in header`, {
      headerAuthorization,
    });

    return headerAuthorization;
  }

  const idToken = url.searchParams.get("id_token");
  if (idToken) {
    console.info(`Found session token in search params`, {
      idToken,
    });

    return idToken;
  }

  console.info("Unable to find session token");

  return "";
}

export async function validateSessionToken (
  request: Request,
  token: string,
  { retryRequest = true }: {
    checkAudience?: boolean;
    retryRequest?: boolean;
  } = {},
) {
  const shop = getShopFromRequest(request);

  console.debug("Validation session token", { shop });

  try {
    return await decodeSessionToken(request, token);
  } catch (e: any) {
    console.debug(`Failed to validate session token: ${e.message}`, {
      shop,
    });

    throw respondToInvalidSessionToken({
      request,
      retryRequest,
    })
  }
}

function respondToInvalidSessionToken ({
  request,
  retryRequest,
}: {
  request: Request;
  retryRequest?: boolean;
}) {
  const isDocumentRequest = !request.headers.get("authorization")
  if (!isDocumentRequest) {
    throw redirect({
      href: `/shopify/auth/session-token-bounce?${new URL(request.url).searchParams.toString()}`
    });
  }

  throw new Response(undefined, {
    status: 401,
    statusText: "Unauthorized",
    headers: retryRequest ? { "X-Shopify-Retry-Invalid-Session-Request": "1" } : {},
  });
}

interface ShopifyJWTPayload extends Required<JWTPayload> {
  dest: string;
}

export async function decodeSessionToken(request: Request, token: string) {
  const url = new URL(request.url);

  try {
    const { payload } = await jwtVerify<ShopifyJWTPayload>(
      token,
      generateHmacKey(),
      {
        algorithms: ["HS256"],
        clockTolerance: 10,
      },
    );

    if (payload.aud !== shopifyConfig.apiKey) {
      throw new ShopifyException("Session token had invalid API key", {
        status: 401,
        type: "JWT",
      });
    }

    return payload;
  } catch (error) {
    console.error("decodeSessionToken", {
      error,
      headers: Object.fromEntries(request.headers),
      url,
    });

    throw generateDecodeSessionTokenErrorResponse(request);
  }

  function generateHmacKey() {
    const apiKey = shopifyConfig.apiSecretKey;
    const hmacKey = new Uint8Array(apiKey.length);

    for (let i = 0; i < apiKey.length; i++) {
      hmacKey[i] = apiKey.charCodeAt(i);
    }

    return hmacKey;
  }
}

function generateDecodeSessionTokenErrorResponse(request: Request) {
  const url = new URL(request.url);

  const isDocumentRequest = !request.headers.has("Authorization");
  if (isDocumentRequest) {
    // Remove `id_token` from the query string to prevent an invalid session token sent to the redirect path.
    url.searchParams.delete("id_token");

    // Using shopify-reload path to redirect the bounce automatically.
    url.searchParams.append(
      "shopify-reload",
      `${shopifyConfig.appUrl}${url.pathname}?${url.searchParams.toString()}`,
    );
    throw redirect({
      href: `/shopify/auth/session-token-bounce?${url.searchParams.toString()}`
    });
  }

  const response = new Response(undefined, {
    headers: new Headers({
      "X-Shopify-Retry-Invalid-Session-Request": "1",
    }),
    status: 401,
    statusText: "Unauthorized",
  });

  ensureCORSHeaders(request, response);

  return response;
}
