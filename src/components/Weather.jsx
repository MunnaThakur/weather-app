import React,{useEffect} from "react";
import Input from "./Input";
import Button from "./Button";
import Card from "./Card";
import { useWeather } from "../context/Weather.jsx";
// import style from "../weatherStyles/Weather.module.css";

const Weather = () => {
  const weather = useWeather();
  console.log("data", weather);

  useEffect(() => {
    //Get current location
    weather.fetchCurrentLocationData();
  }, []);
  return (
    <>
      <div>
        <center>
          <h1 style={{fontSize: "2.25rem", lineHeight: "1.5"}}>Weather Forecast</h1>
          <Input placeholder="Enter City" />
          <Button onClick={weather.fetchData} value="Search" /> 
          <Card />
          <Button value="Refresh" /> 
        </center>
      </div>
    </>
  )
}
export default Weather;

// className={style.weather}