import React from 'react';

const weatherIcons = {
  0: "/clear-day.svg",
  1: "/cloudy-1-day.svg",
  2: "/cloudy-3-day.svg",
  3: "/cloudy.svg",
  45: "/fog.svg",
  48: "/fog-day.svg",
  51: "/rainy-1-day.svg",
  53: "/rainy-1-day.svg",
  55: "/rainy-3-day.svg",
  61: "/rainy-1-day.svg",
  63: "/rainy-3-day.svg",
  65: "/rainy-3-day.svg",
  71: "/frost-day.svg",
  73: "/frost-day.svg",
  75: "/frost-day.svg",
  95: "/thunderstorms.svg",
  96: "/thunderstorms.svg",
  99: "/thunderstorms.svg"
};

export function getWeatherIcon(code) {
  const iconPath = weatherIcons[code] || "/clear-day.svg";
  
  return (
    <img 
      src={iconPath} 
      alt="weather icon" 
      style={{ width: '150px', height: '120px' 
      }} 
    />
  );
}
