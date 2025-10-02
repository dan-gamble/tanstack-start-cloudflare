import { revalidateLogic } from "@tanstack/react-form";
import { useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { CheckoutBrandingQueryOptions } from "~/resources/checkout-branding/query-options";
import { getCurrentCheckoutBranding } from "~/resources/checkout-branding/hooks";
import { updateCheckoutBranding } from "~/resources/checkout-branding/functions";
import { useAppForm } from "~/form/form";
import { useGetCurrentSelectedProfileId } from "./use-get-current-profile-id";
import type { PropsWithChildren } from "react";

export function useBrandingForm<TFormData>(schema: z.ZodType<TFormData, TFormData>) {
	const queryClient = useQueryClient();
	const currentProfileId = useGetCurrentSelectedProfileId();

	const { data: currentCheckoutBranding } = getCurrentCheckoutBranding({
		checkoutProfileId: currentProfileId.toNumber(),
	});

	const keys = (schema as z.ZodObject).keyof().options;
	const defaultValues = Object.fromEntries(
		Object.entries(currentCheckoutBranding?.customizations ?? {}).filter(([key]) => keys.includes(key)),
	);

	const form = useAppForm({
		defaultValues: defaultValues as TFormData,
		validators: {
			onDynamic: schema,
		},
		validationLogic: revalidateLogic({
			mode: "submit",
			modeAfterSubmission: "change",
		}),
		onSubmit: async ({ value }) => {
			const brandingData = await updateCheckoutBranding({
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
					customizations: brandingData.customizations,
				}),
			);

			form.reset(form.state.values);
		},
	});

	const FormWrapper = ({ children }: PropsWithChildren) => (
		<form
			onSubmit={async (e) => {
				e.preventDefault();

				await form.handleSubmit();
			}}
		>
			<form.AppForm>
				<form.SaveBar />

				{children}
			</form.AppForm>
		</form>
	);

	return {
		form,
		FormWrapper,
	};
}
