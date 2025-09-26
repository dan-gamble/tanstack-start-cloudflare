import { redirect } from "@tanstack/react-router";
import { env } from "cloudflare:workers";
import { isbot } from "isbot";
import { addShopifyHeaders } from "~/integrations/shopify/auth/utils/headers";
import { getShopFromRequest } from "~/integrations/shopify/auth/utils/shop";
import { APP_BRIDGE_URL, EXIT_IFRAME_PATH, PATCH_SESSION_TOKEN_PATH } from "~/integrations/shopify/constants";

export type RedirectTarget = "_self" | "_parent" | "_top" | "_blank";

export interface RedirectToOptions {
  url: string | URL;
  target?: RedirectTarget;
}

export function renderAppBridge (
  request: Request,
  redirectTo?: RedirectToOptions,
): never {
  let redirectToScript = "";
  if (redirectTo) {
    const destination = redirectTo.url;

    const target = redirectTo.target ?? "_top";

    redirectToScript = `<script>window.open(${JSON.stringify(
      destination.toString(),
    )}, ${JSON.stringify(target)})</script>`;
  }

  const responseHeaders = new Headers({
    "content-type": "text/html;charset=utf-8",
  });
  addShopifyHeaders(
    request,
    responseHeaders,
  );

  throw new Response(
    `
      <script data-api-key="${env.SHOPIFY_API_KEY}" src="${APP_BRIDGE_URL}"></script>
      ${redirectToScript}
    `,
    { headers: responseHeaders },
  );
}

export function ensureCORSHeaders (request: Request, response: Response) {
  const origin = request.headers.get("Origin");
  if (origin && origin !== env.SHOPIFY_APP_URL) {
    console.debug(
      "Request comes from a different origin, adding CORS headers",
    );

    const corsHeadersSet = new Set([
      "Authorization",
      "Content-Type",
    ]);

    response.headers.set("Access-Control-Allow-Origin", "*");
    response.headers.set(
      "Access-Control-Allow-Headers",
      [...corsHeadersSet].join(", "),
    );
    response.headers.set("Access-Control-Expose-Headers", "X-Shopify-API-Request-Failure-Reauthorize-Url");
  }

  return response;
}

const SHOPIFY_POS_USER_AGENT = /Shopify POS\//;
const SHOPIFY_MOBILE_USER_AGENT = /Shopify Mobile\//;

const SHOPIFY_USER_AGENTS = [SHOPIFY_POS_USER_AGENT, SHOPIFY_MOBILE_USER_AGENT];

export function respondToBotRequest (
  request: Request,
): void | never {
  const userAgent = request.headers.get("User-Agent") ?? "";

  // We call isbot below to prevent good (self-identifying) bots from triggering auth requests, but there are some
  // Shopify-specific cases we want to allow that are identified as bots by isbot.
  if (SHOPIFY_USER_AGENTS.some((agent) => agent.test(userAgent))) {
    console.debug("Request is from a Shopify agent, allow");

    return;
  }

  if (isbot(userAgent)) {
    console.debug("Request is from a bot, skipping auth");

    throw new Response(undefined, { status: 410, statusText: "Gone" });
  }
}

export function respondToOptionsRequest (
  request: Request,
) {
  if (request.method === "OPTIONS") {
    throw ensureCORSHeaders(
      request,
      new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Max-Age": "7200",
        },
      }),
    );
  }
}

export async function respondToBouncePageRequest (request: Request) {
  const url = new URL(request.url);

  if (url.pathname === PATCH_SESSION_TOKEN_PATH) {
    console.debug("Rendering bounce page", {
      shop: getShopFromRequest(request),
    });

    throw renderAppBridge(request);
  }
}

export async function respondToExitIframeRequest (request: Request) {
  const url = new URL(request.url);

  if (url.pathname === EXIT_IFRAME_PATH) {
    const destination = url.searchParams.get("exitIframe")!;

    console.debug("Rendering exit iframe page", {
      shop: getShopFromRequest(request),
      destination,
    });

    throw renderAppBridge(request, { url: destination });
  }
}

export function redirectToBouncePage (url: URL): never {
  const searchParams = url.searchParams;
  searchParams.delete("id_token");
  searchParams.set(
    "shopify-reload",
    `${env.SHOPIFY_APP_URL}${url.pathname}?${searchParams.toString()}`,
  );

  throw redirect({
    href: `${PATCH_SESSION_TOKEN_PATH}?${searchParams.toString()}`,
  });
}
