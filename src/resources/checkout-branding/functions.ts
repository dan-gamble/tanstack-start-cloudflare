import { composeGid } from "@shopify/admin-graphql-api-utilities";
import { createServerFn, createMiddleware } from "@tanstack/react-start";
import { z } from "zod";
import { CheckoutBrandingSchema } from "~/components/branding/schema.ts";
import { shopifyAuthMiddleware } from "~/integrations/shopify/auth/middleware.ts";

export const fetchCheckoutProfiles = createServerFn({ method: "GET" })
	.middleware([shopifyAuthMiddleware])
	.handler(async ({ context }) => {
		const response = await context.client.request(`#graphql
      query CheckoutProfiles {
        checkoutProfiles (first: 100, sortKey: UPDATED_AT, reverse: true) {
          nodes {
            id
            isPublished
            name
            updatedAt
          }
        }
      }
    `);

		return response.data?.checkoutProfiles?.nodes ?? [];
	});

export const FetchCheckoutBrandingSchema = z.object({
	checkoutProfileId: z.number().min(1),
});

export const fetchCheckoutBranding = createServerFn({ method: "POST" })
	.inputValidator(FetchCheckoutBrandingSchema)
	.middleware([shopifyAuthMiddleware])
	.handler(async ({ context, data }) => {
		const response = await context.client.request(
			`#graphql
      query CheckoutBranding ($checkoutProfileId: ID!) {
        checkoutBranding(checkoutProfileId: $checkoutProfileId) {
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
            primaryButton {
            	background
             	blockPadding
              border
              cornerRadius
              inlinePadding
              typography {
	              font
	              kerning
	              letterCase
	              size
	              weight
              }
            }
            secondaryButton {
            	background
             	blockPadding
              border
              cornerRadius
              inlinePadding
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
      }
    `,
			{
				variables: {
					checkoutProfileId: composeGid("CheckoutProfile", data.checkoutProfileId),
				},
			},
		);

		if (!response.data?.checkoutBranding) throw new Error("CheckoutBranding not found");

		return response.data.checkoutBranding;
	});

export const updateCheckoutBranding = createServerFn({ method: "POST" })
	.inputValidator((data) => CheckoutBrandingSchema.parse(data))
	.middleware([shopifyAuthMiddleware])
	.handler(async ({ context, data }) => {
		console.log("updateCheckoutBranding", { data });

		const response = await context.client.request(
			`#graphql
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
            primaryButton {
            	background
             	blockPadding
              border
              cornerRadius
              inlinePadding
              typography {
	              font
	              kerning
	              letterCase
	              size
	              weight
              }
            }
            secondaryButton {
            	background
             	blockPadding
              border
              cornerRadius
              inlinePadding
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
    `,
			{
				variables: {
					// TODO
					checkoutProfileId: "gid://shopify/CheckoutProfile/5874942282",
					input: data,
				},
			},
		);

		if (!response.data?.checkoutBrandingUpsert?.checkoutBranding)
			throw new Error("CheckoutBrandingUpsert must be defined");

		return response.data.checkoutBrandingUpsert.checkoutBranding;
	});
