import SearchBox from "./SearchBox.jsx";
import InfoBox from "./InfoBox.jsx";
import { useState } from "react";

export default function () {
  let [weatherInfo, setWeatherInfo] = useState({
    city: "Delhi",
    feels_like: 24.84,
    temp: 25.05,
    tempMin: 25.05,
    humidity: 47,
    weather: "haze",
  });

  let updateInfo=(newInfo)=>{
setWeatherInfo(newInfo)
  }
  return (
    <>
      <h1>Weather App</h1>
      <SearchBox  updatInfo={updateInfo}/>
      <InfoBox info={weatherInfo}  />
    </>
  );
}
