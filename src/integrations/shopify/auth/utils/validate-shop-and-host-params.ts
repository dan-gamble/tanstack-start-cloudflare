import { redirect } from "@tanstack/react-router";
import { sanitizeHost } from "~/integrations/shopify/auth/utils/host";
import { sanitizeShop } from "~/integrations/shopify/auth/utils/shop";
import { LOGIN_PATH } from "~/integrations/shopify/constants";

export function validateShopAndHostParams (
  request: Request,
) {
  const url = new URL(request.url);
  const shop = sanitizeShop(url.searchParams.get("shop")!);
  if (!shop) {
    console.debug("Missing or invalid shop, redirecting to login path", {
      shop,
    });

    throw redirectToLoginPath(request);
  }

  const host = sanitizeHost(url.searchParams.get("host")!);

  if (!host) {
    console.debug("Invalid host, redirecting to login path", {
      shop,
      host: url.searchParams.get("host"),
    });

    throw redirectToLoginPath(request);
  }
}

function redirectToLoginPath (request: Request): never {
  const { pathname } = new URL(request.url);
  if (pathname === LOGIN_PATH) {
    const message =
      `Detected call to shopify.authenticate.admin() from configured login path ` +
      `('${LOGIN_PATH}'), please make sure to call shopify.login() from that route instead.`;

    console.debug(message);
    throw new Response(message, { status: 500 });
  }

  throw redirect({
    href: LOGIN_PATH,
  });
}
