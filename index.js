const apiKey = 'c6034c691e6382a978578f669b040649'; 
const submitBtn = document.querySelector('.submitBtn');
const cityInput = document.querySelector('.cityInput');
const card = document.querySelector('.card');
const cityName = document.querySelector('.cityName');
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.querySelector('.humidity');

submitBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (city === '') {
    alert('Please enter a city name');
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error('City not found');
      }
      return response.json();
    })
    .then(data => {
      card.style.display = 'block';
      cityName.textContent = `${data.name}, ${data.sys.country}`;
      temperature.textContent = `🌡 Temperature: ${data.main.temp}°C`;
      description.textContent = `🌥 Weather: ${data.weather[0].description}`;
      humidity.textContent = `💧 Humidity: ${data.main.humidity}%`;
    })
    .catch(error => {
      alert(error.message);
      card.style.display = 'none';
    });
});
