import * as Navbar from "../../components/navbar";
import {NewInvoiceButton} from "../buttons/new-invoice-button";
import type { NavbarProps } from "./navbar.types";

const defaultTitle = 'SAMPLE APP TITLE';

export const AppNavbar = ({title = defaultTitle, logo = "dtre"}: NavbarProps) => {
  return (
    <Navbar.Root>
      <a>
        <Navbar.Logo  icon={logo} alt={logo}/>
        <Navbar.Title>
          {title}
        </Navbar.Title>
      </a>
      <Navbar.RightButtons>
        <NewInvoiceButton />
      </Navbar.RightButtons>
    </Navbar.Root>
  )
}
