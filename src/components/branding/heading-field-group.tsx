import { z } from "zod";
import { HeadingLevelSchema } from "~/components/branding/schema.ts";
import { withFieldGroup } from "~/form/form.tsx";
import {
  CheckoutBrandingTypographyFont,
  CheckoutBrandingTypographyKerning, CheckoutBrandingTypographyLetterCase, CheckoutBrandingTypographySize,
  CheckoutBrandingTypographyWeight,
} from "~/integrations/shopify/types/admin.types.ts";
import { snakeToSentenceCase } from "~/utils/string.ts";

const defaultValues: z.infer<typeof HeadingLevelSchema> = {}

export const HeadingFieldGroup = withFieldGroup({
  defaultValues,
  props: {
    heading: "",
  },
  render ({ group, heading }) {
    return (
      <s-section heading={heading}>
        <s-grid gridTemplateColumns="repeat(2, 1fr)" gap="base">
          <s-grid-item gridColumn="span 2">
            <group.AppField name="font">
              {(field) => {
                return (
                  <field.Select
                    label="Font"
                    nullifyBlankSelection
                    options={[
                      { value: "", label: "" },
                      { value: CheckoutBrandingTypographyFont.Primary, label: "Primary" },
                      { value: CheckoutBrandingTypographyFont.Secondary, label: "Secondary" },
                    ]}
                  />
                )
              }}
            </group.AppField>
          </s-grid-item>

          <s-grid-item>
            <group.AppField name="kerning">
              {(field) => {
                return (
                  <field.Select
                    label="Kerning"
                    nullifyBlankSelection
                    options={[
                      { value: "", label: "" },
                      {
                        value: CheckoutBrandingTypographyKerning.Base,
                        label: snakeToSentenceCase(CheckoutBrandingTypographyKerning.Base),
                      },
                      {
                        value: CheckoutBrandingTypographyKerning.Loose,
                        label: snakeToSentenceCase(CheckoutBrandingTypographyKerning.Loose),
                      },
                      {
                        value: CheckoutBrandingTypographyKerning.ExtraLoose,
                        label: snakeToSentenceCase(CheckoutBrandingTypographyKerning.ExtraLoose),
                      },
                    ]}
                  />
                )
              }}
            </group.AppField>
          </s-grid-item>

          <s-grid-item>
            <group.AppField name="letterCase">
              {(field) => {
                return (
                  <field.Select
                    label="Letter case"
                    nullifyBlankSelection
                    options={[
                      { value: "", label: "" },
                      {
                        value: CheckoutBrandingTypographyLetterCase.None,
                        label: snakeToSentenceCase(CheckoutBrandingTypographyLetterCase.None),
                      },
                      {
                        value: CheckoutBrandingTypographyLetterCase.Lower,
                        label: snakeToSentenceCase(CheckoutBrandingTypographyLetterCase.Lower),
                      },
                      {
                        value: CheckoutBrandingTypographyLetterCase.Title,
                        label: snakeToSentenceCase(CheckoutBrandingTypographyLetterCase.Title),
                      },
                      {
                        value: CheckoutBrandingTypographyLetterCase.Upper,
                        label: snakeToSentenceCase(CheckoutBrandingTypographyLetterCase.Upper),
                      },
                    ]}
                  />
                )
              }}
            </group.AppField>
          </s-grid-item>

          <s-grid-item>
            <group.AppField name="size">
              {(field) => {
                return (
                  <field.Select
                    label="Size"
                    nullifyBlankSelection
                    options={[
                      { value: "", label: "" },
                      {
                        value: CheckoutBrandingTypographySize.Base,
                        label: snakeToSentenceCase(CheckoutBrandingTypographySize.Base),
                      },
                      {
                        value: CheckoutBrandingTypographySize.ExtraSmall,
                        label: snakeToSentenceCase(CheckoutBrandingTypographySize.ExtraSmall),
                      },
                      {
                        value: CheckoutBrandingTypographySize.Small,
                        label: snakeToSentenceCase(CheckoutBrandingTypographySize.Small),
                      },
                      {
                        value: CheckoutBrandingTypographySize.Medium,
                        label: snakeToSentenceCase(CheckoutBrandingTypographySize.Medium),
                      },
                      {
                        value: CheckoutBrandingTypographySize.Large,
                        label: snakeToSentenceCase(CheckoutBrandingTypographySize.Large),
                      },
                      {
                        value: CheckoutBrandingTypographySize.ExtraLarge,
                        label: snakeToSentenceCase(CheckoutBrandingTypographySize.ExtraLarge),
                      },
                      {
                        value: CheckoutBrandingTypographySize.ExtraExtraLarge,
                        label: snakeToSentenceCase(CheckoutBrandingTypographySize.ExtraExtraLarge),
                      },
                    ]}
                  />
                )
              }}
            </group.AppField>
          </s-grid-item>

          <s-grid-item>
            <group.AppField name="weight">
              {(field) => {
                return (
                  <field.Select
                    label="Weight"
                    nullifyBlankSelection
                    options={[
                      { value: "", label: "" },
                      {
                        value: CheckoutBrandingTypographyWeight.Base,
                        label: snakeToSentenceCase(CheckoutBrandingTypographyWeight.Base),
                      },
                      {
                        value: CheckoutBrandingTypographyWeight.Bold,
                        label: snakeToSentenceCase(CheckoutBrandingTypographyWeight.Bold),
                      },
                      {
                        value: CheckoutBrandingTypographyLetterCase.Title,
                        label: snakeToSentenceCase(CheckoutBrandingTypographyLetterCase.Title),
                      },
                      {
                        value: CheckoutBrandingTypographyLetterCase.Upper,
                        label: snakeToSentenceCase(CheckoutBrandingTypographyLetterCase.Upper),
                      },
                    ]}
                  />
                )
              }}
            </group.AppField>
          </s-grid-item>
        </s-grid>
      </s-section>
    )
  }
})
