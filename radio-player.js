const radio = document.querySelector('#radio');
const radioBtn = document.querySelector('#radioBtn');
const stationButtons = document.querySelectorAll('[data-station]');
const stationName = document.querySelector('#stationName');

const stations = {
  drone: {
    name: 'Drone Zone',
    url: 'https://stream.somafm.com/dronezone-128-mp3'
  },
  groove: {
    name: 'Groove Salad',
    url: 'https://stream.somafm.com/groovesalad-128-mp3'
  },
  deep: {
    name: 'Deep Space One',
    url: 'https://stream.somafm.com/deepspaceone-128-mp3'
  },
  beat: {
    name: 'Beat Blender',
    url: 'https://stream.somafm.com/beatblender-128-mp3'
  }
};

const radioState = {
  currentStation: 'drone',
  isPlaying: false
};

function setStation(stationKey) {
  const station = stations[stationKey];

  if (!station) {
    console.warn(`Станция "${stationKey}" не найдена`);
    return;
  }

  radioState.currentStation = stationKey;
  radio.src = station.url;
  radio.load();

  if (stationName) {
    stationName.textContent = station.name;
  }

  stationButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.station === stationKey);
  });
}

async function playRadio() {
  try {
    if (!radio.src) {
      setStation(radioState.currentStation);
    }

    await radio.play();
    radioState.isPlaying = true;
    radioBtn.textContent = 'Пауза радио';
  } catch (error) {
    radioBtn.textContent = 'Нажми ещё раз';
    console.error('Браузер заблокировал запуск радио:', error);
  }
}

function pauseRadio() {
  radio.pause();
  radioState.isPlaying = false;
  radioBtn.textContent = 'Включить радио';
}

function toggleRadio() {
  if (radioState.isPlaying) {
    pauseRadio();
  } else {
    playRadio();
  }
}

radioBtn.addEventListener('click', toggleRadio);

stationButtons.forEach((button) => {
  button.addEventListener('click', async () => {
    const stationKey = button.dataset.station;
    const wasPlaying = radioState.isPlaying;

    setStation(stationKey);

    if (wasPlaying) {
      await playRadio();
    }
  });
});

radio.addEventListener('waiting', () => {
  if (radioState.isPlaying) {
    radioBtn.textContent = 'Загрузка радио...';
  }
});

radio.addEventListener('playing', () => {
  if (radioState.isPlaying) {
    radioBtn.textContent = 'Пауза радио';
  }
});

radio.addEventListener('error', () => {
  radioState.isPlaying = false;
  radioBtn.textContent = 'Ошибка радио';
});

setStation(radioState.currentStation);
