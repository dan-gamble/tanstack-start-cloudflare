import { useStore } from "@tanstack/react-form";
import { createFileRoute } from '@tanstack/react-router'
import { BrandingCustomizationsSchema, BrandingDesignSystemSchema } from "~/components/branding/schema.ts";
import { TypographyFieldGroup } from "~/components/branding/typography-field-group.tsx";
import { useBrandingForm } from "~/hooks/branding/use-branding-form.tsx";

export const Route = createFileRoute('/app/branding/other/corner-radiuses')({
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
        title: "Corner radiuses",
      },
    };
  }
})

const Schema = BrandingDesignSystemSchema.pick({
  cornerRadius: true,
});

function RouteComponent() {
  const { designSystemForm, DesignSystemFormWrapper } = useBrandingForm(Schema);
  const state = useStore(designSystemForm.store, (s) => s);

  return (
    <DesignSystemFormWrapper>
      <s-section heading="">
        <s-stack gap="base">
          <designSystemForm.AppField name="cornerRadius.base">
            {(field) => {
              return <field.NumberField label="Base" />;
            }}
          </designSystemForm.AppField>

          <designSystemForm.AppField name="cornerRadius.small">
            {(field) => {
              return <field.NumberField label="Small" />;
            }}
          </designSystemForm.AppField>

          <designSystemForm.AppField name="cornerRadius.large">
            {(field) => {
              return <field.NumberField label="Large" />;
            }}
          </designSystemForm.AppField>
        </s-stack>
      </s-section>

      <pre>
				<code>{JSON.stringify(state.values, null, 2)}</code>
			</pre>
    </DesignSystemFormWrapper>
  )
}
