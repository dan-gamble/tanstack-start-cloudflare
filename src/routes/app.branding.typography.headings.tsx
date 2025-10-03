import { useStore } from "@tanstack/react-form";
import { createFileRoute } from "@tanstack/react-router";
import { TypographyFieldGroup } from "~/components/branding/typography-field-group";
import { BrandingCustomizationsSchema } from "~/components/branding/schema.ts";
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

const Schema = BrandingCustomizationsSchema.pick({
	headingLevel1: true,
	headingLevel2: true,
	headingLevel3: true,
});

function RouteComponent() {
	const { customizationsForm, CustomizationsFormWrapper } = useBrandingForm(Schema);
	const state = useStore(customizationsForm.store, (s) => s);

	return (
		<CustomizationsFormWrapper>
			<s-stack direction="block" gap="base">
				<s-section heading="">
					<TypographyFieldGroup form={customizationsForm} fields="headingLevel1.typography" heading="Level 1" />
				</s-section>

				<s-section heading="">
					<TypographyFieldGroup form={customizationsForm} fields="headingLevel2.typography" heading="Level 2" />
				</s-section>

				<s-section heading="">
					<TypographyFieldGroup form={customizationsForm} fields="headingLevel3.typography" heading="Level 3" />
				</s-section>

				<pre>
					<code>{JSON.stringify(state.values, null, 2)}</code>
				</pre>
			</s-stack>
		</CustomizationsFormWrapper>
	);
}
