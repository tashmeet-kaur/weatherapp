import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [background, setBackground] = useState(
    "linear-gradient(to top, #FEEBF6, #ACB6E5)"
  );

  // ⭐ Function to determine background according to temperature
  const getBackgroundByTemp = (tempC) => {
    if (tempC <= 10) return "linear-gradient(to top, #ECEEDF, #ACB6E5)"; // cold
    if (tempC <= 25) return "linear-gradient(to top, #BADFDB, #E1E9C9)"; // moderate
    return "linear-gradient(to top, #fbc2eb, #a6c1ee)"; // hot
  };

  // ⭐ Fetch weather
  const fetchWeather = async (city) => {
    if (!city.trim()) {
      setError("Please enter a city name");
      setWeather(null);
      return;
    }

    try {
      const apiKey = "027c1ea13f954804853161520252911";
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`
      );
      const data = await response.json();

      if (data.error) {
        setError(data.error.message);
        setWeather(null);
        return;
      }

      setWeather(data);
      setError("");

      // ⭐ Update background based on temperature
      setBackground(getBackgroundByTemp(data.current.temp_c));
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
      setWeather(null);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        textAlign: "center",
        minHeight: "100vh",
        transition: "background 0.5s ease-in-out",
        background: background,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <h1>WEATHER APP</h1>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ 
          padding: "8px", 
          borderRadius: "5px",
          marginRight: "10px",
          fontSize: "16px"
        }}
      />

      <button
        onClick={() => fetchWeather(city)}
        style={{
          padding: "8px 15px",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
          border: "none",
          backgroundColor: "#007bff",
          color: "white"
        }}
      >
        SEARCH
      </button>

      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

      {weather && (
        <div
          style={{
            marginTop: "20px",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0px 0px 10px gray",
            display: "inline-block",
            width: "300px",
           
          }}
        >
          <h2>
            {weather.location.name}, {weather.location.country}
          </h2>
          <img 
            src={weather.current.condition.icon} 
            alt="Weather icon"
            style={{ width: "80px", height: "80px" }}
          />
          <h3>{weather.current.temp_c}°C</h3>
          <p>{weather.current.condition.text}</p>
          <p>Humidity: {weather.current.humidity}%</p>
          <p>Wind: {weather.current.wind_kph} km/h</p>
        </div>
      )}
    </div>
  );
}

export default App;
