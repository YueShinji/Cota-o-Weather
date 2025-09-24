import { useEffect, useState } from "react";
import "./App.css";
import { urlClimaRJ, urlClimaSP, urlEUR, urlUSD } from "./endpoints";
import Converter from "./components/Converter";
import Weather from "./components/Weather";
import CurrencyInfo from "./components/CurrencyInfo";
import WeatherApp from "./components/WeatherApp";

function App() {
  const [usd, setUsd] = useState("");
  const [eur, setEur] = useState("");
  const [rates, setRates] = useState({});
  const [spMax, setSpMax] = useState("");
  const [rjMax, setRjMax] = useState("");
  const [spMin, setSpMin] = useState("");
  const [rjMin, setRjMin] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [searchClima, setSearchClima] = useState("");

  useEffect(() => {
    async function getAPIS() {
      const auth = {
        method: "GET",
        headers: {
          "x-rapidapi-key": "3be01a29a9msh1147fa36f6934f8p13aa60jsn802d2dd1cc9f",
          "x-rapidapi-host": "currency-conversion-and-exchange-rates.p.rapidapi.com",
        },
      };

      const reqUSD = await fetch(urlUSD, auth);
      const reqEUR = await fetch(urlEUR, auth);
      const reqClimaSp = await fetch(urlClimaSP);
      const reqClimaRj = await fetch(urlClimaRJ);

      const resUSD = await reqUSD.json();
      const resEUR = await reqEUR.json();
      const resClimaSp = await reqClimaSp.json();
      const resClimaRj = await reqClimaRj.json();

      const dataUSD = resUSD["end_date"];
      const dataEUR = resEUR["end_date"];

      setUsd(resUSD.rates[dataUSD].BRL);
      setEur(resEUR.rates[dataEUR].BRL);
      setRates({
        USD: resUSD.rates[dataUSD].BRL,
        EUR: resEUR.rates[dataEUR].BRL,
        BRL: 1,
      });

      setSpMax(resClimaSp.daily.temperature_2m_max[0]);
      setRjMax(resClimaRj.daily.temperature_2m_max[0]);
      setSpMin(resClimaSp.daily.temperature_2m_min[0]);
      setRjMin(resClimaRj.daily.temperature_2m_min[0]);
    }

    getAPIS();
  }, []);

  function handleChange({ target }) {
    setSearchInput(target.value);
  }

  async function handleClick() {
    const getLocalizacao = `https://nominatim.openstreetmap.org/search?q=${searchInput}&format=json&limit=1`;
    const req = await fetch(getLocalizacao);
    const res = await req.json();
  
    const resultado = res[0];
    const { lat, lon } = resultado;
  
    const getClima = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`;
    const reqClima = await fetch(getClima);
    const resClima = await reqClima.json();
  
    const { daily } = resClima;
    setSearchClima(daily);
  }

  return (
    <>
      {usd && eur ? <CurrencyInfo usd={usd} eur={eur}/> : <p>carregando cotações</p>}
      {spMax && rjMax ? <Weather spMax={spMax} spMin={spMin} rjMax={rjMax} rjMin={rjMin} /> : <p>carregando clima</p>}
      <Converter rates={rates} />
      
      {/* Novo componente WeatherApp com design moderno */}
      <WeatherApp 
        searchClima={searchClima}
        searchInput={searchInput}
        handleChange={handleChange}
        handleClick={handleClick}
      />
    </>
  );
}

export default App;

