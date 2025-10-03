import { useStore } from "@tanstack/react-form";
import { createFileRoute } from "@tanstack/react-router";
import { BrandingCustomizationsSchema } from "~/components/branding/schema";
import { TypographyFieldGroup } from "~/components/branding/typography-field-group";
import { useBrandingForm } from "~/hooks/branding/use-branding-form";
import { useBrandingOptions } from "~/hooks/use-branding-options";

export const Route = createFileRoute("/app/branding/form/dropdowns")({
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
				title: "Dropdowns",
			},
		};
	},
});

const Schema = BrandingCustomizationsSchema.pick({
	select: true,
});

function RouteComponent() {
	const { customizationsForm, CustomizationsFormWrapper } = useBrandingForm(Schema);
	const state = useStore(customizationsForm.store, (s) => s);

	const { borderOptions } = useBrandingOptions();

	return (
		<CustomizationsFormWrapper>
			<s-section heading="">
				<s-stack gap="base">
					<customizationsForm.AppField name="select.border">
						{(field) => {
							return <field.Select label="Border" nullifyBlankSelection options={borderOptions} />;
						}}
					</customizationsForm.AppField>

					<TypographyFieldGroup form={customizationsForm} fields="select.typography" heading="Typography" />
				</s-stack>
			</s-section>

			<pre>
				<code>{JSON.stringify(state.values, null, 2)}</code>
			</pre>
		</CustomizationsFormWrapper>
	);
}
