import "../styles/App.css";

import Nav from "../components/Nav";

import { GiPopeCrown } from "react-icons/gi";

function Footer() {
  return (
    <footer className="footer">
      <p className="footer__logo">Marc Pickelman</p>
      <a className="footer__link" href="">
        <img className="footer__contact-icon" />
        pickelmantech@gmail.com
      </a>
      <a className="footer__link" href="">
        <img className="footer__contact-icon" />
        906-322-8501
      </a>
      <div className="footer__social-container">
        <img className="footer__social-icon" />
        <img className="footer__social-icon" />
        <img className="footer__social-icon" />
        <img className="footer__social-icon" />
        <img className="footer__social-icon" />
      </div>
      <Nav />
      <div className="footer__column">
        <a className="footer__link" href="">
          <GiPopeCrown />
          <p className="footer__text">Magnifica Humanitas</p>
        </a>
      </div>
      <p className="footer__copyright">2026 Copyright Marc Pickelman</p>
    </footer>
  );
}

export default Footer;
