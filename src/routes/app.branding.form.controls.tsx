import { useStore } from "@tanstack/react-form";
import { createFileRoute } from "@tanstack/react-router";
import { BrandingCustomizationsSchema } from "~/components/branding/schema";
import { useBrandingForm } from "~/hooks/branding/use-branding-form";
import { useBrandingOptions } from "~/hooks/use-branding-options";

export const Route = createFileRoute("/app/branding/form/controls")({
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
				title: "Controls",
			},
		};
	},
});

const Schema = BrandingCustomizationsSchema.pick({
	control: true,
});

function RouteComponent() {
	const { customizationsForm, CustomizationsFormWrapper } = useBrandingForm(Schema);
	const state = useStore(customizationsForm.store, (s) => s);

	const { borderOptions, colorSelectionOptions, cornerRadiusOptions, labelPositionOptions } = useBrandingOptions();

	return (
		<CustomizationsFormWrapper>
			<s-stack direction="block" gap="base">
				<s-section heading="">
					<s-grid gridTemplateColumns="repeat(2, 1fr)" gap="base">
						<s-grid-item>
							<customizationsForm.AppField name="control.border">
								{(field) => {
									return <field.Select label="Border" nullifyBlankSelection options={borderOptions} />;
								}}
							</customizationsForm.AppField>
						</s-grid-item>

						<s-grid-item>
							<customizationsForm.AppField name="control.color">
								{(field) => {
									return <field.Select label="Color" nullifyBlankSelection options={colorSelectionOptions} />;
								}}
							</customizationsForm.AppField>
						</s-grid-item>

						<s-grid-item>
							<customizationsForm.AppField name="control.cornerRadius">
								{(field) => {
									return <field.Select label="Corner radius" nullifyBlankSelection options={cornerRadiusOptions} />;
								}}
							</customizationsForm.AppField>
						</s-grid-item>

						<s-grid-item>
							<customizationsForm.AppField name="control.labelPosition">
								{(field) => {
									return <field.Select label="Label position" nullifyBlankSelection options={labelPositionOptions} />;
								}}
							</customizationsForm.AppField>
						</s-grid-item>
					</s-grid>
				</s-section>
			</s-stack>

			<pre>
				<code>{JSON.stringify(state.values, null, 2)}</code>
			</pre>
		</CustomizationsFormWrapper>
	);
}
