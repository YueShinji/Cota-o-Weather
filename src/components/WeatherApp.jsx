import React, { useState } from 'react';
import './WeatherApp.css';
import { getWeatherIcon } from './weathericons.jsx';

function WeatherApp({ searchClima, searchInput, handleChange, handleClick }) {
  const [currentDate] = useState(new Date());
  
  const getDayName = (date) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[date.getDay()];
  };

  const getFormattedDate = (date) => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  return (
    <div className="weather-app-container">
      <div className="container">
        <div className="left-info">
          <div className="pic-gradient"></div>
          <div className="today-info">
            <h2>{getDayName(currentDate)}</h2>
            <span>{getFormattedDate(currentDate)}</span>
            <div>
              <i className='bx bx-current-location'></i>
              <span>{searchInput || 'Search a city'}</span>
            </div>
          </div>
          {searchClima ? (
            <div className="today-weather">
              <div className="weather-icon-svg">
                {getWeatherIcon(searchClima.weathercode?.[0] || 0)}
              </div>
              <h1 className="weather-temp">
                {Math.round((searchClima.temperature_2m_max[0] + searchClima.temperature_2m_min[0]) / 2)}°C
              </h1>
              <h3>
                {searchClima.weathercode?.[0] >= 0 && searchClima.weathercode?.[0] <= 3 ? 'Clear' :
                 searchClima.weathercode?.[0] >= 45 && searchClima.weathercode?.[0] <= 48 ? 'Foggy' :
                 searchClima.weathercode?.[0] >= 51 && searchClima.weathercode?.[0] <= 65 ? 'Rainy' :
                 searchClima.weathercode?.[0] >= 71 && searchClima.weathercode?.[0] <= 75 ? 'Snowy' :
                 searchClima.weathercode?.[0] >= 95 && searchClima.weathercode?.[0] <= 99 ? 'Stormy' : 'Clear'}
              </h3>
            </div>
          ) : (
            <div className="today-weather">
              <h3>Search a city</h3>
            </div>
          )}
        </div>

        <div className="right-info">
          <div className="day-info">
            <div>
              <span className="title">MAX TEMP</span>
              <span className="value">
                {searchClima ? `${Math.round(searchClima.temperature_2m_max[0])}°C` : '--°C'}
              </span>
            </div>
            <div>
              <span className="title">MIN TEMP</span>
              <span className="value">
                {searchClima ? `${Math.round(searchClima.temperature_2m_min[0])}°C` : '--°C'}
              </span>
            </div>
            <div>
              <span className="title">WEATHER</span>
              <span className="value">
                {searchClima ? 
                  (searchClima.weathercode?.[0] >= 0 && searchClima.weathercode?.[0] <= 3 ? 'Clear' :
                   searchClima.weathercode?.[0] >= 45 && searchClima.weathercode?.[0] <= 48 ? 'Foggy' :
                   searchClima.weathercode?.[0] >= 51 && searchClima.weathercode?.[0] <= 65 ? 'Rainy' :
                   searchClima.weathercode?.[0] >= 71 && searchClima.weathercode?.[0] <= 75 ? 'Snowy' :
                   searchClima.weathercode?.[0] >= 95 && searchClima.weathercode?.[0] <= 99 ? 'Stormy' : 'Clear') : '--'
                }
              </span>
            </div>
          </div>

          <div className="search-section">
            <input
              type="text"
              placeholder="Enter city name..."
              value={searchInput}
              onChange={handleChange}
              className="search-input"
            />
            <button onClick={handleClick} className="loc-button">
              Search Location
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherApp;
