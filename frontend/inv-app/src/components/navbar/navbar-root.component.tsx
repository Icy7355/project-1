import type { PropsWithChildren } from "react"

export const Root = ({children, ...props}: PropsWithChildren) => {
  return (
    <header className="flex sticky top-0 justify-between items-center border-b border-borderNormal px-4 h-16 bg-surfave z-20" {...props}>
      {children}
    </header>
  )
}