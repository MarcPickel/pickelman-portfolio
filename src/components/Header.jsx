import "../styles/App.css";

import Nav from "./Nav.jsx";

import { NavLink } from "react-router";

function Header() {
  return (
    <header className="header">
      <NavLink to="/">
        <p className="header__logo">Marc Pickelman</p>
      </NavLink>
      <Nav />
    </header>
  );
}

export default Header;
