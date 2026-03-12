# ☀️ Interactive Weather App

A simple and elegant React-based weather application that allows users to check real-time weather information for any city worldwide using the OpenWeatherMap API.

## 🌟 Features

- **Real-time Weather Data**: Get current weather information for any city
- **Clean UI**: Modern and responsive user interface
- **Weather Details**: Displays temperature, conditions, humidity, and more
- **Error Handling**: User-friendly error messages for invalid city names
- **FontAwesome Icons**: Beautiful weather icons for better visualization

## 🛠️ Technologies Used

- **React** (v19.0.0) - Frontend framework
- **Axios** - HTTP client for API requests
- **OpenWeatherMap API** - Weather data provider
- **FontAwesome** - Icons
- **CSS3** - Styling

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (version 14 or higher)
- **npm** (comes with Node.js)

## 🚀 Getting Started

### Prerequisites

Before running this project, make sure you have installed:
- **Node.js** (version 14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Installation Steps

1. **Navigate to the project directory**
   ```bash
   cd WeatherApp/weather-app
   ```

2. **Install all dependencies**
   ```bash
   npm install
   ```
   This will download and install all required packages listed in `package.json` including:
   - React and React-DOM
   - Axios for API requests
   - FontAwesome icons
   - Testing libraries
   - All other dependencies

3. **Start the development server**
   ```bash
   npm start
   ```
   The app will automatically open in your browser at [http://localhost:3000](http://localhost:3000)

### Available Scripts

- **`npm start`** - Runs the app in development mode
- **`npm test`** - Launches the test runner
- **`npm run build`** - Creates a production-ready build in the `build` folder
- **`npm run eject`** - Ejects from Create React App (one-way operation)

### Build for Production

To create an optimized production build:
```bash
npm run build
```

The build folder will contain the optimized files ready for deployment.

## 📝 How to Use

1. Enter a city name in the input field
2. Click the "Get Weather" button
3. View the current weather information for that city
4. Try different cities to see weather updates

## 🔑 API Key

This app uses the OpenWeatherMap API. The API key is currently hardcoded in the application. For production use, consider:
- Moving the API key to environment variables
- Creating your own free API key at [OpenWeatherMap](https://openweathermap.org/api)

## 📁 Project Structure

```
weather-app/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── App.js          # Main component
│   ├── App.css         # App styles
│   ├── index.js        # Entry point
│   ├── index.css       # Global styles
│   └── styles.css      # Additional styles
├── package.json
└── README.md
```
