import { createServerFn } from "@tanstack/react-start";
import { env } from "cloudflare:workers";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { CheckoutBrandingSchema } from "~/components/branding/schema.ts";
import { db } from "~/db";
import { shops } from "~/db/schema/shops";
import { shopifyAuthMiddleware } from "~/integrations/shopify/auth/middleware";
import { queryClient } from "~/integrations/tanstack-query/root-provider";

export const getShopifyApiKey = createServerFn({ method: "GET" }).handler(async () => {
  return env.SHOPIFY_API_KEY;
});

export const setAppInfo = createServerFn({ method: "GET" })
  .middleware([shopifyAuthMiddleware])
  .handler(async ({ context }) => {
    console.log("setAppInfo", { context });

    const [shop] = await db
      .select()
      .from(shops)
      .where(eq(shops.shopDomain, context.session.shop));

    if (!shop?.appId) {
      const appIdResponse = await context.client.request(`#graphql
      query ShopQuery {
        app {
          id
        }
        shop {
          currencyCode
          currencySettings (first: 1) {
            nodes {
              currencyCode
              currencyName
              enabled
            }
          }
          id
          ianaTimezone
          timezoneAbbreviation
          myshopifyDomain
          name
          primaryDomain {
            url
          }
        }
        shopLocales {
          name
          locale
          primary
          published
        }
      }`);

      if (!appIdResponse.data?.app) {
        throw new Error("Unable to find app");
      }

      if (!appIdResponse.data?.shop) {
        throw new Error("Unable to find shop");
      }

      if (!appIdResponse.data?.shopLocales) {
        throw new Error("Unable to find shop locales");
      }

      await db
        .insert(shops)
        .values({
          shopDomain: context.session.shop,
          appId: appIdResponse.data.app.id,
        })
        .onConflictDoUpdate({
          target: shops.shopDomain,
          set: {
            appId: appIdResponse.data.app.id,
          },
        });
    }
  });

const storeSchema = z.object({
  title: z.string().min(1),
  address1: z.string().min(1),
  address2: z.string(),
  city: z.string(),
  postcode: z.string(),
})

export const createServerMetaobject = createServerFn({ method: "POST" })
  .inputValidator(data => storeSchema.parse(data))
  .middleware([shopifyAuthMiddleware])
  .handler(async ({ context, data }) => {
    const metaobject = await context.client.request(`#graphql
    mutation CreateStoreMetaobject ($fields: [MetaobjectFieldInput!]!) {
      metaobjectCreate(metaobject: {
        type: "$app:store",
        fields: $fields
      }) {
        metaobject {
          id
          type
          title: field(key: "title") { value }
          address1: field(key: "address_1") { value },
          address2: field(key: "address_2") { value },
          city: field(key: "city") { value },
          postcode: field(key: "postcode") { value },
        }
      }
    }
    `, {
      variables: {
        fields: [
          {
            key: "title",
            value: data.title
          },
          {
            key: "address_1",
            value: data.address1
          },
          {
            key: "address_2",
            value: data.address2 ?? ""
          },
          {
            key: "city",
            value: data.city
          },
          {
            key: "postcode",
            value: data.postcode
          }
        ]
      }
    })

    console.log(metaobject.data)
  })

export const updateCheckoutBranding = createServerFn({ method: "POST" })
  .inputValidator(data => CheckoutBrandingSchema.parse(data))
  .middleware([shopifyAuthMiddleware])
  .handler(async ({ context, data }) => {
    console.log("updateCheckoutBranding", { data });

    const response = await context.client.request(`#graphql
      mutation UpdateCheckoutBranding($checkoutProfileId: ID!, $input: CheckoutBrandingInput!) {
        checkoutBrandingUpsert(checkoutProfileId: $checkoutProfileId, checkoutBrandingInput: $input) {
          checkoutBranding {
            customizations {
              headingLevel1 {
                typography {
                  font
                  kerning
                  letterCase
                  size
                  weight
                }
              }
              headingLevel2 {
                typography {
                  font
                  kerning
                  letterCase
                  size
                  weight
                }
              }
              headingLevel3 {
                typography {
                  font
                  kerning
                  letterCase
                  size
                  weight
                }
              }
            }
          }
          userErrors {
            field
            message
          }
        }
      }
    `, {
      variables: {
        checkoutProfileId: "gid://shopify/CheckoutProfile/5874942282",
        input: data,
      }
    })

    console.log(JSON.stringify(response.data, null, 2))
  })
