import { useStore } from "@tanstack/react-form";
import { createFileRoute } from "@tanstack/react-router";
import { ButtonFieldGroup } from "~/components/branding/button-field-group";
import { CheckoutBrandingCustomizationsSchema } from "~/components/branding/schema";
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

const Schema = CheckoutBrandingCustomizationsSchema.pick({
	primaryButton: true,
	secondaryButton: true,
});

function RouteComponent() {
	const { form, FormWrapper } = useBrandingForm(Schema);
	const state = useStore(form.store, (s) => s);

	return (
		<form
			onSubmit={async (e) => {
				e.preventDefault();

				await form.handleSubmit();
			}}
		>
			<FormWrapper>
				<s-stack direction="block" gap="base">
					<s-section heading="">
						<s-stack gap="base">
							<ButtonFieldGroup form={form} fields="primaryButton" heading="Primary button" />

							<TypographyFieldGroup form={form} fields="primaryButton.typography" heading="Typography" />
						</s-stack>
					</s-section>

					<s-section heading="">
						<s-stack gap="base">
							<ButtonFieldGroup form={form} fields="secondaryButton" heading="Secondary button" />

							<TypographyFieldGroup form={form} fields="secondaryButton.typography" heading="Typography" />
						</s-stack>
					</s-section>

					<pre>
						<code>{JSON.stringify(state.values, null, 2)}</code>
					</pre>
				</s-stack>
			</FormWrapper>
		</form>
	);
}
