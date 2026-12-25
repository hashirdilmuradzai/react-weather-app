import { useState } from 'react'
import axios from "axios"

function App() {
  const apiKey = "66abf78bb83140e29a1150945261509";
  const [weather, setWeather] = useState({})

  const getWeather = async (event) => {
    event.preventDefault();
    const city = event.target.children[0].value
    const weatherData = await axios(
      `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`,
    );
    setWeather(weatherData.data)

    console.log(weatherData.data)
  }

  return (
    <>
      <form onSubmit={getWeather}>
        <input type="text" required />
        <button>Get Weather</button>
      </form>
      <p>Temperature: {weather?.current?.temp_c}</p>
      <p><img src={weather?.current?.condition?.icon} alt={weather?.current?.condition?.text } />
      </p>
      <p></p>
    </>
  )
}

export default App
