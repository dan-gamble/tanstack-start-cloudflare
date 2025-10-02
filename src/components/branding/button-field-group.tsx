import { z } from "zod";
import { BrandingButtonSchema } from "~/components/branding/schema.ts";
import { withFieldGroup } from "~/form/form.tsx";
import { useBrandingOptions } from "~/hooks/use-branding-options";
import { CheckoutBrandingBackgroundStyle } from "~/integrations/shopify/types/admin.types.ts";
import { TypographyFieldGroup } from "./typography-field-group";

const defaultValues: z.infer<typeof BrandingButtonSchema> = {};

export const ButtonFieldGroup = withFieldGroup({
	defaultValues,
	props: {
		heading: "",
	},
	render({ group, heading }) {
		const { borderOptions, cornerRadiusOptions, spacingOptions } = useBrandingOptions();

		return (
			<s-stack gap="base">
				<s-heading>{heading}</s-heading>

				<s-grid gridTemplateColumns="repeat(2, 1fr)" gap="base">
					<s-grid-item>
						<group.AppField name="background">
							{(field) => {
								return (
									<field.Select
										label="Background"
										nullifyBlankSelection
										options={[
											{ value: "", label: "" },
											{ value: CheckoutBrandingBackgroundStyle.None, label: "None" },
											{ value: CheckoutBrandingBackgroundStyle.Solid, label: "Solid" },
										]}
									/>
								);
							}}
						</group.AppField>
					</s-grid-item>

					<s-grid-item>
						<group.AppField name="border">
							{(field) => {
								return <field.Select label="Border" nullifyBlankSelection options={borderOptions} />;
							}}
						</group.AppField>
					</s-grid-item>

					<s-grid-item>
						<group.AppField name="blockPadding">
							{(field) => {
								return <field.Select label="Vertical spacing" nullifyBlankSelection options={spacingOptions} />;
							}}
						</group.AppField>
					</s-grid-item>

					<s-grid-item>
						<group.AppField name="inlinePadding">
							{(field) => {
								return <field.Select label="Horizontal spacing" nullifyBlankSelection options={spacingOptions} />;
							}}
						</group.AppField>
					</s-grid-item>

					<s-grid-item>
						<group.AppField name="cornerRadius">
							{(field) => {
								return <field.Select label="Corner radius" nullifyBlankSelection options={cornerRadiusOptions} />;
							}}
						</group.AppField>
					</s-grid-item>
				</s-grid>
			</s-stack>
		);
	},
});
