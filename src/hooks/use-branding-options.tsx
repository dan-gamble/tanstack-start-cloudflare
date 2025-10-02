import {
	CheckoutBrandingColorSelection,
	CheckoutBrandingCornerRadius,
	CheckoutBrandingLabelPosition,
	CheckoutBrandingSimpleBorder,
	CheckoutBrandingSpacing,
	CheckoutBrandingSpacingKeyword,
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

	const colorSelectionOptions: Option[] = [
		blankLabel,
		{
			label: snakeToSentenceCase(CheckoutBrandingColorSelection.Transparent),
			value: CheckoutBrandingColorSelection.Transparent,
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

	const labelPositionOptions: Option[] = [
		blankLabel,
		{
			label: snakeToSentenceCase(CheckoutBrandingLabelPosition.Inside),
			value: CheckoutBrandingLabelPosition.Inside,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingLabelPosition.Outside),
			value: CheckoutBrandingLabelPosition.Outside,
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

	const spacingKeywordOptions: Option[] = [
		blankLabel,
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacingKeyword.None),
			value: CheckoutBrandingSpacingKeyword.None,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacingKeyword.Small),
			value: CheckoutBrandingSpacingKeyword.Small,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacingKeyword.Small_100),
			value: CheckoutBrandingSpacingKeyword.Small_100,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacingKeyword.Small_200),
			value: CheckoutBrandingSpacingKeyword.Small_200,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacingKeyword.Small_300),
			value: CheckoutBrandingSpacingKeyword.Small_300,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacingKeyword.Small_400),
			value: CheckoutBrandingSpacingKeyword.Small_400,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacingKeyword.Small_500),
			value: CheckoutBrandingSpacingKeyword.Small_500,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacingKeyword.Base),
			value: CheckoutBrandingSpacingKeyword.Base,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacingKeyword.Large),
			value: CheckoutBrandingSpacingKeyword.Large,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacingKeyword.Large_100),
			value: CheckoutBrandingSpacingKeyword.Large_100,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacingKeyword.Large_200),
			value: CheckoutBrandingSpacingKeyword.Large_200,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacingKeyword.Large_300),
			value: CheckoutBrandingSpacingKeyword.Large_300,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacingKeyword.Large_400),
			value: CheckoutBrandingSpacingKeyword.Large_400,
		},
		{
			label: snakeToSentenceCase(CheckoutBrandingSpacingKeyword.Large_500),
			value: CheckoutBrandingSpacingKeyword.Large_500,
		},
	];

	return {
		borderOptions,
		colorSelectionOptions,
		cornerRadiusOptions,
		labelPositionOptions,
		spacingOptions,
		spacingKeywordOptions,
	};
}
