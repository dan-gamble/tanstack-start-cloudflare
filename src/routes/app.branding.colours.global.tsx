import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/app/branding/colours/global")({
  component: RouteComponent,
  beforeLoad: () => {
    return {
      page: {
        breadcrumb: [
          {
            label: "Branding",
            href: "/app/branding",
          },
        ],
        title: "Colours",
      },
    };
  },
});

function RouteComponent () {
  return <div>Hello "/app/branding/colours/global"!</div>;
}
