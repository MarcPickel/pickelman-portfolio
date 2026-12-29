import "../styles/App.css";
import "../styles/Main.css";

import coding from "../assets/me-coding.jpeg";
import seo from "../assets/seo-link-sheet.png";
import analytics from "../assets/google-analytics.jpg";
import social from "../assets/city-social-media.png";

import { NavLink } from "react-router";

function Main() {
  return (
    <main className="main">
      <section className="main__section">
        <h1 className="main__h1">Hello! I'm Marc, a Catholic</h1>
      </section>
      <section className="main__section main__section_colonnade">
        <div className="main__container">
          <span className="main__text_row">
            <p className="main__dash">&mdash;</p>
            <NavLink to="/web-dev" className="link">
              <p className="main__text" id="1">
                Full-Stack Software Engineer
              </p>
            </NavLink>
          </span>
          <span className="main__text_row">
            <p className="main__dash">&mdash;</p>
            <NavLink to="/seo" className="link">
              <p className="main__text" id="2">
                SEO Specialist
              </p>
            </NavLink>
          </span>
          <span className="main__text_row">
            <p className="main__dash">&mdash;</p>
            <NavLink to="/web-analytics" className="link">
              <p className="main__text" id="3">
                Web Analyst
              </p>
            </NavLink>
          </span>
          <span className="main__text_row">
            <p className="main__dash">&mdash;</p>
            <NavLink to="/social-media" className="link">
              <p className="main__text" id="4">
                Dabbler in Social Media
              </p>
            </NavLink>
          </span>
        </div>
        <div className="main__container main__container_rel">
          <img className="main__image" id="1" src={coding} />
          <img className="main__image" id="2" src={seo} />
          <img className="main__image" id="3" src={analytics} />
          <img className="main__image" id="4" src={social} />
        </div>
      </section>
      <section className="main__section">
        <h2 className="main__h2">
          I'm driven to create digital works fit for the human person.
        </h2>
      </section>
      <section className="main__sectio">
        <h2 className="main__h2 main__h2_grand">Featured Projects</h2>
        <section className="main__section_colonnade">
          <div className="main__container">
            <h3 className="main__h3">Full-stack</h3>
            <span className="main__text_row">
              <p className="main__dash">&mdash;</p>
              <NavLink to="/web-dev" className="link">
                <p className="main__text">CK Construction</p>
              </NavLink>
            </span>
            <span className="main__text_row">
              <p className="main__dash">&mdash;</p>
              <NavLink to="/web-dev" className="link">
                <p className="main__text">What to Wear</p>
              </NavLink>
            </span>
            <h3 className="main__h3">SEO</h3>
            <span className="main__text_row">
              <p className="main__dash">&mdash;</p>
              <NavLink to="/web-dev" className="link">
                <p className="main__text">SE SEO LinkedIn Campaign</p>
              </NavLink>
            </span>
            <h3 className="main__h3">Web Analytics</h3>
            <span className="main__text_row">
              <p className="main__dash">&mdash;</p>
              <NavLink to="/web-dev" className="link">
                <p className="main__text">GA3 to GA4</p>
              </NavLink>
            </span>
            <h3 className="main__h3">Social Media</h3>
            <span className="main__text_row">
              <p className="main__dash">&mdash;</p>
              <NavLink to="/web-dev" className="link">
                <p className="main__text">Tree Ordinance</p>
              </NavLink>
            </span>
          </div>
          <div className="main__container main__container_rel">
            <img className="main__image" id="5" src={""} />
            <img className="main__image" id="6" src={""} />
            <img className="main__image" id="7" src={""} />
            <img className="main__image" id="8" src={""} />
          </div>
        </section>
      </section>
    </main>
  );
}

export default Main;
