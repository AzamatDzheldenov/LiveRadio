const clock = document.querySelector('#clock');
const statusText = document.querySelector('#status');
const rainBtn = document.querySelector('#rainBtn');
const windBtn = document.querySelector('#windBtn');
const timeButtons = document.querySelectorAll('[data-test-time]');

let manualTime = null;

function getTimeOfDay(hour) {
  if (hour >= 5 && hour < 11) return 'morning';
  if (hour >= 11 && hour < 17) return 'day';
  if (hour >= 17 && hour < 21) return 'evening';
  return 'night';
}

function getTimeLabel(time) {
  const labels = {
    morning: 'Утро: мягкий свет, дом просыпается',
    day: 'День: ясное небо и спокойные горы',
    evening: 'Вечер: тёплый закат и свет в окнах',
    night: 'Ночь: луна, звёзды и тишина'
  };

  return labels[time];
}

function setTimeOfDay(timeOfDay) {
  document.body.dataset.time = timeOfDay;
  statusText.textContent = getTimeLabel(timeOfDay);
}

function updateClock() {
  const now = new Date();

  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  clock.textContent = `${hours}:${minutes}:${seconds}`;

  if (!manualTime) {
    setTimeOfDay(getTimeOfDay(now.getHours()));
  }
}

function toggleRain() {
  const isRain = document.body.dataset.weather === 'rain';
  document.body.dataset.weather = isRain ? 'clear' : 'rain';
  rainBtn.textContent = isRain ? 'Дождь' : 'Убрать дождь';
}

function toggleWind() {
  const isWind = document.body.dataset.wind === 'true';
  document.body.dataset.wind = String(!isWind);
  windBtn.textContent = isWind ? 'Ветер' : 'Убрать ветер';
}

rainBtn.addEventListener('click', toggleRain);
windBtn.addEventListener('click', toggleWind);

timeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    manualTime = button.dataset.testTime;
    setTimeOfDay(manualTime);
  });
});

setInterval(updateClock, 1000);
updateClock();

setInterval(() => {
  const shouldWindBlow = Math.random() > 0.55;
  document.body.dataset.wind = String(shouldWindBlow);
  windBtn.textContent = shouldWindBlow ? 'Убрать ветер' : 'Ветер';
}, 12000);