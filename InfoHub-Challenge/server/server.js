import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
const PORT = 3001;

// Mock quotes
const quotes = [
  "Believe in yourself and all that you are.",
  "Push yourself, because no one else is going to do it for you.",
  "Success is not final, failure is not fatal.",
  "Your limitation—it's only your imagination.",
  "Dream it. Wish it. Do it."
];

// Quote API
app.get("/api/quote", (req, res) => {
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  res.json({ quote: randomQuote });
});

// Weather API
app.get("/api/weather", async (req, res) => {
  try {
    const city = req.query.city || "London";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.WEATHER_API_KEY}`;
    const response = await axios.get(url);
    const { temp } = response.data.main;
    const { description } = response.data.weather[0];
    res.json({ city, temp, description });
  } catch (error) {
    res.status(500).json({ error: "Could not fetch weather data." });
  }
});

// Currency API
app.get("/api/currency", async (req, res) => {
  try {
    const amount = req.query.amount || 1;
    const response = await axios.get("https://open.er-api.com/v6/latest/INR");
    const usd = (response.data.rates.USD * amount).toFixed(2);
    const eur = (response.data.rates.EUR * amount).toFixed(2);
    res.json({ inr: amount, usd, eur });
  } catch (error) {
    res.status(500).json({ error: "Currency conversion failed." });
  }
});

app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
