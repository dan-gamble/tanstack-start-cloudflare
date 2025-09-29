import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useRef } from "react";
import { createServerMetaobject } from "~/integrations/shopify/functions";
import { StoreListQueryOptions } from "~/resources/stores/query-options";

export const Route = createFileRoute("/app/dashboard")({
  component: RouteComponent,
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(StoreListQueryOptions())
  }
});

function RouteComponent () {
  const storesQuery = useSuspenseQuery(StoreListQueryOptions());
  const queryClient = useQueryClient();

  const createMetaobject = useServerFn(createServerMetaobject);

  const form = useRef<HTMLFormElement>(null)

  const mutation = useMutation({
    mutationFn: createMetaobject,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["stores"] })

      form.current?.reset()
    }
  })

  return (
    <s-page heading="App">
      <s-section heading="Stores">
        <s-stack gap="base">
          <s-unordered-list>
            {storesQuery.data.map(store => (
              <s-list-item key={store.id}>
                {store.title}
              </s-list-item>
            ))}
          </s-unordered-list>
        </s-stack>
      </s-section>

      <s-section heading="Create store">
        <form ref={form} onSubmit={async e => {
          e.preventDefault();

          const formData = new FormData(e.currentTarget)

          mutation.mutate({
            data: {
              title: formData.get("title") ?? "",
              address1: formData.get("address1") ?? "",
              address2: formData.get("address2") ?? "",
              city: formData.get("city") ?? "",
              postcode: formData.get("postcode") ?? "",
            }
          })
        }}>
          <s-stack gap="base">
            <s-text-field name="title" label="Title" />
            <s-text-field name="address1" label="Address 1" />
            <s-text-field name="address2" label="Address 2" />
            <s-text-field name="city" label="City" />
            <s-text-field name="postcode" label="Postcode" />

            <s-button type="submit" variant="primary" loading={mutation.isPending}>Save</s-button>
          </s-stack>
        </form>
      </s-section>
    </s-page>
  );
}
