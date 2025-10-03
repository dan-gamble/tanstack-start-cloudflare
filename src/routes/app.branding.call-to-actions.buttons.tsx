import { useStore } from "@tanstack/react-form";
import { createFileRoute } from "@tanstack/react-router";
import { ButtonFieldGroup } from "~/components/branding/button-field-group";
import { BrandingCustomizationsSchema } from "~/components/branding/schema";
import { TypographyFieldGroup } from "~/components/branding/typography-field-group";
import { useBrandingForm } from "~/hooks/branding/use-branding-form";

export const Route = createFileRoute("/app/branding/call-to-actions/buttons")({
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
				title: "Buttons",
			},
		};
	},
});

const Schema = BrandingCustomizationsSchema.pick({
	primaryButton: true,
	secondaryButton: true,
});

function RouteComponent() {
	const { customizationsForm, CustomizationsFormWrapper } = useBrandingForm(Schema);
	const state = useStore(customizationsForm.store, (s) => s);

	return (
		<CustomizationsFormWrapper>
			<s-stack direction="block" gap="base">
				<s-section heading="">
					<s-stack gap="base">
						<ButtonFieldGroup form={customizationsForm} fields="primaryButton" heading="Primary button" />

						<TypographyFieldGroup form={customizationsForm} fields="primaryButton.typography" heading="Typography" />
					</s-stack>
				</s-section>

				<s-section heading="">
					<s-stack gap="base">
						<ButtonFieldGroup form={customizationsForm} fields="secondaryButton" heading="Secondary button" />

						<TypographyFieldGroup form={customizationsForm} fields="secondaryButton.typography" heading="Typography" />
					</s-stack>
				</s-section>

				<pre>
					<code>{JSON.stringify(state.values, null, 2)}</code>
				</pre>
			</s-stack>
		</CustomizationsFormWrapper>
	);
}
