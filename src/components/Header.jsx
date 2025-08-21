import React from "react";
import s from "./header.module.css";
import logo from "./../img/image5.png"

function Header(props) {
  return (
    <header>
      <div className={s.logoContainer}>
        <a href="#">
          <img src={logo} alt="logo" />
          <p>СШ №118 "ВСЕСВІТ"</p>
        </a>
      </div>
      <button className={s.burgerMenu}>
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="23" viewBox="0 0 32 23" fill="none">
          <line x1="1.5" y1="1.5" x2="30.5" y2="1.5" stroke="#152FA1" stroke-width="3" stroke-linecap="round"/>
          <line x1="1.5" y1="11.5" x2="30.5" y2="11.5" stroke="#152FA1" stroke-width="3" stroke-linecap="round"/>
          <line x1="1.5" y1="21.5" x2="30.5" y2="21.5" stroke="#152FA1" stroke-width="3" stroke-linecap="round"/>
        </svg>
      </button>
    </header>
  );
}

export default Header;
