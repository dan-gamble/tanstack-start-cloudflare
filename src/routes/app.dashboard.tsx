import { createFileRoute } from "@tanstack/react-router";
import { createServerMetaobject } from "~/integrations/shopify/functions";

export const Route = createFileRoute("/app/dashboard")({
  component: RouteComponent,
});

function RouteComponent () {
  return (
    <s-page heading="App">
      <s-section>
        <form onSubmit={async e => {
          e.preventDefault();

          const formData = new FormData(e.currentTarget)

          await createServerMetaobject({
            data: {
              title: formData.get("title") ?? "",
              address1: formData.get("address1") ?? "",
              address2: formData.get("address2") ?? "",
              city: formData.get("city") ?? "",
              postcode: formData.get("postcode") ?? "",
            },
          })
        }}>
          <s-stack gap="base">
            <s-text-field name="title" label="Title" />
            <s-text-field name="address1" label="Address 1" />
            <s-text-field name="address2" label="Address 2" />
            <s-text-field name="city" label="City" />
            <s-text-field name="postcode" label="Postcode" />

            <s-button type="submit" variant="primary">Save</s-button>
          </s-stack>
        </form>
      </s-section>
    </s-page>
  );
}
