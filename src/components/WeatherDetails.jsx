import React from 'react';
import { WiHumidity, WiStrongWind, WiBarometer, WiThermometer } from "react-icons/wi";
import { motion } from 'framer-motion';

const WeatherDetails = ({ data }) => {
    if (!data) return null;

    const { main, wind } = data;

    const items = [
        { icon: <WiHumidity size={30} />, label: "Humidity", value: `${main.humidity}%` },
        { icon: <WiStrongWind size={30} />, label: "Wind Speed", value: `${Math.round(wind.speed)} km/h` },
        { icon: <WiBarometer size={30} />, label: "Pressure", value: `${main.pressure} hPa` },
        { icon: <WiThermometer size={30} />, label: "Feels Like", value: `${Math.round(main.feels_like)}°C` },
    ];

    return (
        <div className="weather-details-grid">
            {items.map((item, index) => (
                <motion.div
                    key={index}
                    className="detail-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 + (index * 0.1) }}
                >
                    <div className="detail-icon">{item.icon}</div>
                    <div className="detail-info">
                        <p>{item.label}</p>
                        <h3>{item.value}</h3>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

export default WeatherDetails;
