import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const [bitcoin, setBitcoin] = useState(null);
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBitcoin = fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd')
      .then(res => {
        if (!res.ok) throw new Error('Bitcoin API error');
        return res.json();
      });

    const fetchWeather = fetch('https://api.open-meteo.com/v1/forecast?latitude=19.15908&longitude=72.994635&current_weather=true')
      .then(res => {
        if (!res.ok) throw new Error('Weather API error');
        return res.json();
      });

    Promise.all([fetchBitcoin, fetchWeather])
      .then(([btcPrice, weatherData]) => {
        setBitcoin(btcPrice.bitcoin.usd);
        setWeather(weatherData.current_weather.temperature);
      })
      .catch(err => setError(err.message));
  }, []);

  if (error) return <div>Error: {error}</div>;
  if (bitcoin === null || weather === null) return <div>Loading...</div>;

  return (
    <div class="container">
        <div class="element">
            <p class="text">Bitcoin Price: ${bitcoin}</p>
            <p class="text">London Temperature: {weather}°C</p>
        </div>
    </div>
  );
}
