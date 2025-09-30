import { createFileRoute } from '@tanstack/react-router'
import { useState } from "react";

export const Route = createFileRoute('/app/branding-2')({
  component: RouteComponent,
})

function RouteComponent() {
  const [tab, setTab] = useState("color");

  console.log({ tab });

  const tabs: BrandingLinkProps[] = [
    {
      id: "color",
      icon: "color",
      label: "Colours",
      active: tab === "color",
      onClick (id) {
        setTab(id);
      }
    },
    {
      id: "buttons",
      icon: "button",
      label: "Buttons",
      active: tab === "buttons",
      onClick (id) {
        setTab(id);
      }
    },
  ]

  return (
    <s-page heading="Branding">
      <s-section heading="Colours"></s-section>
      <s-section heading="Fonts"></s-section>

      <s-box slot="aside">
        <s-box background="base" borderRadius="large" overflow="hidden" border="base">
          <s-box padding="base" background="subdued" borderWidth="none none base none">
            <s-stack direction="inline" gap="base" alignItems="center">
              <s-icon type="cart" />

              <s-stack gap="none">
                <s-heading>BAO App Dev</s-heading>
                <s-text color="subdued" tone="info" type="generic">myshopify.domain.com</s-text>
              </s-stack>
            </s-stack>
          </s-box>

          <s-box padding="base">
            <s-select label="Checkout profile">
              <s-option value="1">Profile 1</s-option>
              <s-option value="2">Profile 2</s-option>
            </s-select>
          </s-box>

          <s-stack direction="block" gap="small-500" paddingBlockEnd="small">
            {tabs.map(tab => (
              <BrandingLink key={tab.id} {...tab} />
            ))}
          </s-stack>
        </s-box>
      </s-box>
    </s-page>
  )
}

type BrandingLinkProps = {
  id: string;
  icon: JSX.IntrinsicElements["s-icon"]['type'];
  label: string;
  active?: boolean;
  onClick: (id: string) => void;
}

function BrandingLink ({ id, icon, label, active = false, onClick }: BrandingLinkProps) {
  return (
    <s-box padding="none base small-500 base">
      <s-clickable
        inlineSize="100%"
        padding="small-400 small-300"
        borderRadius="base"
        type="button"
        background={active ? "strong" : "base"}
        onClick={() => onClick(id)}
      >
        <s-stack direction="inline" gap="small-300">
          <s-icon type={icon} />

          <s-text type="strong">{label}</s-text>
        </s-stack>
      </s-clickable>
    </s-box>
  )
}
