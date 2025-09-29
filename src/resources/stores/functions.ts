import { createServerFn } from "@tanstack/react-start";
import { shopifyAuthMiddleware } from "~/integrations/shopify/auth/middleware";
import { StoreSchema } from "~/schema/store";

export const fetchStores = createServerFn({ method: "GET" })
  .middleware([shopifyAuthMiddleware])
  .handler(async ({ context }) => {
    const response = await context.client.request(`#graphql
    query Stores ($first: Int!, $after: String) {
      metaobjects (type: "$app:store", first: $first, after: $after) {
        nodes {
          id
          type
          title: field(key: "title") { value }
          address1: field(key: "address_1") { value },
          address2: field(key: "address_2") { value },
          city: field(key: "city") { value },
          postcode: field(key: "postcode") { value },
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
    `, {
      variables: {
        first: 50,
      },
    });

    if (!response.data?.metaobjects?.nodes) throw new Error("Uh oh!");

    return response.data.metaobjects.nodes.map(node => StoreSchema.parse({
      id: node.id,
      title: node.title?.value ?? "",
      address1: node.address1?.value ?? "",
      address2: node.address2?.value ?? "",
      city: node.city?.value ?? "",
      postcode: node.postcode?.value ?? "",
    }));
  });
