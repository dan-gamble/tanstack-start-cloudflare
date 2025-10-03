import { createFileRoute, createLink, type LinkComponent } from "@tanstack/react-router";
import * as React from "react";

export const Route = createFileRoute("/app/branding/")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<s-section heading="" padding="none">
			<BrandingHeading label="Colours" />

			<BrandingLink label="Global" to="/app/branding/colours/global" />
			{/*<BrandingLink label="Schemes" />*/}

			<BrandingHeading label="Call to actions" />

			<BrandingLink label="Buttons" to="/app/branding/call-to-actions/buttons" />

			<BrandingHeading label="Form controls" />

			<BrandingLink label="Checkboxes" to="/app/branding/form/checkboxes" />
			<BrandingLink label="Choice lists" to="/app/branding/form/choice-lists" />
			<BrandingLink label="Controls" to="/app/branding/form/controls" />
			<BrandingLink label="Dropdowns" to="/app/branding/form/dropdowns" />
			<BrandingLink label="Text fields" to="/app/branding/form/text-fields" />

			{/*<BrandingHeading label="Layout" />*/}

			{/*<BrandingLink label="Express checkout" />*/}
			{/*<BrandingLink label="Footer" />*/}
			{/*<BrandingLink label="Global" />*/}
			{/*<BrandingLink label="Header" />*/}
			{/*<BrandingLink label="Main" />*/}
			{/*<BrandingLink label="Order summary" />*/}

			<BrandingHeading label="Typography" />

			{/*<BrandingLink label="Fonts" />*/}
			{/*<BrandingLink label="Global" />*/}
			<BrandingLink label="Headings" to="/app/branding/typography/headings" />

			<BrandingHeading label="Other" />

			{/*<BrandingLink label="Buyer journey" />*/}
			{/*<BrandingLink label="Cart" />*/}
			<BrandingLink label="Corner radiuses" to="/app/branding/other/corner-radiuses" />
			{/*<BrandingLink label="Dividers" />*/}
			{/*<BrandingLink label="Favicon" />*/}
			{/*<BrandingLink label="Product thumbnails" />*/}
		</s-section>
	);
}

type BrandingHeadingProps = {
	label: string;
};

function BrandingHeading({ label }: BrandingHeadingProps) {
	return (
		<s-box padding="small base" background="subdued" borderWidth="none none base none">
			<s-heading>{label}</s-heading>
		</s-box>
	);
}

type BrandingLinkProps = JSX.IntrinsicElements["s-clickable"] & {
	label: string;
	hideBorder?: boolean;
};

const BasicLinkComponent = React.forwardRef<JSX.IntrinsicElements["s-clickable"], BrandingLinkProps>(
	({ label, hideBorder, ...props }, ref) => {
		return (
			<s-clickable
				inlineSize="100%"
				padding="base"
				type="button"
				borderWidth={hideBorder ? "none" : "none none base none"}
				/* @ts-ignore */
				ref={ref}
				{...props}
			>
				<s-stack direction="inline" justifyContent="space-between">
					<s-text>{label}</s-text>

					<s-icon type="chevron-right" />
				</s-stack>
			</s-clickable>
		);
	},
);

const BrandingLinkComponent = createLink(BasicLinkComponent);

const BrandingLink: LinkComponent<typeof BrandingLinkComponent> = (props) => {
	return <BrandingLinkComponent preload="intent" search={(prev) => prev} {...props} />;
};

// function BrandingLink ({ label, hideBorder = false }: BrandingLinkProps) {
//   return (
//     <s-clickable
//       inlineSize="100%"
//       padding="base"
//       type="button"
//       borderWidth={hideBorder ? "none" : "none none base none"}
//     >
//       <s-stack direction="inline" justifyContent="space-between">
//         <s-text>{label}</s-text>
//
//         <s-icon type="chevron-right" />
//       </s-stack>
//     </s-clickable>
//   );
// }
