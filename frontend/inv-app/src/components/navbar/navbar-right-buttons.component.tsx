import type { PropsWithChildren } from "react";

export const RightButtons = ({children}: PropsWithChildren) => {
  return (
    <div className="flex items-center">
      {children}
    </div>
  )
}