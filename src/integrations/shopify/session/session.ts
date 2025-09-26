import { RpcTarget } from "cloudflare:workers";
import type { OnlineAccessInfo, OnlineAccessUser } from "~/integrations/shopify/auth/token-exchange";
import { ShopifyException } from "~/integrations/shopify/error";
import { AuthScopes } from "~/integrations/shopify/session/auth-scopes";

const propertiesToSave = [
  "id",
  "shop",
  "state",
  "isOnline",
  "scope",
  "accessToken",
  "expires",
  "onlineAccessInfo",
];

interface SessionParams {
  readonly id: string;
  shop: string;
  state: string;
  isOnline: boolean;
  scope?: string;
  expires?: Date;
  accessToken?: string;
  onlineAccessInfo?: OnlineAccessInfo | StoredOnlineAccessInfo;

  [key: string]: any;
}

type StoredOnlineAccessInfo = Omit<OnlineAccessInfo, "associated_user"> & {
  associated_user: Partial<OnlineAccessUser>;
};

export class Session extends RpcTarget {
  public static fromPropertyArray (
    entries: [string, string | number | boolean][],
    returnUserData = false,
  ): Session {
    if (!Array.isArray(entries)) {
      throw new ShopifyException(
        "The parameter is not an array: a Session cannot be created from this object.",
        {
          type: "SESSION",
          status: 403,
        },
      );
    }

    const obj = Object.fromEntries(
      entries
        .filter(([_key, value]) => value !== null && value !== undefined)
        // Sanitize keys
        .map(([key, value]) => {
          switch (key.toLowerCase()) {
            case "isonline":
              return ["isOnline", value];
            case "accesstoken":
              return ["accessToken", value];
            case "onlineaccessinfo":
              return ["onlineAccessInfo", value];
            case "userid":
              return ["userId", value];
            case "firstname":
              return ["firstName", value];
            case "lastname":
              return ["lastName", value];
            case "accountowner":
              return ["accountOwner", value];
            case "emailverified":
              return ["emailVerified", value];
            default:
              return [key.toLowerCase(), value];
          }
        }),
    );

    const sessionData = {} as SessionParams;
    const onlineAccessInfo = {
      associated_user: {},
    } as OnlineAccessInfo;
    Object.entries(obj).forEach(([key, value]) => {
      switch (key) {
        case "isOnline":
          if (typeof value === "string") {
            sessionData[key] = value.toString().toLowerCase() === "true";
          } else if (typeof value === "number") {
            sessionData[key] = Boolean(value);
          } else {
            sessionData[key] = value;
          }
          break;
        case "scope":
          sessionData[key] = value.toString();
          break;
        case "expires":
          sessionData[key] = value ? new Date(Number(value)) : undefined;
          break;
        case "onlineAccessInfo":
          onlineAccessInfo.associated_user.id = Number(value);
          break;
        case "userId":
          if (returnUserData) {
            onlineAccessInfo.associated_user.id = Number(value);
            break;
          }
          break;
        case "firstName":
          if (returnUserData) {
            onlineAccessInfo.associated_user.first_name = String(value);
            break;
          }
          break;
        case "lastName":
          if (returnUserData) {
            onlineAccessInfo.associated_user.last_name = String(value);
            break;
          }
          break;
        case "email":
          if (returnUserData) {
            onlineAccessInfo.associated_user.email = String(value);
            break;
          }
          break;
        case "accountOwner":
          if (returnUserData) {
            onlineAccessInfo.associated_user.account_owner = Boolean(value);
            break;
          }
          break;
        case "locale":
          if (returnUserData) {
            onlineAccessInfo.associated_user.locale = String(value);
            break;
          }
          break;
        case "collaborator":
          if (returnUserData) {
            onlineAccessInfo.associated_user.collaborator = Boolean(value);
            break;
          }
          break;
        case "emailVerified":
          if (returnUserData) {
            onlineAccessInfo.associated_user.email_verified = Boolean(value);
            break;
          }
          break;
        default:
          sessionData[key] = value;
      }
    });

    if (sessionData.isOnline) {
      sessionData.onlineAccessInfo = onlineAccessInfo;
    }

    return new Session(sessionData);
  }

