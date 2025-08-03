import { Button, Navbar as Nav, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <Nav className="fixed top-0 right-0 left-0 shadow-gray-200 shadow-md">
      <NavbarBrand href="/">
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">To do App</span>
      </NavbarBrand>
      <div className="flex md:order-2 gap-2">
        <Button as={Link} to={"/login"}>
          Login
        </Button>
        <Button as={Link} to={"/register"}>
          Register
        </Button>
        <NavbarToggle />
      </div>
      <NavbarCollapse>
        <NavbarLink href="#" active>
          Home
        </NavbarLink>
        <NavbarLink href="#">About</NavbarLink>
        <NavbarLink href="#">Services</NavbarLink>
        <NavbarLink href="#">Pricing</NavbarLink>
        <NavbarLink href="#">Contact</NavbarLink>
      </NavbarCollapse>
    </Nav>
  );
}
