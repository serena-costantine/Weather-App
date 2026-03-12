import React, { useState } from 'react'; //Imports React, which is needed to create the component. Imports useState, a React Hook that manages the state in functional components.

import axios from 'axios'; //Imports axios, a library used to make HTTP requests to the OpenWeatherMap API.

import './App.css'; 

const App = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
       
  const API_KEY = '4c55223e29b640299c7ba8d1b68bb464'; 

  const fetchWeather = async () => {
    if (!city) {       
      setError('Please enter a city name.');     
      setWeather(null);
      return;
    }

    try {
      const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
      setWeather(response.data);
      setError('');
    } catch (err) {
      setError('City not found. Please check the name and try again.');
      setWeather(null);
    }
  };

  return (
    <div className="weather-widget">
      <header>
        <h1>Interactive Weather App</h1>
      </header>
      <main>
        <div className="city-input">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={fetchWeather}>Get Weather</button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {weather && (
          <div className="weather-info">
            <h2>{weather.name}, {weather.sys.country}</h2>
            <p className="date">{new Date().toLocaleDateString()}</p>
            <div className="temperature">
              <span className="temp-value">{Math.round(weather.main.temp)}&deg;C</span>
              <span className="weather-icon">{weather.weather[0].main}</span>
            </div>
            <p className="weather-condition">{weather.weather[0].description}</p>
            <p className="wind-speed">Wind Speed: {weather.wind.speed} m/s</p>
          </div>
        )}
      </main>
      <footer>
        <p>Powered by OpenWeatherMap API</p>
      </footer>
    </div>
  );
};

export default App;
