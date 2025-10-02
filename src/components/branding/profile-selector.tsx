import { parseGid } from "@shopify/admin-graphql-api-utilities";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { useGetCurrentSelectedProfileId } from "~/hooks/branding/use-get-current-profile-id";
import { getCheckoutProfiles } from "~/resources/checkout-branding/hooks";

export const CHECKOUT_PROFILE_SEARCH_PARAM_KEY = "profile";

export function BrandingProfileSelector() {
	const location = useRouterState({ select: (s) => s.location });
	const isLoading = useRouterState({ select: (s) => s.isLoading });
	const navigate = useNavigate();
	const { profileOptions } = getCheckoutProfiles();

	const currentProfileValue = useGetCurrentSelectedProfileId();

	return (
		<s-select
			label="Checkout profile"
			disabled={isLoading}
			onChange={(e) => {
				navigate({
					to: location.pathname,
					search: (prev) => {
						return {
							...prev,
							[CHECKOUT_PROFILE_SEARCH_PARAM_KEY]: Number(parseGid(e.currentTarget.value)),
						};
					},
				});
			}}
		>
			{profileOptions.map((profile) => (
				<s-option key={profile.id} value={profile.id} selected={profile.id === currentProfileValue.toString()}>
					{profile.name}
				</s-option>
			))}
		</s-select>
	);
}
