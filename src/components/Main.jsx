import "../styles/App.css";

import { NavLink } from "react-router";

function Main() {
  return (
    <main className="main">
      <section className="main__section">
        <h1 className="main__h1">Hello! I'm Marc, a Catholic</h1>
      </section>
      <section className="main__section">
        <NavLink to="/web-dev">
          <p className="main__text">Full-Stack Software Engineer</p>
        </NavLink>
        <NavLink to="/seo">
          <p className="main__text">SEO Specialist</p>
        </NavLink>
        <NavLink to="/web-analytics">
          <p className="main__text">Web Analyst</p>
        </NavLink>
        <NavLink to="/social-media">
          <p className="main__text">Dabbler in Social Media</p>
        </NavLink>
        <h2 className="main__h2">
          I'm driven to create digital works fit for the human person.
        </h2>
      </section>
      <section className="main__section">
        <h2 className="main__h2">Featured Projects</h2>
        <h3 className="main__h3">Full-stack</h3>
        <NavLink to="/web-dev">
          <p className="main__text">CK Construction</p>
        </NavLink>
        <NavLink to="/web-dev">
          <p className="main__text">What to Wear</p>
        </NavLink>
        <h3 className="main__h3">SEO</h3>
        <NavLink to="/web-dev">
          <p className="main__text">SE SEO LinkedIn Campaign</p>
        </NavLink>
        <h3 className="main__h3">Web Analytics</h3>
        <NavLink to="/web-dev">
          <p className="main__text">GA3 to GA4</p>
        </NavLink>
        <h3 className="main__h3">Social Media</h3>
        <NavLink to="/web-dev">
          <p className="main__text">Tree Ordinance</p>
        </NavLink>
      </section>
    </main>
  );
}

export default Main;
