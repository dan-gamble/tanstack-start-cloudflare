import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Page } from "~/components/page";

export const Route = createFileRoute('/app/branding')({
  component: RouteComponent,
  beforeLoad: () => {
    return {
      page: {
        breadcrumb: [],
        title: "Branding"
      }
    }
  }
})

function RouteComponent() {
  return (
    <Page>
      <s-button type="button" slot="secondary-actions">Preview</s-button>

      <Outlet />

      <s-section slot="aside" heading="">
        <s-select label="Checkout profile">
          <s-option value="1">Profile 1</s-option>
          <s-option value="2">Profile 2</s-option>
        </s-select>
      </s-section>

      <s-section slot="aside" heading="More">
        More
      </s-section>
    </Page>
  )
}
