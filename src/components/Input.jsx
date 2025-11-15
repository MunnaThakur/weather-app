import React from "react";
import { useWeather } from "../context/Weather.jsx";
// import style from "../weatherStyles/Input.module.css";

const Input = () => {
  const weather = useWeather();

  return (
    <>
      <input 
        // className={style.input-field} 
        placeholder="Enter city name"
        value={weather.searchCity}
        onChange={(e) => weather.setSearchCity(e.target.value)}
      />
    </>
  )
}
export default Input;

// className={style.input-field} 