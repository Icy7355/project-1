import type { PropsWithChildren } from "react";
import { Typography } from "../theme/TypographyCVA"

export const Title = ({children, ...props}: PropsWithChildren) => {
  return (
    <Typography intent="title03" className="px-2 flex-grow" {...props}>
      {children}
    </Typography>
  )    
}