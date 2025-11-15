import React from "react";
import { useWeather } from "../context/Weather.jsx";
// import style from "../weatherStyles/Card.module.css";


const Card = () => {
  const weather = useWeather();

  return (
    <>
      <div>
        <h1 className="text-4xl">{weather.data?.current?.temp_c}.C</h1>
        <img className="bg-slate-500" src={weather.data?.current?.condition?.icon} alt="" srcset="" />
        <h3>{weather.data?.location?.name}, {weather.data?.location.region}, {weather.data?.location?.country}</h3>
      </div>
    </>
  );
};
export default Card;

// className={style.card}