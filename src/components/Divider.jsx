import React from "react";
import s from "./divider.module.css";


function Divider(props) {
  return (
    <svg className={s.divider} xmlns="http://www.w3.org/2000/svg" width="342" height="3" viewBox="0 0 342 3" fill="none">
      <path d="M1 1.88568L341 1.88571" stroke="#6774AE" stroke-width="2" stroke-linecap="round"/>
    </svg>
  );
}

export default Divider;