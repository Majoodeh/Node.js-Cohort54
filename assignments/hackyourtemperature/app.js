import express from "express";
import keys from "./sources/keys.js"; // to access it use keys.API_KEY
import fetch from "node-fetch";
const app = express();

export default app;

app.use(express.json());

//GET request that sends the message [hello from backend to frontend!] to the client
app.get("/", (req, res) => {
  res.send("Hello From Backend to Frontend");
});

// --------------5.1 Adding a POST request----------------
app.post("/weather", (req, res) => {
  const { cityName } = req.body;
  const cityWeatherUrl = `http://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${keys.API_KEY}`;

  fetchWeather(cityWeatherUrl);

  async function fetchWeather(URL) {
    try {
      const response = await fetch(URL);
      const data = await response.json();

      if (data.cod === "404") {
        throw new Error("City not found");
      }

      const tempratureInCelsius = data.list[0].main.temp - 273.15; // Temperature in  Celsius

      res.json({
        weatherText: `Temperature in ${cityName}: ${tempratureInCelsius.toFixed(
          2
        )} °C`,
      });
    } catch (error) {
      res.status(500).json({ error: "City is not found" });
    }
  }
});

//
