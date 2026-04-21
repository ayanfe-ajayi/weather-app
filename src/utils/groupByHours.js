function groupHourlyByDay(hourly) {
  const days = {};

  hourly.time?.forEach((time, index) => {
    const dateKey = time.split("T")[0];

    if (!days[dateKey]) {
      days[dateKey] = [];
    }

    days[dateKey].push({
      time,
      temperature: hourly.temperature_2m[index],
      weathercode: hourly.weathercode[index],
      precipitation: hourly.precipitation_probability[index],
    });
  });
  return days;
}

export { groupHourlyByDay };
