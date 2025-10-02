import { useMatches, useRouterState, useSearch } from "@tanstack/react-router";
import type { PropsWithChildren } from "react";

export function Page ({ children }: PropsWithChildren) {
  const router = useRouterState({ select: s => s.location });
  const matches = useMatches();
  const match = matches.find(match => match.pathname === router.pathname)

  const heading = match?.context?.page?.title ?? ""

  const search = useSearch({
    strict: false,
  })
  // @ts-ignore
  const searchParams = new URLSearchParams(search)

  return (
    <s-page heading={heading}>
      {typeof match !== "undefined" && (match.context?.page?.breadcrumb?.length ?? 0) > 0 && (
        <>
          {match.context?.page?.breadcrumb?.map(breadcrumb => {
            const href = searchParams.size > 0
              ? `${breadcrumb.href}?${searchParams.toString()}`
              : breadcrumb.href

            return (
              <s-button
                key={breadcrumb.href}
                slot="breadcrumb-actions"
                href={href}
              >
                {breadcrumb.label}
              </s-button>
            )
          })}
        </>
      )}

      {children}
    </s-page>
  )
}
