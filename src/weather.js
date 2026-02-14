export default async function getWeatherData(city, metric) {
  const call = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=${metric}&key=VTYSTJGHTCKHZ24S336Z99HBW&contentType=json`,
  );
  console.log(call);
  const weatherData = await call.json();
  console.log(weatherData);
  return weatherData;
}
