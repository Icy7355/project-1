import type { PropsWithChildren } from "react"

export const Root = ({children, ...props}: PropsWithChildren) => {
  return <header {...props}>{children}</header>
}