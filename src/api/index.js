const baseURL = "https://api.weatherapi.com/v1/current.json?key=70f7801c44a9411dbc7125618251804";

export const getWeatherDataForCity = async (city) => {
  const response = await fetch(`${baseURL}&Q=${city}`);
  return response.json();
}


export const getWeatherDataForLocation = async (Latitude, Longitude ) => {
  const response = await fetch(`${baseURL}&Q=${Latitude},${Longitude}`);
  return response.json();
}