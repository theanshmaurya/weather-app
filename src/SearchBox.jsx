
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";


export default function SearchBox({updatInfo}) {

  let [city, setCity] = useState("");

let API_KEY = "740567dcc1069e915fd32a38f8acaf28"
let API_URL = "https://api.openweathermap.org/data/2.5/weather"



  let getWeatherInfo = async () => {
    let response = await fetch(
      `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`,
    );
    let jsonResponse = await response.json();
    // console.log(jsonResponse);

    let result = {
      city:city,
      temp: jsonResponse.main.temp,
      tempMin: jsonResponse.main.temp_min,
      humidity: jsonResponse.main.humidity,
      feelsLike: jsonResponse.main.feels_like,
      weather: jsonResponse.weather[0].description,
    };
    console.log(result);
    return result;
  };

  function handleOnChange(event) {
    // console.log(event.target.value);
    setCity(event.target.value);
  }

  let handleSubmit = async (event) => {
    // console.log(city);
    event.preventDefault();
    setCity("");
   let newInfo = await getWeatherInfo();
   updatInfo(newInfo)
  };

  return (
    <div className="SearchBox">
      
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          value={city}
          required
          onChange={handleOnChange}
        />
        <br />
        <br />
        <Button variant="contained" type="submit">
          Find
        </Button>
      </form>
    </div>
  );
}
