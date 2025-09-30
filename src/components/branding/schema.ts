import { z } from "zod";
import {
  CheckoutBrandingTypographyFont,
  CheckoutBrandingTypographyKerning,
  CheckoutBrandingTypographyLetterCase,
  CheckoutBrandingTypographySize,
  CheckoutBrandingTypographyWeight,
} from "~/integrations/shopify/types/admin.types.ts";

export const HeadingLevelSchema = z.object({
  font: z.enum(CheckoutBrandingTypographyFont).nullish(),
  kerning: z.enum(CheckoutBrandingTypographyKerning).nullish(),
  letterCase: z.enum(CheckoutBrandingTypographyLetterCase).nullish(),
  size: z.enum(CheckoutBrandingTypographySize).nullish(),
  weight: z.enum(CheckoutBrandingTypographyWeight).nullish(),
});

export const CheckoutBrandingCustomizationsSchema = z.object({
  headingLevel1: z.object({
    typography: HeadingLevelSchema.nullish(),
  }).nullish(),
  headingLevel2: z.object({
    typography: HeadingLevelSchema.nullish(),
  }).nullish(),
  headingLevel3: z.object({
    typography: HeadingLevelSchema.nullish(),
  }).nullish(),
})

export const CheckoutBrandingDesignSystemSchema = z.object({})

export const CheckoutBrandingSchema = z.object({
  customizations: CheckoutBrandingCustomizationsSchema.nullish(),
  designSystem: CheckoutBrandingDesignSystemSchema.nullish(),
})
