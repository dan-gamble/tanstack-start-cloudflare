import { env, RpcTarget } from "cloudflare:workers";
import type { ApiClientRequestParams } from "@shopify/graphql-client";
import {
  type ApiClient,
  type ApiClientConfig,
  createGraphQLClient,
  generateGetGQLClientParams,
  generateGetHeaders,
  getCurrentSupportedApiVersions,
  validateApiVersion,
} from "@shopify/graphql-client";
import { SHOPIFY_API_VERSION } from "~/integrations/shopify/constants";
import type { AdminMutations, AdminQueries } from "~/integrations/shopify/types/admin.generated";

export type AdminOperations = AdminQueries &
  AdminMutations & {
  [key: string]: {
    variables: any;
    return: any;
  };
  [key: number | symbol]: never;
};

interface RateLimitState {
  maximumAvailable: number;
  currentlyAvailable: number;
  restoreRate: number;
  updatedAt: number;
}

interface GraphQLCostExtensions {
  cost: {
    requestedQueryCost: number;
    actualQueryCost: number;
    throttleStatus: {
      maximumAvailable: number;
      currentlyAvailable: number;
      restoreRate: number;
    };
  };
}

export class ShopifyGraphQLClient extends RpcTarget {
  private readonly CLIENT_NAME = "Unisian GraphQL Client";
  private readonly MIN_AVAILABLE_POINTS = 50;

  private client: ApiClient<ApiClientConfig, AdminOperations>;
  private config: ApiClientConfig;
  private rateLimitKey: string;

  constructor({
    apiVersion = SHOPIFY_API_VERSION,
    accessToken,
    shop,
  }: {
    apiVersion?: string;
    accessToken: string;
    shop: string;
  }) {
    super();

    this.rateLimitKey = shop;

    const storeUrl = validateDomainAndGetStoreUrl({
      client: this.CLIENT_NAME,
      storeDomain: shop,
    });

    const apiUrl = this.generateApiUrl(storeUrl, apiVersion);

    this.config = {
      apiVersion,
      apiUrl,
      storeDomain: storeUrl,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Shopify-Access-Token": accessToken,
        "X-GraphQL-Cost-Include-Fields": "true",
      },
    };

    const shopifyGraphQLClient = createGraphQLClient({
      customFetchApi: fetch,
      headers: this.config.headers,
      url: this.config.apiUrl,
    });

    const baseApiVersionValidationParams = {
      client: this.CLIENT_NAME,
      currentSupportedApiVersions: getCurrentSupportedApiVersions(),
    };
    const apiUrlFormatter = generateApiUrlFormatter(
      storeUrl,
      apiVersion,
      baseApiVersionValidationParams,
    );
    const getHeaders = generateGetHeaders(this.config);
    const getApiUrl = generateGetApiUrl(this.config, apiUrlFormatter);

    const getGQLClientParams = generateGetGQLClientParams<AdminOperations>({
      getHeaders,
      getApiUrl,
    });

