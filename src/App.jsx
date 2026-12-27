import { useState } from "react";
import axios from "axios";
import { CiSearch } from "react-icons/ci";

function App() {
  const apiKey = "66abf78bb83140e29a1150945261509";
  const [weather, setWeather] = useState({});

  const getWeather = async (event) => {
    event.preventDefault();
    const city = event.target.children[0].value;
    const weatherData = await axios(
      `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`,
    );
    setWeather(weatherData.data);

    console.log(weatherData.data);
  };

  // const hour = new Date().getHours();

  // if ((hour) => 5 && hour < 12) {
  //   document.body.classList.add("morning");
  // } else if ((hour) => 12 && hour < 17) {
  //   document.body.classList.add("afternonn");
  // } else if ((hour) => 17 && hour < 20) {
  //   document.body.classList.add("evening");
  // } else {
  //   document.body.classList.add("night");
  // }

  return (
    <div className="w-full max-w-[42rem]">
      <form
        onSubmit={getWeather}
        className="flex justify-center items-center p-[6px] rounded-full gap-[8px] border border-white/[0.12] bg-slate-900/[0.42] backdrop-filter-[blur(28px)_saturate(160%)]"
      >
        <CiSearch />
        <input
          type="text"
          className="w-full bg-transparent border-none outline-none"
          placeholder="Search any city..."
          required
        />
        <button className="">Search</button>
      </form>
      <p>Temperature: {weather?.current?.temp_c}</p>
      <p>
        <img
          src={weather?.current?.condition?.icon}
          alt={weather?.current?.condition?.text}
        />
      </p>
      <p></p>
    </div>
  );
}

export default App;
