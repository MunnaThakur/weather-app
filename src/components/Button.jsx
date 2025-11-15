import React from "react";
// import style from "../weatherStyles/Button.module.css";

const Button = (props) => {
  return (
    <>
      <button onClick={props.onClick}>
        {props.value}
      </button>
    </>
  );
}
export default Button;

// className={style.btn}