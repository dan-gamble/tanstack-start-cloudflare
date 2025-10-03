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
	const customizationsDefaultValues = Object.fromEntries(
		Object.entries(currentCheckoutBranding?.customizations ?? {}).filter(([key]) => keys.includes(key)),
	);
	const designSystemDefaultValues = Object.fromEntries(
		Object.entries(currentCheckoutBranding?.designSystem ?? {}).filter(([key]) => keys.includes(key)),
	);

	const customizationsForm = useAppForm({
		defaultValues: customizationsDefaultValues as TFormData,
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
        brandingData,
			);

			customizationsForm.reset(customizationsForm.state.values);
		},
	});
	const designSystemForm = useAppForm({
		defaultValues: designSystemDefaultValues as TFormData,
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
          designSystem: value,
				},
			});

			queryClient.setQueryData(
				CheckoutBrandingQueryOptions({
					checkoutProfileId: currentProfileId.toNumber(),
				}).queryKey,
        brandingData,
			);

			designSystemForm.reset(designSystemForm.state.values);
		},
	});

	const CustomizationsFormWrapper = ({ children }: PropsWithChildren) => (
		<form
			onSubmit={async (e) => {
				e.preventDefault();

				await customizationsForm.handleSubmit();
			}}
		>
			<customizationsForm.AppForm>
				<customizationsForm.SaveBar />

				{children}
			</customizationsForm.AppForm>
		</form>
	);

	const DesignSystemFormWrapper = ({ children }: PropsWithChildren) => (
		<form
			onSubmit={async (e) => {
				e.preventDefault();

				await designSystemForm.handleSubmit();
			}}
		>
			<designSystemForm.AppForm>
				<designSystemForm.SaveBar />

				{children}
			</designSystemForm.AppForm>
		</form>
	);

	return {
		customizationsForm,
		CustomizationsFormWrapper,
		designSystemForm,
		DesignSystemFormWrapper,
	};
}
