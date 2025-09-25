import { shopifyConfig } from "../../config";

export function addShopifyCorsHeaders(request: Request, responseHeaders: Headers) {
  const origin = request.headers.get("Origin");

  if (origin && origin !== shopifyConfig.appUrl) {
    if (!responseHeaders.has("Access-Control-Allow-Headers")) {
      responseHeaders.set("Access-Control-Allow-Headers", "Authorization");
    }

    if (!responseHeaders.has("Access-Control-Allow-Origin")) {
      responseHeaders.set("Access-Control-Allow-Origin", origin);
    }

    if (responseHeaders.get("Access-Control-Allow-Origin") !== "*") {
      responseHeaders.set("Vary", "Origin");
    }

    if (!responseHeaders.has("Access-Control-Expose-Headers")) {
      responseHeaders.set(
        "Access-Control-Expose-Headers",
        "X-Shopify-API-Request-Failure-Reauthorize-Url",
      );
    }
  }
}

export function throwShopifyOptionsResponse(request: Request): never {
  const response = new Response(null, {
    headers: new Headers({
      "Access-Control-Max-Age": "7200",
    }),
    status: 204,
  })

  addShopifyCorsHeaders(request, response.headers);

  throw response
}
