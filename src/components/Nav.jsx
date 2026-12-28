import "../styles/App.css";

//import { useState } from "react";
import { NavLink } from "react-router";

function Nav() {
  {
    /* const [isActive, setIsActive] = useState(false);

  const handleClick = () => {
    if (isActive === true) {
      return null;
    }
    if (isActive === false) {
      setIsActive(true);
    }
  };
  */
  }

  return (
    <nav className="nav">
      <NavLink to="/">
        <button className="nav__button nav__button_active" type="button">
          Home
        </button>
      </NavLink>
      <NavLink to="/full-stack">
        <button className="nav__button" type="button">
          Full-stack
        </button>
      </NavLink>
      <NavLink to="/seo">
        <button className="nav__button" type="button">
          SEO
        </button>
      </NavLink>
      <NavLink to="/web-analytics">
        <button className="nav__button" type="button">
          Web Analytics
        </button>
      </NavLink>
      <NavLink to="/social-media">
        <button className="nav__button" type="button">
          Social Media
        </button>
      </NavLink>
    </nav>
  );
}

export default Nav;
