import * as Navbar from "../../components/navbar";
import { DarkToggleButton } from "../buttons/dark-toggle-button";
import {NewInvoiceButton} from "../buttons/new-invoice-button";
import type { NavbarProps } from "./navbar.types";

const defaultTitle = 'SAMPLE APP TITLE';

export const AppNavbar = ({title = defaultTitle, logo = "dtre"}: NavbarProps) => {
  return (
    <Navbar.Root>
      <a href="/" className="flex space-x-2.5 items-center">
        <Navbar.Logo  icon={logo} alt={logo}/>
        <Navbar.Title>
          {title}
        </Navbar.Title>
      </a>
      <Navbar.RightButtons>
        <NewInvoiceButton />
        <DarkToggleButton />
      </Navbar.RightButtons>
    </Navbar.Root>
  )
}
