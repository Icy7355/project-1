import type { PropsWithChildren } from "react";
import type { NavbarLogoProps } from "./navbar.types";

export const Logo = ({icon, alt, children, ...props}: PropsWithChildren<NavbarLogoProps>) => {
  return <img src={icon} alt={alt} className="h-10 w-10" {...props}/>
}