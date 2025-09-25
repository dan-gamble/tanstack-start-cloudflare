import { redirect } from "@tanstack/react-router";
import { type JWTPayload, jwtVerify } from "jose";
import { shopifyConfig } from "../config";
import { ShopifyException } from "../error";
import { addShopifyCorsHeaders } from "./utils/cors";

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

  addShopifyCorsHeaders(request, response.headers);

  return response;
}
