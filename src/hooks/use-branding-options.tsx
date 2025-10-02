import {
	CheckoutBrandingCornerRadius,
	CheckoutBrandingSimpleBorder,
	CheckoutBrandingSpacing,
} from "~/integrations/shopify/types/admin.types";
import { snakeToSentenceCase } from "~/utils/string";

type Option = {
	label: string;
	value: string;
};
export function useBrandingOptions() {
	const blankLabel: Option = {
		label: "",
		value: "",
	};

	const borderOptions: Option[] = [
		blankLabel,
		{
			label: snakeToSentenceCase(CheckoutBrandingSimpleBorder.None),
			value: CheckoutBrandingSimpleBorder.None,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingSimpleBorder.Full),
			value: CheckoutBrandingSimpleBorder.Full,
		},
	];

	const cornerRadiusOptions: Option[] = [
		blankLabel,
		{
			label: snakeToSentenceCase(CheckoutBrandingCornerRadius.None),
			value: CheckoutBrandingCornerRadius.None,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingCornerRadius.Small),
			value: CheckoutBrandingCornerRadius.Small,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingCornerRadius.Base),
			value: CheckoutBrandingCornerRadius.Base,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingCornerRadius.Large),
			value: CheckoutBrandingCornerRadius.Large,
		},
	];

	const spacingOptions: Option[] = [
		blankLabel,
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacing.None),
			value: CheckoutBrandingSpacing.None,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacing.ExtraTight),
			value: CheckoutBrandingSpacing.ExtraTight,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacing.Tight),
			value: CheckoutBrandingSpacing.Tight,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacing.Base),
			value: CheckoutBrandingSpacing.Base,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacing.Loose),
			value: CheckoutBrandingSpacing.Loose,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacing.ExtraLoose),
			value: CheckoutBrandingSpacing.ExtraLoose,
		},
	];

	return {
		borderOptions,
		cornerRadiusOptions,
		spacingOptions,
	};
}
