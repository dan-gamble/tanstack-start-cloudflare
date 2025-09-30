import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/app/dashboard")({
  component: RouteComponent,
});

function RouteComponent () {
  return (
    <s-page heading="Dashboard">
      <p>By Association Only</p>
    </s-page>
  );
}
