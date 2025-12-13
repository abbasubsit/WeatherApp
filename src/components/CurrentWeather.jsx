import React from 'react';
import { motion } from 'framer-motion';

const CurrentWeather = ({ data }) => {
    if (!data) return null;

    const { main, weather, name, sys } = data;
    const temp = Math.round(main.temp);
    const description = weather[0].description;
    const iconCode = weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

    return (
        <motion.div
            className="current-weather"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            <div className="weather-header">
                <h2>{name}, {sys.country}</h2>
                <p>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
            </div>

            <div className="weather-main">
                <div className="weather-icon-container">
                    <img src={iconUrl} alt={description} />
                </div>
                <div className="temp-container">
                    <h1>{temp}°</h1>
                    <p className="description">{description}</p>
                </div>
            </div>
        </motion.div>
    );
};

export default CurrentWeather;
