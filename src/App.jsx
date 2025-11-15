// import { useState } from "react";
// import styles from "./App.module.css";
// import ButtonContainer from "./components/ButtonContainer";
// import Display from "./components/Display";
import React from "react";
import Weather from "./components/Weather";

function App() {
  // const [calVal, setCalVal] = useState("");
  // const onButtonClicked = (buttonText) => {
  //   if (buttonText === "C") {
  //     setCalVal("");
  //   } else if (buttonText === "=") {
  //     const result = eval(calVal);
  //     setCalVal(result);
  //   } else {
  //     const newDisplayValue = calVal + buttonText;
  //     setCalVal(newDisplayValue);
  //   }
  // };
  return (
    <>
      {/* <div className={styles.calculator}>
        <Display displayCalVal={calVal} />
        <ButtonContainer onButtonClicked={onButtonClicked} />
      </div> */}
      <Weather />
    </>
  );
}

export default App;
