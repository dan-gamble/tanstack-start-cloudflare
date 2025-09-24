import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/app/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <s-page heading="App">
      <s-section>Hey! :)</s-section>
    </s-page>
  );
}
