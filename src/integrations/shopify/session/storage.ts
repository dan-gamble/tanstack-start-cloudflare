import { env } from "cloudflare:workers";
import type { AccessTokenResponse, OfflineAccessResponse, OnlineAccessInfo, OnlineAccessResponse } from "~/integrations/shopify/auth/token-exchange";
import { getJwtSessionId, getOfflineId } from "~/integrations/shopify/session-utils";
import { Session } from "~/integrations/shopify/session/session";

class SessionStorage {
  private namespace: KVNamespace

  constructor (namespace: KVNamespace) {
    this.namespace = namespace
  }

  public setNamespace(namespace: KVNamespace) {
    this.namespace = namespace;
  }

  public async get (id: string): Promise<Session | null> {
    const sessionData = await this.namespace.get<ReturnType<Session["toPropertyArray"]>>(id, "json")
    if (!sessionData) return null

    return sessionData
      ? Session.fromPropertyArray(sessionData)
      : null
  }

  public async getByShopifyDomain (shop: string): Promise<Session | null> {
    const sessionIds = await this.namespace.get<string[]>(
      this.getShopSessionIdsKey(shop),
      "json"
    )

    if (!sessionIds) return null

    const sessionId = sessionIds[0]
    if (!sessionId) return null

    return await this.get(sessionId)
  }

  public async put (session: Session) {
    await this.namespace.put(
      session.id,
      JSON.stringify(session.toPropertyArray()),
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

    await this.namespace.put(key, JSON.stringify(
      [...new Set([...shopIds, ...ids])]
    ))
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

  return new Session({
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
