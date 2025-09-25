import { createSession } from "~/integrations/shopify/sessions.ts";
import { shopifyConfig } from "../config";
import { ShopifyException } from "../error";
import { decodeSessionToken, extractSessionToken } from "./session-token";
import { sanitizeShop } from "./utils/shop";

export interface AccessTokenResponse {
  access_token: string;
  scope: string;
}

export interface OnlineAccessInfo {
  expires_in: number;
  associated_user_scope: string;
  associated_user: OnlineAccessUser;
}

export interface OfflineAccessInfo {
  expires_in?: number;
}

export interface OnlineAccessUser {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  email_verified: boolean;
  account_owner: boolean;
  locale: string;
  collaborator: boolean;
}

export interface OnlineAccessResponse
  extends AccessTokenResponse,
    OnlineAccessInfo {}

export interface OfflineAccessResponse
  extends AccessTokenResponse,
    OfflineAccessInfo {}

export enum RequestedTokenType {
  OnlineAccessToken = 'urn:shopify:params:oauth:token-type:online-access-token',
  OfflineAccessToken = 'urn:shopify:params:oauth:token-type:offline-access-token',
}

const TokenExchangeGrantType =
  'urn:ietf:params:oauth:grant-type:token-exchange';
const IdTokenType = 'urn:ietf:params:oauth:token-type:id_token';

export async function tokenExchange(request: Request, requestedTokenType: RequestedTokenType = RequestedTokenType.OfflineAccessToken) {
  const encodedSessionToken = extractSessionToken(request);

  console.debug("Encoded session token", {
    encodedSessionToken,
  });

  if (encodedSessionToken === "") {
    throw new ShopifyException("Unable to find session token", {
      type: "SESSION",
      status: 403,
    })
  }

  const decodedSessionToken = await decodeSessionToken(
    request,
    encodedSessionToken,
  );

  console.debug("Decoded session token", {
    decodedSessionToken,
  });

  const shopDomain = sanitizeShop(new URL(decodedSessionToken.dest).hostname);
  if (!shopDomain) {
    throw new ShopifyException("Received invalid shop argument", {
      status: 400,
      type: "SHOP",
    });
  }

  const body = {
    client_id: shopifyConfig.apiKey,
    client_secret: shopifyConfig.apiSecretKey,
    grant_type: TokenExchangeGrantType,
    subject_token: encodedSessionToken,
    subject_token_type: IdTokenType,
    requested_token_type: requestedTokenType,
  } as const;

  console.debug(`Trying to obtain access token`, {
    body,
  });

  const response = await fetch(
    `https://${shopDomain}/admin/oauth/access_token`,
    {
      method: "POST",
      body: JSON.stringify(body),
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    },
  );

  if (!response.ok) {
    throwFailedAccessTokenResponse(await response.json(), false, response);
  }

  const accessTokenResponse = await response.json<AccessTokenResponse>();

  console.debug(`Access token response`, {
    accessTokenResponse,
  });

  return {
    session: createSession({
      accessTokenResponse,
      shop: shopDomain,
      state: "",
    }),
  };
}

function throwFailedAccessTokenResponse(
  body: any,
  atMaxRetries: boolean,
  response?: Response,
): never {
  if (typeof response === "undefined") {
    const message = body?.errors?.message ?? "";

    throw new ShopifyException(
      `Http request error, no response available: ${message}`,
      {
        status: 401,
        type: "ACCESS_TOKEN_RESPONSE_FAILED",
      },
    );
  }

  if (response.status === 200 && body.errors.graphQLErrors) {
    throw new ShopifyException(
      body.errors.graphQLErrors?.[0].message ?? "GraphQL operation failed",
      {
        status: 400,
        type: "GRAPHQL",
      },
    );
  }

  const errorMessages: string[] = [];
  if (body.errors) {
    errorMessages.push(JSON.stringify(body.errors, null, 2));
  }
  const xRequestId = response.headers.get("x-request-id");
  if (xRequestId) {
    errorMessages.push(
      `If you report this error, please include this id: ${xRequestId}`,
    );
  }

  const errorMessage = errorMessages.length
    ? `:\n${errorMessages.join("\n")}`
    : "";

  if (response.status === 429) {
    throw new ShopifyException(
      `Shopify is throttling requests ${errorMessage}`,
      {
        status: response.status,
        type: "THROTTLING",
        // retryAfter: response.headers.has("Retry-After") ? parseFloat(response.headers.get("Retry-After")) : undefined,
      },
    );
  } else if (response.status >= 500) {
    throw new ShopifyException(`Shopify internal error${errorMessage}`, {
      status: response.status,
      type: "SERVER",
    });
  } else {
    throw new ShopifyException(
      `Received an error response (${response.status} ${response.statusText}) from Shopify${errorMessage}`,
      {
        status: response.status,
        type: "RESPONSE",
      },
    );
  }
}
