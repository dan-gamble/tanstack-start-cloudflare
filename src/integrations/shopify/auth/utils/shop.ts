const ALLOWED_SHOPIFY_DOMAINS = [
  "myshopify.com",
  "myshopify.io",
  "shop.dev",
  "shopify.com",
]
  .map((v) => v.replace(/\./g, "\\.")) // escape
  .join("|");

export function sanitizeShop(shop: string) {
  console.debug(`Sanitising shop name`, {
    shop,
  });

  let sanitizedShop = shop;

  const shopAdminRegExp = new RegExp(
    `^admin\\.(${ALLOWED_SHOPIFY_DOMAINS})/store/([a-zA-Z0-9][a-zA-Z0-9-_]*)$`,
  );
  if (shopAdminRegExp.test(shop)) {
    sanitizedShop = shop.replace(/^https?:\/\//, "").replace(/\/$/, "");

    if (sanitizedShop.split(".").at(0) !== "admin") {
      return null;
    }

    const regex = /admin\..+\/store\/([^/]+)/;
    const matches = sanitizedShop.match(regex);

    if (matches && matches.length === 2) {
      sanitizedShop = `${matches.at(1)}.myshopify.com`;
    } else {
      return null;
    }
  }

  const shopRegExp = new RegExp(
    `^[a-zA-Z0-9][a-zA-Z0-9-_]*\\.(${ALLOWED_SHOPIFY_DOMAINS})[/]*$`,
  );
  if (!shopRegExp.test(sanitizedShop)) return null;

  console.debug(`Sanitised shop name`, {
    shop,
  });

  return sanitizedShop;
}

export function getShopFromRequest(request: Request) {
  const url = new URL(request.url);

  return url.searchParams.get('shop')!;
}
