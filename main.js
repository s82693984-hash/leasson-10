const apiKey = '607106773f9e37802e20644e23aa7f6f'; // Sizning API kalitingiz

async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=uz`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === "404") {
      alert("Shahar topilmadi!");
      return;
    }

    // Asosiy ma’lumotlar
    document.getElementById('location').textContent = data.name;
    document.getElementById('temp').textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById('description').textContent = data.weather[0].description;

    // Qo‘shimcha ma’lumotlar
    document.getElementById('humidity').textContent = `Namlik: ${data.main.humidity}%`;
    document.getElementById('wind').textContent = `Shamol tezligi: ${data.wind.speed} m/s`;
    document.getElementById('pressure').textContent = `Bosim: ${data.main.pressure} hPa`;
    document.getElementById('feels').textContent = `Harorat seziladi: ${Math.round(data.main.feels_like)}°C`;
    document.getElementById('minmax').textContent = `Eng past: ${Math.round(data.main.temp_min)}°C | Eng yuqori: ${Math.round(data.main.temp_max)}°C`;

    // Ob-havo ikonka
    const iconCode = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    document.getElementById('weather-icon').innerHTML = `<img src="${iconUrl}" alt="Weather Icon">`;

  } catch (error) {
    alert("Xatolik yuz berdi!");
    console.error(error);
  }
}

// Qidirish tugmasi
document.getElementById('search-btn').addEventListener('click', () => {
  const city = document.getElementById('city-input').value.trim();
  if (city) {
    getWeather(city);
  }
});

// Dastlabki shahar
getWeather('Tashkent');
