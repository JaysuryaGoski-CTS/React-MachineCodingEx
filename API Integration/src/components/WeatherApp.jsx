import { useState } from "react";

import {
  Container,
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  CircularProgress,
} from "@mui/material";

const API_KEY = "1e3e8f230b6064d27976e41163a82b77";

export default function WeatherApp() {
  const [city, setCity] = useState("Solapur");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
      );
      if (!response.ok) {
        throw new Error("City not found or API Error");
      }
      const data = await response.json();
      setWeather(data);
    } catch (error) {
      setError(error.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container sx={{ marginTop: 4 }}>
      <Typography variant="h4" gutterBottom>
        Weather App
      </Typography>
      <TextField
        label="Enter city"
        variant="outlined"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        sx={{ marginRight: 2 }}
      />
      <Button variant="contained" onClick={fetchWeather}>
        Get Weather
      </Button>
      {loading && <CircularProgress sx={{ marginTop: 2 }} />}
      {error && (
        <Typography color="error" sx={{ marginTop: 2 }}>
          {error}
        </Typography>
      )}

      {weather && (
        <Card sx={{ marginTop: 3 }}>
          <CardContent>
            <Typography variant="h5">{weather.name}</Typography>
            <Typography variant="body1">
              🌡️ Temperature : {weather.main.temp} °C
            </Typography>
            <Typography variant="body1">
              💨 Wind Speed : {weather.wind.speed}
            </Typography>
            <Typography variant="body1">
              ☁️ Condition : {weather.weather[0].description}
            </Typography>
            <Typography variant="caption">
              Humidity : {weather.main.humidity}%
            </Typography>
          </CardContent>
        </Card>
      )}
    </Container>
  );
}
