import { z } from "zod";
import {
	CheckoutBrandingBackgroundStyle,
	CheckoutBrandingBorder,
	CheckoutBrandingColorSelection,
	CheckoutBrandingCornerRadius,
	CheckoutBrandingLabelPosition,
	CheckoutBrandingSimpleBorder,
	CheckoutBrandingSpacing,
	CheckoutBrandingSpacingKeyword,
	CheckoutBrandingTypographyFont,
	CheckoutBrandingTypographyKerning,
	CheckoutBrandingTypographyLetterCase,
	CheckoutBrandingTypographySize,
	CheckoutBrandingTypographyWeight,
} from "~/integrations/shopify/types/admin.types.ts";

export const BrandingBorderSchema = z.enum(CheckoutBrandingBorder);
export const BrandingColorSelectionSchema = z.enum(CheckoutBrandingColorSelection);
export const BrandingCornerRadiusSchema = z.enum(CheckoutBrandingCornerRadius);
export const BrandingLabelPositionSchema = z.enum(CheckoutBrandingLabelPosition);
export const BrandingSimpleBorderSchema = z.enum(CheckoutBrandingSimpleBorder);
export const BrandingSpacingKeywordSchema = z.enum(CheckoutBrandingSpacingKeyword);
export const BrandingSpacingSchema = z.enum(CheckoutBrandingSpacing);

export const BrandingTypographySchema = z.object({
	font: z.enum(CheckoutBrandingTypographyFont).nullish(),
	kerning: z.enum(CheckoutBrandingTypographyKerning).nullish(),
	letterCase: z.enum(CheckoutBrandingTypographyLetterCase).nullish(),
	size: z.enum(CheckoutBrandingTypographySize).nullish(),
	weight: z.enum(CheckoutBrandingTypographyWeight).nullish(),
});

export const BrandingButtonSchema = z.object({
	background: z.enum(CheckoutBrandingBackgroundStyle).nullish(),
	blockPadding: BrandingSpacingSchema.nullish(),
	border: BrandingSimpleBorderSchema.nullish(),
	cornerRadius: BrandingCornerRadiusSchema.nullish(),
	inlinePadding: BrandingSpacingSchema.nullish(),
	typography: BrandingTypographySchema.nullish(),
});

export const BrandingCustomizationsSchema = z.object({
	checkbox: z
		.object({
			cornerRadius: BrandingCornerRadiusSchema.nullish(),
		})
		.nullish(),
	choiceList: z
		.object({
			group: z.object({
				spacing: BrandingSpacingKeywordSchema.nullish(),
			}),
		})
		.nullish(),
	control: z
		.object({
			border: BrandingSimpleBorderSchema.nullish(),
			color: BrandingColorSelectionSchema.nullish(),
			cornerRadius: BrandingCornerRadiusSchema.nullish(),
			labelPosition: BrandingLabelPositionSchema.nullish(),
		})
		.nullish(),
	headingLevel1: z
		.object({
			typography: BrandingTypographySchema.nullish(),
		})
		.nullish(),
	headingLevel2: z
		.object({
			typography: BrandingTypographySchema.nullish(),
		})
		.nullish(),
	headingLevel3: z
		.object({
			typography: BrandingTypographySchema.nullish(),
		})
		.nullish(),
	primaryButton: BrandingButtonSchema.nullish(),
	secondaryButton: BrandingButtonSchema.nullish(),
	select: z
		.object({
			border: BrandingBorderSchema.nullish(),
			typography: BrandingTypographySchema.nullish(),
		})
		.nullish(),
	textField: z
		.object({
			border: BrandingBorderSchema.nullish(),
			typography: BrandingTypographySchema.nullish(),
		})
		.nullish(),
});

export const BrandingDesignSystemSchema = z.object({
  cornerRadius: z.object({
    base: z.coerce.number(),
    small: z.coerce.number(),
    large: z.coerce.number(),
  }).nullish(),
});

export const CheckoutBrandingSchema = z.object({
	customizations: BrandingCustomizationsSchema.nullish(),
	designSystem: BrandingDesignSystemSchema.nullish(),
});
