import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { fetchCheckoutBranding, FetchCheckoutBrandingSchema, fetchCheckoutProfiles } from "./functions";

export const CheckoutBrandingQueryOptions = (data: z.input<typeof FetchCheckoutBrandingSchema>) =>
	queryOptions({
		queryKey: ["checkoutBranding", data.checkoutProfileId],
		queryFn: () => fetchCheckoutBranding({ data }),
	});

export const CheckoutProfilesQueryOptions = () =>
	queryOptions({
		queryKey: ["checkoutProfiles"],
		queryFn: () => fetchCheckoutProfiles(),
	});
