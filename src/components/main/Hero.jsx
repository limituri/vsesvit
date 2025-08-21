import React from "react";
import s from "./hero.module.css"

function Hero(props) {
  return (
    <div className={s.heroContainer}>
      <div className={s.bg}>
      </div>
      <a href="#">
        <div className={s.learnMore}>
          <p>
            Дізнатись про вступ
          </p>
        </div>
      </a>
    </div>
  );
}

export default Hero;