import { parseGid } from "@shopify/admin-graphql-api-utilities";
import { useRouterState } from "@tanstack/react-router";
import { CHECKOUT_PROFILE_SEARCH_PARAM_KEY } from "~/components/branding/profile-selector";
import { getCheckoutProfiles } from "~/resources/checkout-branding/hooks";

class BrandingProfileId {
	private value: string;

	constructor(value: string) {
		this.value = value;
	}

	[Symbol.toPrimitive](hint: "string" | "number" | "default") {
		if (hint === "number") {
			return Number(this.value);
		}

		return this.value;
	}

	toString() {
		return this.value;
	}

	toNumber() {
		return Number(this.value);
	}
}

export function useGetCurrentSelectedProfileId() {
	const location = useRouterState({ select: (s) => s.location });
	const { publishedProfile } = getCheckoutProfiles();
	const currentProfileValue =
		new URLSearchParams(location.search as Record<string, string>).get(CHECKOUT_PROFILE_SEARCH_PARAM_KEY) ??
		parseGid(publishedProfile.id);

	return new BrandingProfileId(currentProfileValue);
}
