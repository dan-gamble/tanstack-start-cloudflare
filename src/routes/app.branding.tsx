import { composeGid, parseGid } from "@shopify/admin-graphql-api-utilities";
import { createFileRoute, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { z } from "zod";
import { BrandingProfileSelector } from "~/components/branding/profile-selector";
import { Page } from "~/components/page";
import { useGetCurrentSelectedProfileId } from "~/hooks/branding/use-get-current-profile-id";
import { getCheckoutProfiles, getCurrentCheckoutBranding } from "~/resources/checkout-branding/hooks.ts";
import {
	CheckoutBrandingQueryOptions,
	CheckoutProfilesQueryOptions,
} from "~/resources/checkout-branding/query-options.ts";

const AppBrandingSearchSchema = z.object({
	profile: z.number().catch(NaN).optional(),
});

export const Route = createFileRoute("/app/branding")({
	validateSearch: AppBrandingSearchSchema,
	component: RouteComponent,
	beforeLoad: () => {
		return {
			page: {
				breadcrumb: [],
				title: "Branding",
			},
		};
	},
	loaderDeps: ({ search: { profile } }) => ({ profile }),
	loader: async ({ context, deps }) => {
		const checkoutProfiles = await context.queryClient.ensureQueryData(CheckoutProfilesQueryOptions());

		const profile = deps.profile;

		const currentProfile =
			typeof profile === "undefined" || Number.isNaN(profile)
				? checkoutProfiles.find((p) => p.isPublished)
				: checkoutProfiles.find((p) => p.id === composeGid("CheckoutProfile", profile.toString()));

		if (typeof currentProfile === "undefined") throw new Error("Not found profile");

		await context.queryClient.ensureQueryData(
			CheckoutBrandingQueryOptions({
				checkoutProfileId: Number(parseGid(currentProfile.id)),
			}),
		);

		return {
			currentProfile,
		};
	},
});

function RouteComponent() {
	const currentProfileId = useGetCurrentSelectedProfileId();
	const { data: currentCheckoutBranding } = getCurrentCheckoutBranding({
		checkoutProfileId: currentProfileId.toNumber(),
	});

	return (
		<Page>
			<s-button type="button" slot="secondary-actions">
				Preview
			</s-button>

			<Outlet />

			<s-section slot="aside" heading="">
				<BrandingProfileSelector />
			</s-section>

			<pre>
				<code>{JSON.stringify(currentCheckoutBranding, null, 2)}</code>
			</pre>

			<s-section slot="aside" heading="More">
				More
			</s-section>
		</Page>
	);
}
