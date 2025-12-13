import React from 'react';
import { motion } from 'framer-motion';

const Forecast = ({ data }) => {
    if (!data) return null;

    // Filter to get one item per day (approx 12:00 PM) to simulate a daily forecast
    // The API returns data every 3 hours.
    const dailyForecast = data.list.filter((item) => item.dt_txt.includes("12:00:00")).slice(0, 5);

    return (
        <motion.div
            className="forecast-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
        >
            <h3>5-Day Forecast</h3>
            <div className="forecast-list">
                {dailyForecast.map((item, index) => {
                    const date = new Date(item.dt * 1000);
                    const dayName = date.toLocaleDateString("en-US", { weekday: 'short' });
                    const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}.png`;

                    return (
                        <div key={index} className="forecast-item">
                            <p className="day">{dayName}</p>
                            <img src={iconUrl} alt={item.weather[0].main} />
                            <p className="temp">{Math.round(item.main.temp)}°</p>
                        </div>
                    )
                })}
            </div>
        </motion.div>
    );
};

export default Forecast;
