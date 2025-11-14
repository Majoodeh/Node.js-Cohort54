import express from "express";
import keys from "./sources/keys.js"; // to access it use keys.API_KEY
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.use(express.json());

//GET request that sends the message [hello from backend to frontend!] to the client
app.get("/", (req, res) => {
  res.send("Hello From Backend to Frontend");
});

// --------------5.1 Adding a POST request----------------
app.post("/weather", (req, res) => {
  const { cityName } = req.body;
  console.log("City name received", cityName);

  if (!cityName || typeof cityName !== "string" || !cityName.trim()) {
    return res.status(400).json({ weatherText: "City name is required" });
  }

  // const cityWeatherUrl = `http://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${keys.API_KEY}`;

  const cityWeatherUrl = `http://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    cityName.trim()
  )}&appid=${keys.API_KEY}&units=metric`;

  fetchWeather(cityWeatherUrl);

  async function fetchWeather(URL) {
    try {
      const response = await fetch(URL);
      if (!response.ok) {
        return res.status(500).json({ weatherText: "Response not ok" });
      }
      const data = await response.json();
      console.log("Weather data received", data);

      if (data.cod === "404") {
        return res.status(404).json({ weatherText: "City not found" });
      }

      const tempratureInCelsius = data.main.temp;

      res.json({
        weatherText: `Temperature in ${cityName}: ${tempratureInCelsius.toFixed(
          2
        )} °C`,
      });
    } catch (error) {
      res.status(500).json({ weatherText: error.message });
    }
  }
});

export default app;
