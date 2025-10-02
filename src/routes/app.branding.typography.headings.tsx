import { parseGid } from "@shopify/admin-graphql-api-utilities";
import { revalidateLogic, useStore } from "@tanstack/react-form";
import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute, useLoaderData } from "@tanstack/react-router";
import { z } from "zod";
import { HeadingFieldGroup } from "~/components/branding/heading-field-group.tsx";
import { CheckoutBrandingCustomizationsSchema } from "~/components/branding/schema.ts";
import { useAppForm } from "~/form/form.tsx";
import { useGetCurrentSelectedProfileId } from "~/hooks/branding/use-get-current-profile-id";

import { updateCheckoutBranding } from "~/resources/checkout-branding/functions.ts";
import { getCurrentCheckoutBranding } from "~/resources/checkout-branding/hooks.ts";
import { CheckoutBrandingQueryOptions } from "~/resources/checkout-branding/query-options";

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
	const queryClient = useQueryClient();
	const currentProfileId = useGetCurrentSelectedProfileId();

	const { data: currentCheckoutBranding } = getCurrentCheckoutBranding({
		checkoutProfileId: currentProfileId.toNumber(),
	});

	const form = useAppForm({
		defaultValues: currentCheckoutBranding.customizations as z.infer<typeof Schema>,
		validators: {
			onDynamic: Schema,
		},
		validationLogic: revalidateLogic({
			mode: "submit",
			modeAfterSubmission: "change",
		}),
		onSubmit: async ({ value }) => {
			const something = await updateCheckoutBranding({
				data: {
					customizations: value,
				},
			});

			queryClient.setQueryData(
				CheckoutBrandingQueryOptions({
					checkoutProfileId: currentProfileId.toNumber(),
				}).queryKey,
				(old) => ({
					...old,
					customizations: something.customizations,
				}),
			);

			form.reset(form.state.values);
		},
	});

	const state = useStore(form.store, (s) => s);

	return (
		<form
			onSubmit={async (e) => {
				e.preventDefault();

				await form.handleSubmit();
			}}
		>
			<form.AppForm>
				<form.SaveBar />

				<s-stack direction="block" gap="base">
					<HeadingFieldGroup form={form} fields="headingLevel1.typography" heading="Level 1" />
					<HeadingFieldGroup form={form} fields="headingLevel2.typography" heading="Level 2" />
					<HeadingFieldGroup form={form} fields="headingLevel3.typography" heading="Level 3" />

					<pre>
						<code>{JSON.stringify(state.values, null, 2)}</code>
					</pre>
				</s-stack>

				<button type="submit">Submit</button>
			</form.AppForm>
		</form>
	);
}
