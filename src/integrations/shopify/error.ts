type ErrorTypes = "GRAPHQL"
  | "HMAC"
  | "JWT"
  | "REQUEST"
  | "RESPONSE"
  | "SESSION"
  | "SERVER"
  | "SHOP"
  | "THROTTLING"
  | "ACCESS_TOKEN_RESPONSE_FAILED"

export class ShopifyException extends Error {
  errors?: unknown[];
  status = 500;
  type: ErrorTypes = "SERVER";

  constructor(
    message: string,
    options: ErrorOptions & {
      errors?: unknown[];
      status: number;
      type?: ErrorTypes;
    },
  ) {
    super(message);

    Object.setPrototypeOf(this, new.target.prototype);
    Object.assign(this, {
      name: this.constructor.name,
      errors: [],
      ...(options ?? {}),
    });
  }
}

export class InvalidHostException extends ShopifyException {}
