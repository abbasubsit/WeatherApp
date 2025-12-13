import { useState, useEffect } from 'react';

const API_KEY = "44a2eca1fc3aaf75c7cf092cc30ebcdc";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export const useWeather = () => {
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchWeatherData = async (url) => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(url);
            if (!res.ok) {
                // If the city isn't found or another API error occurs
                if (res.status === 404) {
                    throw new Error("City not found. Please check spelling.");
                }
                throw new Error("Failed to fetch weather data.");
            }
            const data = await res.json();
            return data;
        } catch (err) {
            setError(err.message);
            return null;
        } finally {
            setLoading(false);
        }
    };

    const fetchForecast = async (lat, lon) => {
        // Fetch 5 day / 3 hour forecast
        const url = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error("Forecast data unavailable.");
            const data = await res.json();
            setForecast(data);
        } catch (err) {
            console.error("Forecast Error:", err);
            // We don't block the main weather view if forecast fails, just log it
        }
    };

    const searchCity = async (city) => {
        setLoading(true);
        const url = `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`;
        const data = await fetchWeatherData(url);
        
        if (data) {
            setWeather(data);
            // Once we have the city weather, we have coordinates for the forecast
            await fetchForecast(data.coord.lat, data.coord.lon);
        }
    };

    const searchLocation = async (lat, lon) => {
        setLoading(true);
        const url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
        const data = await fetchWeatherData(url);
        
        if (data) {
            setWeather(data);
            await fetchForecast(lat, lon);
        }
    };

    const getUserLocation = () => {
        if (!navigator.geolocation) {
            setError("Geolocation is not supported by your browser.");
            return;
        }

        setLoading(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                searchLocation(position.coords.latitude, position.coords.longitude);
            },
            () => {
                setError("Unable to retrieve your location.");
                setLoading(false);
            }
        );
    };

    // Initial load - maybe default to a nice city or try user location?
    // Let's default to Karachi as per previous code, but cleaner
    useEffect(() => {
       searchCity("Karachi");
    }, []);

    return { weather, forecast, loading, error, searchCity, getUserLocation };
};
