import { useStore } from "@tanstack/react-form";
import { createFileRoute } from "@tanstack/react-router";
import { BrandingCustomizationsSchema } from "~/components/branding/schema";
import { useBrandingForm } from "~/hooks/branding/use-branding-form";
import { useBrandingOptions } from "~/hooks/use-branding-options";

export const Route = createFileRoute("/app/branding/form/checkboxes")({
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
				title: "Checkboxes",
			},
		};
	},
});

const Schema = BrandingCustomizationsSchema.pick({
	checkbox: true,
});

function RouteComponent() {
	const { customizationsForm, CustomizationsFormWrapper } = useBrandingForm(Schema);
	const state = useStore(customizationsForm.store, (s) => s);

	const { cornerRadiusOptions } = useBrandingOptions();

	return (
		<CustomizationsFormWrapper>
			<s-stack direction="block" gap="base">
				<s-section heading="">
					<customizationsForm.AppField name="checkbox.cornerRadius">
						{(field) => {
							return <field.Select label="Corner radius" nullifyBlankSelection options={cornerRadiusOptions} />;
						}}
					</customizationsForm.AppField>
				</s-section>
			</s-stack>

			<pre>
				<code>{JSON.stringify(state.values, null, 2)}</code>
			</pre>
		</CustomizationsFormWrapper>
	);
}
