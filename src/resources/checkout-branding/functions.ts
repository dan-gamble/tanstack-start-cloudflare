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
			fragment TypographyFragment on CheckoutBrandingTypographyStyle {
				font
				kerning
				letterCase
				size
				weight
			}
      query CheckoutBranding ($checkoutProfileId: ID!) {
        checkoutBranding(checkoutProfileId: $checkoutProfileId) {
          customizations {
          	checkbox {
		          cornerRadius
		        }
						choiceList {
							group {
								spacing
							}
						}
						control {
							border
							color
							cornerRadius
							labelPosition
						}
            headingLevel1 {
              typography {
                      		...TypographyFragment
              }
            }
            headingLevel2 {
              typography {
                ...TypographyFragment
              }
            }
            headingLevel3 {
              typography {
                      		...TypographyFragment
              }
            }
            primaryButton {
            	background
             	blockPadding
              border
              cornerRadius
              inlinePadding
              typography {
								...TypographyFragment
              }
            }
            secondaryButton {
            	background
             	blockPadding
              border
              cornerRadius
              inlinePadding
							typography {
								...TypographyFragment
							}
            }
						select {
							border
							typography {
								...TypographyFragment
							}
						}
						textField {
							border
							typography {
								...TypographyFragment
							}
						}
          }
          designSystem {
	          cornerRadius {
		          base
		          small
		          large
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
				fragment TypographyFragment on CheckoutBrandingTypographyStyle {
					font
					kerning
					letterCase
					size
					weight
				}

		    mutation UpdateCheckoutBranding($checkoutProfileId: ID!, $input: CheckoutBrandingInput!) {
		      checkoutBrandingUpsert(checkoutProfileId: $checkoutProfileId, checkoutBrandingInput: $input) {
		        checkoutBranding {
		          customizations {
		         		checkbox {
				          cornerRadius
				        }
								choiceList {
									group {
										spacing
									}
								}
								control {
									border
									color
									cornerRadius
									labelPosition
								}
		            headingLevel1 {
		              typography {
                		...TypographyFragment
		              }
		            }
		            headingLevel2 {
		              typography {
		                ...TypographyFragment
		              }
		            }
		            headingLevel3 {
		              typography {
                		...TypographyFragment
		              }
		            }
		            primaryButton {
		            	background
		             	blockPadding
		              border
		              cornerRadius
		              inlinePadding
		              typography {
										...TypographyFragment
		              }
		            }
		            secondaryButton {
		            	background
		             	blockPadding
		              border
		              cornerRadius
		              inlinePadding
									typography {
										...TypographyFragment
									}
		            }
								select {
									border
									typography {
										...TypographyFragment
									}
								}
								textField {
									border
									typography {
										...TypographyFragment
									}
								}
		          }
							designSystem {
			          cornerRadius {
				          base
				          small
				          large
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
