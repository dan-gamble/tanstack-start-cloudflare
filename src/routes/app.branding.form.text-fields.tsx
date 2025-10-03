import { useStore } from "@tanstack/react-form";
import { createFileRoute } from "@tanstack/react-router";
import { BrandingCustomizationsSchema } from "~/components/branding/schema";
import { TypographyFieldGroup } from "~/components/branding/typography-field-group";
import { useBrandingForm } from "~/hooks/branding/use-branding-form";
import { useBrandingOptions } from "~/hooks/use-branding-options";

export const Route = createFileRoute("/app/branding/form/text-fields")({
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
				title: "Text fields",
			},
		};
	},
});

const Schema = BrandingCustomizationsSchema.pick({
	textField: true,
});

function RouteComponent() {
	const { customizationsForm, CustomizationsFormWrapper } = useBrandingForm(Schema);
	const state = useStore(customizationsForm.store, (s) => s);

	const { borderOptions } = useBrandingOptions();

	return (
		<CustomizationsFormWrapper>
			<s-section heading="">
				<s-stack gap="base">
					<customizationsForm.AppField name="textField.border">
						{(field) => {
							return <field.Select label="Border" nullifyBlankSelection options={borderOptions} />;
						}}
					</customizationsForm.AppField>

					<TypographyFieldGroup form={customizationsForm} fields="textField.typography" heading="Typography" />
				</s-stack>
			</s-section>

			<pre>
				<code>{JSON.stringify(state.values, null, 2)}</code>
			</pre>
		</CustomizationsFormWrapper>
	);
}