  readonly id!: string;
  public shop!: string;
  public state!: string;
  public isOnline!: boolean;
  public scope?: string;
  public expires?: Date;
  public accessToken!: string;
  public onlineAccessInfo?: OnlineAccessInfo;

  constructor (params: SessionParams) {
    super();

    Object.assign(this, params);
  }

  public isActive (
    scopes: AuthScopes | string | string[] | undefined,
    withinMillisecondsOfExpiry = 500,
  ): boolean {
    const hasAccessToken = Boolean(this.accessToken);
    const isTokenNotExpired = !this.isExpired(withinMillisecondsOfExpiry);
    const isScopeChanged = this.isScopeChanged(scopes);

    return !isScopeChanged && hasAccessToken && isTokenNotExpired;
  }

  public isScopeChanged (
    scopes: AuthScopes | string | string[] | undefined,
  ): boolean {
    if (typeof scopes === "undefined") {
      return false;
    }

    return !this.isScopeIncluded(scopes);
  }

  public isScopeIncluded (scopes: AuthScopes | string | string[]): boolean {
    const requiredScopes =
      scopes instanceof AuthScopes ? scopes : new AuthScopes(scopes);
    const sessionScopes = new AuthScopes(this.scope);

    return sessionScopes.has(requiredScopes);
  }

  public isExpired (withinMillisecondsOfExpiry = 0): boolean {
    return Boolean(
      this.expires &&
      this.expires.getTime() - withinMillisecondsOfExpiry < Date.now(),
    );
  }

  public toObject (): SessionParams {
    const object: SessionParams = {
      id: this.id,
      shop: this.shop,
      state: this.state,
      isOnline: this.isOnline,
    };

    if (this.scope) {
      object.scope = this.scope;
    }

    if (this.expires) {
      object.expires = this.expires;
    }

    if (this.accessToken) {
      object.accessToken = this.accessToken;
    }

    if (this.onlineAccessInfo) {
      object.onlineAccessInfo = this.onlineAccessInfo;
    }

    return object;
  }

  public equals (other: Session | undefined): boolean {
    if (!other) return false;

    const mandatoryPropsMatch =
      this.id === other.id &&
      this.shop === other.shop &&
      this.state === other.state &&
      this.isOnline === other.isOnline;

    if (!mandatoryPropsMatch) return false;

    const copyA = this.toPropertyArray(true);
    copyA.sort(([k1], [k2]) => (
      k1 < k2 ? -1 : 1
    ));

    const copyB = other.toPropertyArray(true);
    copyB.sort(([k1], [k2]) => (
      k1 < k2 ? -1 : 1
    ));

    return JSON.stringify(copyA) === JSON.stringify(copyB);
  }

  public toPropertyArray (
    returnUserData = false,
  ): [string, string | number | boolean][] {
    return (
      Object.entries(this)
        .filter(
          ([key, value]) =>
            propertiesToSave.includes(key) &&
            value !== undefined &&
            value !== null,
        )
        .flatMap(([key, value]): [string, string | number | boolean][] => {
          switch (key) {
            case "expires":
              return [[key, value ? value.getTime() : undefined]];
            case "onlineAccessInfo":
              // eslint-disable-next-line no-negated-condition
              if (!returnUserData) {
                return [[key, value.associated_user.id]];
              } else {
                return [
                  ["userId", value?.associated_user?.id],
                  ["firstName", value?.associated_user?.first_name],
                  ["lastName", value?.associated_user?.last_name],
                  ["email", value?.associated_user?.email],
                  ["locale", value?.associated_user?.locale],
                  ["emailVerified", value?.associated_user?.email_verified],
                  ["accountOwner", value?.associated_user?.account_owner],
                  ["collaborator", value?.associated_user?.collaborator],
                ];
              }
            default:
              return [[key, value]];
          }
        })
        .filter(([_key, value]) => value !== undefined)
    );
  }
}
