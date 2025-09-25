import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { shopifyAuthMiddleware } from "~/integrations/shopify/auth/middleware.ts";

const loader = createServerFn({ method: "GET" })
  .middleware([shopifyAuthMiddleware])
  .handler(async ({ context }) => {
    console.log(context.session)
  })

export const Route = createFileRoute("/app/")({
  component: RouteComponent,
  loader: async () => await loader(),
});

function RouteComponent() {
  return (
    <s-page heading="App">
      <s-section>Hey! :)</s-section>
    </s-page>
  );
}
