import { revalidateLogic, useStore } from "@tanstack/react-form";
import { createFileRoute } from '@tanstack/react-router'
import { z } from "zod";
import { HeadingFieldGroup } from "~/components/branding/heading-field-group.tsx";
import { CheckoutBrandingCustomizationsSchema } from "~/components/branding/schema.ts";
import { useAppForm } from "~/form/form.tsx";
import { updateCheckoutBranding } from "~/integrations/shopify/functions.ts";

export const Route = createFileRoute('/app/branding/typography/headings')({
  component: RouteComponent,
  beforeLoad: () => {
    return {
      page: {
        breadcrumb: [
          {
            label: "Branding",
            href: "/app/branding",
          },
        ],
        title: "Headings",
      },
    };
  }
})

const Schema = CheckoutBrandingCustomizationsSchema.pick({
  headingLevel1: true,
  headingLevel2: true,
  headingLevel3: true,
})

function RouteComponent() {
  const form = useAppForm({
    defaultValues: {} as z.infer<typeof Schema>,
    validators: {
      onDynamic: Schema,
    },
    validationLogic: revalidateLogic({
      mode: "submit",
      modeAfterSubmission: "change",
    }),
    onSubmit: async ({ value }) => {
      console.log({ value });

      await updateCheckoutBranding({
        data: {
          customizations: value,
        }
      })
    }
  })

  const state = useStore(form.store, s => s)

  return (
    <form onSubmit={async e => {
      e.preventDefault()

      await form.handleSubmit()
    }}>
      <form.AppForm>
        <form.SaveBar />

        <s-stack direction="block" gap="base">
          <HeadingFieldGroup form={form} fields="headingLevel1.typography" heading="Level 1" />
          <HeadingFieldGroup form={form} fields="headingLevel2.typography" heading="Level 2" />
          <HeadingFieldGroup form={form} fields="headingLevel3.typography" heading="Level 3" />

          <pre>
            <code>
              {JSON.stringify(state.values, null, 2)}
            </code>
          </pre>
        </s-stack>
      </form.AppForm>
    </form>
  )
}
