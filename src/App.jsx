import { useState } from "react";
import axios from "axios";
import { CiSearch } from "react-icons/ci";

function App() {
  const apiKey = "66abf78bb83140e29a1150945261509";
  const [weather, setWeather] = useState({});

  const getWeather = async (event) => {
    event.preventDefault();
    const city = event.target.children[1].value;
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
        className="flex justify-center items-center p-[6px] rounded-full gap-[8px] border border-white/[0.12] bg-slate-900/[0.42] backdrop-filter-[blur(28px)_saturate(160%)] shadow-[0_24px_60px_-16px_rgba(0,0,0,0.55),inset_0_1px_0_0_rgba(255,255,255,0.14)] focus-within:ring-2 focus-within:ring-white/50 focus-within:border-white/50 transition-all"
      >
        <CiSearch className="text-white/50 text-[34px]" />
        <input
          type="text"
          className="w-full bg-transparent border-none outline-none text-white text-sm "
          placeholder="Search any city..."
          required
        />
        <button className="bg-white text-slate-950 font-semibold py-2 px-5 rounded-full cursor-pointer shadow-md transition-all hover:bg-slate-100 active:scale-95">
          Search
        </button>
      </form>
      <div className="bg-[#0f172a6b] backdrop-filter-[blur(28px)_saturate(160%)] border border-[#ffffff1f] shadow-[0_24px_60px_-16px_rgba(0,0,0,0.55),inset_0_1px_0_0_rgba(255,255,255,0.14)] p-8 rounded-[2rem] mt-[40px]">
        <span>
          {weather?.location?.country} • {weather?.location?.localtime}
        </span>
      </div>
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
