import { createContext, useContext, useState } from "react";
import { getWeatherDataForCity, getWeatherDataForLocation } from "../api/index.js";

const WeatherContext = createContext(null);

export const useWeather = () => useContext(WeatherContext);

export const WeatherProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [searchCity, setSearchCity] = useState(null);

  const fetchData = async () => {
    const response = await getWeatherDataForCity(searchCity);
    setData(response);
  };

  const fetchCurrentLocationData = () => {
    navigator.geolocation.getCurrentPosition((position)=> {
      getWeatherDataForLocation(position.coords.latitude, position.coords.longitude)
      .then((data) => setData(data));
    })
  };

  return (
    <WeatherContext.Provider value={{ data, searchCity, setSearchCity, fetchData, fetchCurrentLocationData }}>
      {children}
    </WeatherContext.Provider>
  );
};
