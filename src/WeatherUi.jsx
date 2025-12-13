import React, {  useState } from 'react'
import  "./WeatherUi.css"
import { CiSearch } from "react-icons/ci";
import snow_icon from './assets/snowy_icon.png'
import humididt_icon from './assets/humidity.png'
import wind_icon from './assets/wind.png'


const WeatherUi = ({ weatherData, setCity }) => {
  console.log("Weather Dat",weatherData);
  
  const [cityInput, setCityInput] = useState('');

  const handleSearchBtn =(e)=>{
    e.preventDefault();
    if(!cityInput.trim()) return;
      setCity(cityInput);
       setCityInput("");
  };

  // const temp = Math.floor(weatherData?.main?.temp);
  const city = weatherData?.name;
  const humidity = weatherData?.main?.humidity;
  const windSpeed = weatherData?.wind?.speed;
  const Icon = weatherData?.weather?.icon;
  console.log("Icon :",Icon);
  
  return (
   
      <div className='main_container'>
        <div className='search_sec'>
        <input type="text" placeholder='search' value={cityInput} onChange={(e)=>setCityInput(e.target.value)} />
        <button type='submit' onClick={handleSearchBtn}><CiSearch /></button> 
        </div>
      {weatherData && (
        <>
        <img src={Icon? Icon:snow_icon} alt="sun" className='image_icon'/>
          <p className='temp'>{Math.floor(weatherData?.main?.temp)}°C</p>
      <p className='city'>{city}</p>
        
        <div className="weather_data">
        
          <div className='col'>
          <img src={humididt_icon} alt="" />
          <div className='details'>
            <p>{humidity}%</p>
            <span>Humidity</span>
          </div>
          </div>
        
      <div className='col'>
        <img src={wind_icon} alt="" />
          <div className='details'>
        <p>{windSpeed} km/h</p>
        <span>Wind Speed</span>
          </div>
      </div>
    </div>
        </>
      )}
      
    </div>
         
  )
}

export default WeatherUi