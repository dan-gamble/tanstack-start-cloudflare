import { z } from "zod";
import {
	CheckoutBrandingBackgroundStyle,
	CheckoutBrandingCornerRadius,
	CheckoutBrandingSimpleBorder,
	CheckoutBrandingSpacing,
	CheckoutBrandingTypographyFont,
	CheckoutBrandingTypographyKerning,
	CheckoutBrandingTypographyLetterCase,
	CheckoutBrandingTypographySize,
	CheckoutBrandingTypographyWeight,
} from "~/integrations/shopify/types/admin.types.ts";

export const TypographySchema = z.object({
	font: z.enum(CheckoutBrandingTypographyFont).nullish(),
	kerning: z.enum(CheckoutBrandingTypographyKerning).nullish(),
	letterCase: z.enum(CheckoutBrandingTypographyLetterCase).nullish(),
	size: z.enum(CheckoutBrandingTypographySize).nullish(),
	weight: z.enum(CheckoutBrandingTypographyWeight).nullish(),
});

export const ButtonSchema = z.object({
	background: z.enum(CheckoutBrandingBackgroundStyle).nullish(),
	blockPadding: z.enum(CheckoutBrandingSpacing).nullish(),
	border: z.enum(CheckoutBrandingSimpleBorder).nullish(),
	cornerRadius: z.enum(CheckoutBrandingCornerRadius).nullish(),
	inlinePadding: z.enum(CheckoutBrandingSpacing).nullish(),
	typography: TypographySchema.nullish(),
});

export const CheckoutBrandingCustomizationsSchema = z.object({
	headingLevel1: z
		.object({
			typography: TypographySchema.nullish(),
		})
		.nullish(),
	headingLevel2: z
		.object({
			typography: TypographySchema.nullish(),
		})
		.nullish(),
	headingLevel3: z
		.object({
			typography: TypographySchema.nullish(),
		})
		.nullish(),
	primaryButton: ButtonSchema.nullish(),
	secondaryButton: ButtonSchema.nullish(),
});

export const CheckoutBrandingDesignSystemSchema = z.object({});

export const CheckoutBrandingSchema = z.object({
	customizations: CheckoutBrandingCustomizationsSchema.nullish(),
	designSystem: CheckoutBrandingDesignSystemSchema.nullish(),
});
