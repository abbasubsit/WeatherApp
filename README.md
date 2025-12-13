# 🌦️ Advanced Weather App

A professional, senior-level React Weather Application featuring a stunning **Glassmorphism UI**, detailed 5-day forecasts, and geolocation support. Built with modern React practices, custom hooks, and Framer Motion for smooth animations.

![Weather App Preview](https://repository-images.githubusercontent.com/placeholder/weather-app-preview.png)
*(Note: You can replace this link with a real screenshot of your app)*

## 🚀 Features

- **🎨 Glassmorphism UI**: A modern, translucent interface that looks beautiful on any device.
- **📍 Geolocation Support**: Get instant weather updates for your current location with a single click.
- **📅 5-Day Forecast**: Plan ahead with a daily forecast overview.
- **⚡ Real-time Data**: Accurate temperature, humidity, wind speed, pressure, and "feels like" metrics.
- **✨ Smooth Animations**: Powered by `framer-motion` for a polished user experience.
- **📱 Fully Responsive**: Optimized for mobile, tablet, and desktop screens.
- **🛡️ Robust Error Handling**: User-friendly messages for invalid searches or network issues.

## 🛠️ Tech Stack

- **React 19** (Vite)
- **Framer Motion** (Animations)
- **OpenWeatherMap API** (Data)
- **CSS3 Variables** (Theming)
- **Glassmorphism** (Design System)

## 📂 Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── CurrentWeather.jsx
│   ├── Forecast.jsx
│   ├── SearchBar.jsx
│   └── WeatherDetails.jsx
├── hooks/            # Custom hooks
│   └── useWeather.js # Centralized logic for API & State
├── App.jsx           # Main layout
└── App.css           # Global styles and Glassmorphism effects
```

## 🏃‍♂️ How to Run

1. **Clone the repository**
   ```bash
   git clone https://github.com/abbasubsit/WeatherApp.git
   cd WeatherApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

## 🔑 API Configuration

This app uses the [OpenWeatherMap API](https://openweathermap.org/).
The API key is currently configured in `src/hooks/useWeather.js`. For production, it is recommended to move this to an environment variable (`.env` file).

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
