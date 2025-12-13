import { useEffect } from 'react';
import './App.css';
import { useWeather } from './hooks/useWeather';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import WeatherDetails from './components/WeatherDetails';
import Forecast from './components/Forecast';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const { weather, forecast, loading, error, searchCity, getUserLocation } = useWeather();

  // Dynamic background based on weather condition could go here
  // For now, the CSS handles a nice generic gradient

  return (
    <div className="app-container">
      <SearchBar onSearch={searchCity} onLocation={getUserLocation} />

      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loading"
            className="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            Loading weather data...
          </motion.div>
        )}

        {error && (
          <motion.div
            key="error"
            className="error-message"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {error}
          </motion.div>
        )}

        {!loading && !error && weather && (
          <motion.div
            key="content"
            className="content-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
          >
            <CurrentWeather data={weather} />
            <WeatherDetails data={weather} />
            {forecast && <Forecast data={forecast} />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
