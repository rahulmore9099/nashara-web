import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaSun, FaCloud, FaCloudRain, FaWind, FaTint } from 'react-icons/fa';

function Weather() {
  const [weather, setWeather] = useState({
    temp: 32,
    condition: 'Clear sky',
    humidity: 65,
    windSpeed: 12,
    high: 35,
    low: 28
  });

  useEffect(() => {
    // Simulated weather data for Nashera
    // In production, you would fetch from weather API
    const updateWeather = () => {
      const conditions = ['Clear sky', 'Partly cloudy', 'Cloudy', 'Light rain'];
      const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
      
      setWeather({
        temp: Math.floor(Math.random() * 10) + 28,
        condition: randomCondition,
        humidity: Math.floor(Math.random() * 30) + 50,
        windSpeed: Math.floor(Math.random() * 15) + 5,
        high: Math.floor(Math.random() * 5) + 35,
        low: Math.floor(Math.random() * 5) + 25
      });
    };

    updateWeather();
  }, []);

  const getWeatherIcon = () => {
    if (weather.condition.includes('rain')) return <FaCloudRain />;
    if (weather.condition.includes('cloud')) return <FaCloud />;
    return <FaSun />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '2rem',
        borderRadius: '15px',
        color: 'white',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
      }}
    >
      <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>
        Weather & Air Quality (AQI) Nashera
      </h3>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem' }}>
        <div style={{ fontSize: '4rem' }}>
          {getWeatherIcon()}
        </div>
        <div>
          <div style={{ fontSize: '3rem', fontWeight: 'bold' }}>{weather.temp}°C</div>
          <div style={{ fontSize: '1.2rem', opacity: 0.9 }}>{weather.condition}</div>
        </div>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span>High / Low</span>
          <span style={{ fontWeight: 'bold' }}>{weather.high}° / {weather.low}°C</span>
        </div>
        <div style={{ 
          height: '8px', 
          background: 'rgba(255,255,255,0.3)', 
          borderRadius: '10px',
          overflow: 'hidden'
        }}>
          <div style={{ 
            width: '70%', 
            height: '100%', 
            background: 'linear-gradient(90deg, #ff6b6b, #feca57)',
            borderRadius: '10px'
          }}></div>
        </div>
      </div>

      <div style={{ 
        background: 'rgba(255,255,255,0.15)', 
        padding: '1rem', 
        borderRadius: '10px',
        marginBottom: '1rem'
      }}>
        <div style={{ marginBottom: '0.8rem' }}>
          <strong>Air Quality (US AQI)</strong>
        </div>
        <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
          52 <span style={{ fontSize: '1rem', fontWeight: 'normal' }}>(Moderate)</span>
        </div>
        <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>
          PM2.5: 12.6 | PM10: 15.8
        </div>
        <div style={{ 
          height: '8px', 
          background: 'rgba(255,255,255,0.3)', 
          borderRadius: '10px',
          overflow: 'hidden',
          marginTop: '0.8rem'
        }}>
          <div style={{ 
            width: '35%', 
            height: '100%', 
            background: '#feca57',
            borderRadius: '10px'
          }}></div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div style={{ 
          background: 'rgba(255,255,255,0.15)', 
          padding: '1rem', 
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.8rem'
        }}>
          <FaTint style={{ fontSize: '1.5rem' }} />
          <div>
            <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Humidity</div>
            <div style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>{weather.humidity}%</div>
          </div>
        </div>
        <div style={{ 
          background: 'rgba(255,255,255,0.15)', 
          padding: '1rem', 
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.8rem'
        }}>
          <FaWind style={{ fontSize: '1.5rem' }} />
          <div>
            <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Wind Speed</div>
            <div style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>{weather.windSpeed} km/h</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Weather;
