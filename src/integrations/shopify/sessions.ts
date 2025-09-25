import { env } from "cloudflare:workers";
import { z } from 'zod';
import type { AccessTokenResponse, OfflineAccessResponse, OnlineAccessInfo, OnlineAccessResponse } from "~/integrations/shopify/auth/token-exchange.tsx";
import { getJwtSessionId, getOfflineId } from "./session-utils";

export const OnlineAccessUserSchema = z.object({
  id: z.number(),
  first_name: z.string(),
  last_name: z.string(),
  email: z.string(),
  email_verified: z.boolean(),
  account_owner: z.boolean(),
  locale: z.string(),
  collaborator: z.boolean(),
});

export const OnlineAccessInfoSchema = z.object({
  expires_in: z.number(),
  associated_user_scope: z.string(),
  associated_user: OnlineAccessUserSchema,
});

export const ShopifySessionSchema = z.object({
  id: z.string(),
  shop: z.string(),
  state: z.string(),
  isOnline: z.boolean(),
  scope: z.string().optional(),
  expires: z.date().optional(),
  accessToken: z.string().optional(),
  onlineAccessInfo: OnlineAccessInfoSchema.optional(),
});

export type ShopifySession = z.infer<typeof ShopifySessionSchema>;

class SessionStorage {
  private namespace: KVNamespace

  constructor (namespace: KVNamespace) {
    this.namespace = namespace
  }

  public setNamespace(namespace: KVNamespace) {
    this.namespace = namespace;
  }

  public async get (id: string): Promise<ShopifySession | null> {
    const session = await this.namespace.get(id, "json")
    if (!session) return null

    return ShopifySessionSchema.parse(session)
  }

  public async getByShopifyDomain (shop: string): Promise<ShopifySession | null> {
    const sessionIds = await this.namespace.get<string[]>(
      this.getShopSessionIdsKey(shop),
      "json"
    )

    if (!sessionIds) return null

    const sessionId = sessionIds[0]
    if (!sessionId) return null

    return await this.get(sessionId)
  }

  public async put (session: ShopifySession) {
    await this.namespace.put(
      session.id,
      JSON.stringify(session),
      {
        expirationTtl: session.expires
          ? Math.floor((session.expires.getTime() - Date.now()) / 1000)
          : undefined
      }
    )

    await this.addShopIds(session.shop, [session.id])
  }

  public async delete (id: string) {
    const session = await this.get(id);
    if (!session) return true

    await this.namespace.delete(id);
    await this.removeShopIds(session.shop, [session.id])

    return true;
  }

  public async deleteAll (ids: string[]) {
    let result = true

    for (const id of ids) {
      result = result && await this.delete(id);
    }

    return result
  }

  private getShopSessionIdsKey(shop: string): string {
    return `shop:${shop}`;
  }

  private async addShopIds (shop: string, ids: string[]) {
    const key = this.getShopSessionIdsKey(shop);
    const shopIds = (await this.namespace.get<string[]>(key, "json") ?? [])

    await this.namespace.put(key, JSON.stringify([...shopIds, ...ids]))
  }

  private async removeShopIds (shop: string, ids: string[]) {
    const key = this.getShopSessionIdsKey(shop);
    const shopIds = (await this.namespace.get<string[]>(key, "json") ?? [])

    await this.namespace.put(key, JSON.stringify(shopIds.filter(id => !ids.includes(id))))
  }
}

export function createSession ({
  accessTokenResponse,
  shop,
  state,
}: {
  accessTokenResponse: AccessTokenResponse,
  shop: string;
  state: string;
}) {
  const associatedUser = (accessTokenResponse as OnlineAccessResponse).associated_user;
  const isOnline = Boolean(associatedUser);

  console.info(`Creating new session`, { shop, isOnline });

  const getSessionExpiration = (expires_in: number) =>
    new Date(Date.now() + expires_in * 1000);

  const getOnlineSessionProperties = (responseBody: OnlineAccessResponse) => {
    const {access_token, scope, ...rest} = responseBody;
    const sessionId = getJwtSessionId(
        shop,
        `${(rest as OnlineAccessInfo).associated_user.id}`,
      )
    ;

    return {
      id: sessionId,
      onlineAccessInfo: rest,
      expires: getSessionExpiration(rest.expires_in),
    };
  };

  const getOfflineSessionProperties = (responseBody: OfflineAccessResponse) => {
    const {expires_in} = responseBody;

    return {
      id: getOfflineId(shop),
      ...(expires_in && {expires: getSessionExpiration(expires_in)}),
    };
  };

  return ShopifySessionSchema.parse({
    shop,
    state,
    isOnline,
    accessTokenResponse: accessTokenResponse.access_token,
    scope: accessTokenResponse.scope,
    ...(
      isOnline
        ? getOnlineSessionProperties(accessTokenResponse as OnlineAccessResponse)
        : getOfflineSessionProperties(accessTokenResponse as OfflineAccessResponse)
    ),
  })
}

export const Sessions = new SessionStorage(env.KV)
