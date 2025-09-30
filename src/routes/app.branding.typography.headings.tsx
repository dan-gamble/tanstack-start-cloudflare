import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/app/branding/typography/headings')({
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
        title: "Headings",
      },
    };
  }
})

function RouteComponent() {
  return (
    <>
      <s-section heading="Level 1">
        <s-grid gridTemplateColumns="repeat(2, 1fr)" gap="base">
          <s-grid-item gridColumn="span 2">
            <s-select label="Font">
              <s-option value="">-</s-option>
              <s-option value="primary">Primary</s-option>
              <s-option value="secondary">Secondary</s-option>
            </s-select>
          </s-grid-item>

          <s-grid-item>
            <s-select label="Kerning">
              <s-option value="">-</s-option>
              <s-option value="primary">Primary</s-option>
              <s-option value="secondary">Secondary</s-option>
            </s-select>
          </s-grid-item>

          <s-grid-item>
            <s-select label="Letter case">
              <s-option value="">-</s-option>
              <s-option value="primary">Primary</s-option>
              <s-option value="secondary">Secondary</s-option>
            </s-select>
          </s-grid-item>

          <s-grid-item>
            <s-select label="Size">
              <s-option value="">-</s-option>
              <s-option value="primary">Primary</s-option>
              <s-option value="secondary">Secondary</s-option>
            </s-select>
          </s-grid-item>

          <s-grid-item>
            <s-select label="Weight">
              <s-option value="">-</s-option>
              <s-option value="primary">Primary</s-option>
              <s-option value="secondary">Secondary</s-option>
            </s-select>
          </s-grid-item>
        </s-grid>
      </s-section>

      <s-section heading="Level 2">
        <s-grid gridTemplateColumns="repeat(2, 1fr)" gap="base">
          <s-grid-item gridColumn="span 2">
            <s-select label="Font">
              <s-option value="">-</s-option>
              <s-option value="primary">Primary</s-option>
              <s-option value="secondary">Secondary</s-option>
            </s-select>
          </s-grid-item>

          <s-grid-item>
            <s-select label="Kerning">
              <s-option value="">-</s-option>
              <s-option value="primary">Primary</s-option>
              <s-option value="secondary">Secondary</s-option>
            </s-select>
          </s-grid-item>

          <s-grid-item>
            <s-select label="Letter case">
              <s-option value="">-</s-option>
              <s-option value="primary">Primary</s-option>
              <s-option value="secondary">Secondary</s-option>
            </s-select>
          </s-grid-item>

          <s-grid-item>
            <s-select label="Size">
              <s-option value="">-</s-option>
              <s-option value="primary">Primary</s-option>
              <s-option value="secondary">Secondary</s-option>
            </s-select>
          </s-grid-item>

          <s-grid-item>
            <s-select label="Weight">
              <s-option value="">-</s-option>
              <s-option value="primary">Primary</s-option>
              <s-option value="secondary">Secondary</s-option>
            </s-select>
          </s-grid-item>
        </s-grid>
      </s-section>

      <s-section heading="Level 3">
        <s-grid gridTemplateColumns="repeat(2, 1fr)" gap="base">
          <s-grid-item gridColumn="span 2">
            <s-select label="Font">
              <s-option value="">-</s-option>
              <s-option value="primary">Primary</s-option>
              <s-option value="secondary">Secondary</s-option>
            </s-select>
          </s-grid-item>

          <s-grid-item>
            <s-select label="Kerning">
              <s-option value="">-</s-option>
              <s-option value="primary">Primary</s-option>
              <s-option value="secondary">Secondary</s-option>
            </s-select>
          </s-grid-item>

          <s-grid-item>
            <s-select label="Letter case">
              <s-option value="">-</s-option>
              <s-option value="primary">Primary</s-option>
              <s-option value="secondary">Secondary</s-option>
            </s-select>
          </s-grid-item>

          <s-grid-item>
            <s-select label="Size">
              <s-option value="">-</s-option>
              <s-option value="primary">Primary</s-option>
              <s-option value="secondary">Secondary</s-option>
            </s-select>
          </s-grid-item>

          <s-grid-item>
            <s-select label="Weight">
              <s-option value="">-</s-option>
              <s-option value="primary">Primary</s-option>
              <s-option value="secondary">Secondary</s-option>
            </s-select>
          </s-grid-item>
        </s-grid>
      </s-section>
    </>
  )
}
