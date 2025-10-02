import { useSuspenseQuery } from "@tanstack/react-query";
import { z } from "zod";
import { FetchCheckoutBrandingSchema } from "~/resources/checkout-branding/functions.ts";
import {
	CheckoutBrandingQueryOptions,
	CheckoutProfilesQueryOptions,
} from "~/resources/checkout-branding/query-options.ts";

export function getCheckoutProfiles() {
	const profiles = useSuspenseQuery(CheckoutProfilesQueryOptions());

	const publishedProfile = profiles.data.find((profile) => profile.isPublished);
	if (!publishedProfile) throw new Error("For some reason we're unable to find a published profile");

	const profileOptions = [publishedProfile, ...profiles.data.filter((profile) => profile.id !== publishedProfile.id)];

	return {
		profileOptions,
		profiles,
		publishedProfile,
	};
}

export function getCurrentCheckoutBranding(data: z.input<typeof FetchCheckoutBrandingSchema>) {
	return useSuspenseQuery(CheckoutBrandingQueryOptions(data));
}