    this.client = {
      config: this.config,
      getHeaders,
      getApiUrl,
      fetch: (...props) => {
        return shopifyGraphQLClient.fetch(...getGQLClientParams(...props));
      },
      request: (...props) => {
        return shopifyGraphQLClient.request(...getGQLClientParams(...props));
      },
    };
  }

  async request<Operation extends keyof AdminOperations>(
    ...props: ApiClientRequestParams<Operation, AdminOperations>
  ) {
    const startTime = performance.now();

    await this.enforceRateLimit();

    try {
      const response = await this.client.request(...props);

      const responeEndTime = performance.now();
      const responseDuration = responeEndTime - startTime;
      // Logger.trackTime("graphql", responseDuration);

      // graphQLLogger.operation(responseDuration, ...props);

      if (response.extensions?.cost) {
        await this.updateRateLimitState(response.extensions.cost);
      }

      if ((response.errors?.graphQLErrors?.length ?? 0) > 0) {
        throw new Error(
          `GraphQL errors: ${response.errors?.graphQLErrors?.map((e) => e.message).join(", ")}`,
        );
      }

      return response;
    } catch (error) {
      if (this.isRateLimitError(error)) {
        const state = await this.getRateLimitState();
        const waitTime = state ? this.calculateWaitTime(state) : 1000;

        throw new Error(`Rate limited. Retry after ${waitTime}ms`, {
          cause: error,
        });
      }

      throw error;
    }
  }

  private async enforceRateLimit() {
    console.debug(`Enforcing GraphQL rate limit`);

    const state = await this.getRateLimitState();

    if (state && state.currentlyAvailable < this.MIN_AVAILABLE_POINTS) {
      const waitTime = this.calculateWaitTime(state);

      if (waitTime > 0) {
        throw new Error(`Rate limited. Retry after ${waitTime}ms`);
      }
    }
  }

  private calculateWaitTime(state: RateLimitState): number {
    const pointsNeeded = this.MIN_AVAILABLE_POINTS - state.currentlyAvailable;
    if (pointsNeeded <= 0) return 0;

    const secondsToWait = pointsNeeded / state.restoreRate;

    return Math.ceil(secondsToWait * 1000);
  }

  private async getRateLimitState() {
    const data = await env.KV.get(this.rateLimitKey);
    if (!data) return null;

    const state = JSON.parse(data) as RateLimitState;
    const now = Date.now();
    const timePassed = (now - state.updatedAt) / 1000;
    const restored = Math.floor(timePassed * state.restoreRate);

    return {
      ...state,
      currentlyAvailable: Math.min(
        state.currentlyAvailable + restored,
        state.maximumAvailable,
      ),
      updatedAt: now,
    };
  }

  private async updateRateLimitState(
    costData: GraphQLCostExtensions["cost"],
  ): Promise<void> {
    const state: RateLimitState = {
      maximumAvailable: costData.throttleStatus.maximumAvailable,
      currentlyAvailable: costData.throttleStatus.currentlyAvailable,
      restoreRate: costData.throttleStatus.restoreRate,
      updatedAt: Date.now(),
    };

    await env.KV.put(this.rateLimitKey, JSON.stringify(state), {
      expirationTtl: 300,
    });
  }

  private generateApiUrl(storeUrl: string, apiVersion: string): string {
    validateApiVersion({
      client: this.CLIENT_NAME,
      currentSupportedApiVersions: getCurrentSupportedApiVersions(),
      apiVersion,
    });

    return `${storeUrl}/admin/api/${apiVersion.trim()}/graphql.json`;
  }

  private isRateLimitError(error: any): boolean {
    return (
      error?.extensions?.code === "THROTTLED" ||
      error?.message?.includes("Throttled")
    );
  }
}

export function createShopifyClient({
  apiVersion = SHOPIFY_API_VERSION,
  accessToken,
  shop,
}: {
  apiVersion?: string;
  accessToken: string;
  shop: string;
}) {
  return new ShopifyGraphQLClient({
    accessToken,
    apiVersion,
    shop,
  });
}

function generateApiUrlFormatter(
  storeUrl: string,
  defaultApiVersion: string,
  baseApiVersionValidationParams: Omit<
    Parameters<typeof validateApiVersion>[0],
    "apiVersion"
  >,
) {
  return (apiVersion?: string) => {
    if (apiVersion) {
      validateApiVersion({
        ...baseApiVersionValidationParams,
        apiVersion,
      });
    }

    const urlApiVersion = (apiVersion ?? defaultApiVersion).trim();

    return `${storeUrl}/admin/api/${urlApiVersion}/graphql.json`;
  };
}

function generateGetApiUrl(
  config: ApiClientConfig,
  apiUrlFormatter: (version?: string) => string,
): ApiClient["getApiUrl"] {
  return (propApiVersion?: string) => {
    return propApiVersion ? apiUrlFormatter(propApiVersion) : config.apiUrl;
  };
}

function validateDomainAndGetStoreUrl({
  client,
  storeDomain,
}: {
  client: string;
  storeDomain: string | undefined;
}) {
  try {
    if (!storeDomain || typeof storeDomain !== "string") {
      throw new Error();
    }

    const trimmedDomain = storeDomain.trim();

    const protocolUrl = trimmedDomain.match(/^https?:/)
      ? trimmedDomain
      : `https://${trimmedDomain}`;

    const url = new URL(protocolUrl);
    url.protocol = "https";

    return url.origin;
  } catch (error) {
    throw new Error(
      `${client}: a valid store domain ("${storeDomain}") must be provided`,
      { cause: error },
    );
  }
}
