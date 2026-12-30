import "../styles/App.css";

import { NavLink } from "react-router";

import Nav from "../components/Nav";

import mail from "../assets/mail-icon.svg";
import phone from "../assets/phone-icon.svg";

import github from "../assets/Github.svg";
import linkedin from "../assets/Linkedin.svg";
import facebook from "../assets/Facebook.svg";
import instagram from "../assets/Instagram.svg";
import youtube from "../assets/Youtube.svg";

import { GiPopeCrown } from "react-icons/gi";

function Footer() {
  return (
    <footer className="footer">
      <NavLink to="/" className="link">
        <p className="footer__logo">Marc Pickelman</p>
      </NavLink>
      <div className="footer__row">
        <img className="footer__contact-icon" src={mail} />
        <a className="footer__link link" href="">
          pickelmantech@gmail.com
        </a>
      </div>
      <div className="footer__row">
        <img className="footer__contact-icon" src={phone} />
        <a className="footer__link link" href="">
          906-322-8501
        </a>
      </div>
      <div className="footer__social-container">
        <a href="" className="link">
          <img className="footer__social-icon" src={github} />
        </a>
        <a href="" className="link">
          <img className="footer__social-icon" src={linkedin} />
        </a>
        <a href="" className="link">
          <img className="footer__social-icon" src={facebook} />
        </a>
        <a href="" className="link">
          <img className="footer__social-icon" src={instagram} />
        </a>
        <a href="" className="link">
          <img className="footer__social-icon" src={youtube} />
        </a>
      </div>
      <Nav />
      <div className="footer__column">
        <GiPopeCrown className="footer__icon" id="pope" />
        <a className="footer__link link" href="">
          <p className="footer__text" id="encyclical">
            Magnifica Humanitas
          </p>
        </a>
      </div>
      <p className="footer__copyright">2026 Copyright Marc Pickelman</p>
    </footer>
  );
}

export default Footer;
