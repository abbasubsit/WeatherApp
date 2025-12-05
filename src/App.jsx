import { useEffect, useState } from 'react'
import './App.css'
import WeatherUi from './WeatherUi';
const API_KEY = "44a2eca1fc3aaf75c7cf092cc30ebcdc";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

function App() {
  const [Weather, setWeather] = useState(null);
  const [city,setCity]=useState('Karachi');
 
  

  


  
  useEffect(() => {
    const fetchWeather = async (current_city) => {
      if (!current_city) return;

      const url = `${BASE_URL}?q=${current_city}&appid=${API_KEY}&units=metric`;
      const res = await fetch(url);
      const data = await res.json();
      setWeather(data)
    };
    fetchWeather(city);
    
  },[city]);

  return (
    <>
      <WeatherUi weatherData={Weather} 
        setCity={setCity}
         />
    
     
    </>
  )
}

export default App
