import { useStore } from "@tanstack/react-form";
import { createFileRoute } from "@tanstack/react-router";
import { TypographyFieldGroup } from "~/components/branding/typography-field-group";
import { CheckoutBrandingCustomizationsSchema } from "~/components/branding/schema.ts";
import { useBrandingForm } from "~/hooks/branding/use-branding-form.tsx";

export const Route = createFileRoute("/app/branding/typography/headings")({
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
	},
});

const Schema = CheckoutBrandingCustomizationsSchema.pick({
	headingLevel1: true,
	headingLevel2: true,
	headingLevel3: true,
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
						<TypographyFieldGroup form={form} fields="headingLevel1.typography" heading="Level 1" />
					</s-section>

					<s-section heading="">
						<TypographyFieldGroup form={form} fields="headingLevel2.typography" heading="Level 2" />
					</s-section>

					<s-section heading="">
						<TypographyFieldGroup form={form} fields="headingLevel3.typography" heading="Level 3" />
					</s-section>

					<pre>
						<code>{JSON.stringify(state.values, null, 2)}</code>
					</pre>
				</s-stack>
			</FormWrapper>
		</form>
	);
}
