import { useStore } from "@tanstack/react-form";
import { createFileRoute } from "@tanstack/react-router";
import { BrandingCustomizationsSchema } from "~/components/branding/schema";
import { useBrandingForm } from "~/hooks/branding/use-branding-form";
import { useBrandingOptions } from "~/hooks/use-branding-options";

export const Route = createFileRoute("/app/branding/form/choice-lists")({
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
				title: "Choice lists",
			},
		};
	},
});

const Schema = BrandingCustomizationsSchema.pick({
	choiceList: true,
});

function RouteComponent() {
	const { customizationsForm, CustomizationsFormWrapper } = useBrandingForm(Schema);
	const state = useStore(customizationsForm.store, (s) => s);

	const { spacingKeywordOptions } = useBrandingOptions();

	return (
		<CustomizationsFormWrapper>
			<s-stack direction="block" gap="base">
				<s-section heading="">
					<customizationsForm.AppField name="choiceList.group.spacing">
						{(field) => {
							return <field.Select label="Spacing" nullifyBlankSelection options={spacingKeywordOptions} />;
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
