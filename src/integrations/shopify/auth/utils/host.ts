import { InvalidHostException } from "~/integrations/shopify/error";

function decodeHost(host: string): string {
  return atob(host);
}

export function sanitizeHost(host: string, throwOnInvalid = false) {
  const base64regex = /^[0-9a-zA-Z+/]+={0,2}$/;

  let sanitizedHost = base64regex.test(host) ? host : null;
  if (sanitizedHost) {
    const {hostname} = new URL(`https://${decodeHost(sanitizedHost)}`);

    const originsRegex = [
      'myshopify\\.com',
      'shopify\\.com',
      'myshopify\\.io',
      'spin\\.dev',
      'shop\\.dev',
    ];

    const hostRegex = new RegExp(`\\.(${originsRegex.join('|')})$`);
    if (!hostRegex.test(hostname)) {
      sanitizedHost = null;
    }
  }
  if (!sanitizedHost && throwOnInvalid) {
    throw new InvalidHostException('Received invalid host argument', {
      status: 403,
    });
  }

  return sanitizedHost;
}
