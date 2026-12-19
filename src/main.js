const invitation = {
  en: {
    blessing: '॥ श्री गणेशाय नमः ॥',
    ganeshaAlt: 'Lord Ganesha',
    eyebrow: 'WITH THE BLESSINGS OF OUR FAMILIES',
    intro: 'Together with our families, we invite you to celebrate the wedding of',
    groom: 'Prathamesh',
    bride: 'Sayali',
    groomParentsLabel: 'Son of',
    groomParents: 'Prakash & Prajakta Mangalvedhekar',
    brideParentsLabel: 'Daughter of',
    brideParents: 'Sunil & Sunita Utpat',
    announcement: 'JOYFULLY INVITE YOU TO SHARE IN THEIR HAPPINESS',
    dateDay: 'TUESDAY',
    dateDayNumber: '26',
    dateMonth: 'JANUARY',
    dateYear: '2027',
    dateTime: 'AT 12:35 IN THE AFTERNOON',
    days: 'DAYS',
    hours: 'HOURS',
    minutes: 'MINUTES',
    seconds: 'SECONDS',
    venueLabel: 'THE WEDDING CEREMONY',
    venue: 'Gore Mangal Karyalay',
    address: 'Brahmanpuri, Jilebi Chowk, Miraj',
    mapButton: 'OPEN MAPS',
    calendarButton: 'ADD TO CALENDAR',
    musicPlay: 'Play background music',
    musicPause: 'Pause background music',
    musicUnavailable: 'Background music unavailable',
    closing: 'Your presence is the most precious gift.',
    footer: 'WITH LOVE, THE MANGALVEDHEKAR & GULAVANI FAMILIES',
    calendarTitle: 'Wedding of Prathamesh and Sayali',
  },
  mr: {
    blessing: '॥ श्री गणेशाय नमः ॥',
    ganeshaAlt: 'श्री गणेश',
    eyebrow: 'आमच्या कुटुंबीयांच्या आशीर्वादाने',
    intro: 'आमच्या आनंदाच्या क्षणी आपण सहकुटुंब उपस्थित राहून वधू-वरांना शुभाशीर्वाद द्यावेत, ही विनंती.',
    groom: 'प्रथमेश',
    bride: 'सायली',
    groomParentsLabel: '',
    groomParents: 'श्री. प्रकाश व सौ. प्राजक्ता मंगळवेढेकर यांचे सुपुत्र',
    brideParentsLabel: '',
    brideParents: 'श्री. सुनिल व सौ. सुनिता उत्पात यांची कनिष्ठ सुकन्या',
    announcement: 'आपण सहकुटुंब उपस्थित राहून शुभाशीर्वाद द्यावेत',
    dateDay: 'मंगळवार',
    dateDayNumber: '२६',
    dateMonth: 'जानेवारी',
    dateYear: '२०२७',
    dateTime: 'दुपारी १२ वाजून ३५ मिनिटांनी',
    days: 'दिवस',
    hours: 'तास',
    minutes: 'मिनिटे',
    seconds: 'सेकंद',
    venueLabel: 'विवाहस्थळ',
    venue: 'गोरे मंगल कार्यालय',
    address: 'ब्राह्मणपुरी, जिलेबी चौक, मिरज',
    mapButton: 'नकाशा पहा',
    calendarButton: 'दिनदर्शिकेत जोडा',
    musicPlay: 'पार्श्वसंगीत सुरू करा',
    musicPause: 'पार्श्वसंगीत थांबवा',
    musicUnavailable: 'पार्श्वसंगीत उपलब्ध नाही',
    closing: 'आपली उपस्थिती हाच अनमोल आहेर.',
    footer: 'मंगळवेढेकर व गुळवणी  परिवाराकडून सस्नेह निमंत्रण',
    calendarTitle: 'प्रथमेश आणि सायली यांचा विवाह',
  },
};

let currentLanguage = 'en';
const languageButtons = document.querySelectorAll('.language-button');
const backgroundMusic = document.getElementById('background-music');
const musicToggle = document.getElementById('music-toggle');
const musicLabel = musicToggle.querySelector('[data-copy]');
let musicPlaybackFailed = false;
let musicIsPlaying = false;

document.body.classList.add('motion-ready');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function createOpeningScreen() {
  if (reduceMotion.matches) return;

  const opening = document.createElement('div');
  opening.className = 'opening-screen';
  opening.setAttribute('aria-hidden', 'true');
  opening.innerHTML = `
    <div class="opening-screen-inner">
      <div class="opening-monogram">P <span class="opening-heart" aria-hidden="true">♥</span> S</div>
      <div class="opening-line"></div>
    </div>
  `;
  document.body.appendChild(opening);
  window.setTimeout(() => opening.remove(), 2000);
}

createOpeningScreen();

function createBloomAccents() {
  if (reduceMotion.matches) return;

  const mark = document.querySelector('.ganesha-mark');
  const names = document.querySelector('h1');
  if (!mark || !names) return;

  const markPositions = [
    [8, 18, -14, -12, -35],
    [78, 8, 12, -16, 42],
    [92, 48, 18, 4, 70],
    [12, 74, -16, 12, -58],
    [46, 94, 2, 14, 24],
  ];

  markPositions.forEach(([left, top, x, y, rotation], index) => {
    const bloom = document.createElement('span');
    bloom.className = 'bloom';
    bloom.setAttribute('aria-hidden', 'true');
    bloom.style.left = `${left}%`;
    bloom.style.top = `${top}%`;
    bloom.style.setProperty('--bloom-x', `${x}px`);
    bloom.style.setProperty('--bloom-y', `${y}px`);
    bloom.style.setProperty('--bloom-rotation', `${rotation}deg`);
    bloom.style.setProperty('--bloom-duration', `${1.1 + (index % 3) * .18}s`);
    bloom.style.setProperty('--bloom-delay', `${1.45 + index * .12}s`);
    mark.appendChild(bloom);
  });

  const namePositions = [
    [4, 34, -18, -8, -38],
    [18, 88, -10, 14, 48],
    [47, 94, 4, 12, 64],
    [78, 86, 12, 10, -42],
    [96, 32, 16, -8, 36],
  ];

  namePositions.forEach(([left, top, x, y, rotation], index) => {
    const bloom = document.createElement('span');
    bloom.className = 'bloom-name';
    bloom.setAttribute('aria-hidden', 'true');
    bloom.style.left = `${left}%`;
    bloom.style.top = `${top}%`;
    bloom.style.setProperty('--bloom-x', `${x}px`);
    bloom.style.setProperty('--bloom-y', `${y}px`);
    bloom.style.setProperty('--bloom-rotation', `${rotation}deg`);
    bloom.style.setProperty('--bloom-duration', `${1.05 + (index % 2) * .18}s`);
    bloom.style.setProperty('--bloom-delay', `${1.72 + index * .1}s`);
    names.appendChild(bloom);
  });

  document.querySelectorAll('h1 .name').forEach((name) => {
    name.classList.add('name-shimmer');
  });
}

function createButterfly() {
  if (reduceMotion.matches) return;

  const invitation = document.querySelector('.invitation');
  if (!invitation) return;

  const butterfly = document.createElement('span');
  butterfly.className = 'butterfly';
  butterfly.setAttribute('aria-hidden', 'true');
  invitation.appendChild(butterfly);
}

createBloomAccents();
createButterfly();

function createPetals() {
  if (reduceMotion.matches) return;

  for (let index = 0; index < 7; index += 1) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.setAttribute('aria-hidden', 'true');
    petal.style.left = `${(index * (100 / 7) + 4) % 100}%`;
    petal.style.setProperty('--petal-duration', `${10 + (index % 6) * 1.8}s`);
    petal.style.setProperty('--petal-delay', `${(index % 7) * -1.7}s`);
    petal.style.animationDirection = index % 2 === 0 ? 'normal' : 'reverse';
    document.body.appendChild(petal);
  }
}

createPetals();

function createPointerGlow() {
  if (reduceMotion.matches || window.matchMedia('(pointer: coarse)').matches) return;

  const glow = document.createElement('span');
  glow.className = 'pointer-glow';
  glow.setAttribute('aria-hidden', 'true');
  document.body.appendChild(glow);

  window.addEventListener('pointermove', (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
    glow.classList.add('is-visible');
  }, { passive: true });

  document.addEventListener('mouseleave', () => glow.classList.remove('is-visible'));
}

function addCardTilt() {
  if (reduceMotion.matches || window.matchMedia('(pointer: coarse)').matches) return;

  const cardInner = document.querySelector('.invitation-inner');
  const card = document.querySelector('.invitation');
  if (!cardInner || !card) return;

  card.addEventListener('pointermove', (event) => {
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    cardInner.style.setProperty('--tilt-x', `${(-y * 1.8).toFixed(2)}deg`);
    cardInner.style.setProperty('--tilt-y', `${(x * 2.2).toFixed(2)}deg`);
  }, { passive: true });

  card.addEventListener('pointerleave', () => {
    cardInner.style.setProperty('--tilt-x', '0deg');
    cardInner.style.setProperty('--tilt-y', '0deg');
  });
}

createPointerGlow();
addCardTilt();

function updateMusicControl() {
  const copyKey = musicPlaybackFailed
    ? 'musicUnavailable'
    : musicIsPlaying ? 'musicPause' : 'musicPlay';
  const label = invitation[currentLanguage][copyKey];

  musicToggle.setAttribute('aria-pressed', String(musicIsPlaying));
  musicToggle.setAttribute('aria-label', label);
  musicToggle.title = label;
  musicToggle.disabled = musicPlaybackFailed;
  musicLabel.dataset.copy = copyKey;
  musicLabel.textContent = label;
}

async function startBackgroundMusic() {
  try {
    await backgroundMusic.play();
    musicIsPlaying = !backgroundMusic.paused && backgroundMusic.readyState >= 2;
    updateMusicControl();
  } catch (error) {
    if (error && (error.name === 'NotAllowedError' || (error.name === 'AbortError' && backgroundMusic.paused))) {
      musicIsPlaying = false;
      updateMusicControl();
      return;
    }

    musicPlaybackFailed = true;
    musicIsPlaying = false;
    updateMusicControl();
    console.error('Background music could not be played.', error);
  }
}

function setLanguage(language, animate = false) {
  if (animate) {
    createOpeningScreen();
  }

  currentLanguage = language;
  document.documentElement.lang = language;
  document.body.classList.toggle('marathi', language === 'mr');

  document.querySelectorAll('[data-copy]').forEach((element) => {
    const key = element.dataset.copy;
    element.textContent = invitation[language][key];
  });

  document.querySelectorAll('[data-copy-alt]').forEach((element) => {
    const key = element.dataset.copyAlt;
    element.alt = invitation[language][key];
  });

  const mapLink = document.getElementById('map-link');
  const mapQuery = `${invitation[language].venue}, ${invitation[language].address}`;
  mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;

  languageButtons.forEach((button) => {
    const isActive = button.dataset.language === language;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });

  document.title = language === 'mr'
    ? 'प्रथमेश आणि सायली | विवाह निमंत्रण'
    : 'Prathamesh & Sayali | Wedding Invitation';
  updateMusicControl();

}

languageButtons.forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.language, true));
});

setLanguage(currentLanguage);

musicToggle.addEventListener('click', () => {
  if (musicIsPlaying) {
    backgroundMusic.pause();
    return;
  }

  if (!backgroundMusic.paused) backgroundMusic.pause();
  void startBackgroundMusic();
});

backgroundMusic.addEventListener('playing', () => {
  musicPlaybackFailed = false;
  musicIsPlaying = true;
  updateMusicControl();
});
backgroundMusic.addEventListener('pause', () => {
  musicIsPlaying = false;
  updateMusicControl();
});
backgroundMusic.addEventListener('ended', () => {
  musicIsPlaying = false;
  updateMusicControl();
});
backgroundMusic.addEventListener('error', () => {
  musicPlaybackFailed = true;
  musicIsPlaying = false;
  updateMusicControl();
  console.error('Background music failed to load.', backgroundMusic.error);
});

backgroundMusic.volume = 0.4;
void startBackgroundMusic();

const weddingDate = new Date('2027-01-26T12:35:00+05:30');

function updateCountdown() {
  const remaining = Math.max(0, weddingDate.getTime() - Date.now());
  const values = [
    Math.floor(remaining / 86_400_000),
    Math.floor((remaining / 3_600_000) % 24),
    Math.floor((remaining / 60_000) % 60),
    Math.floor((remaining / 1_000) % 60),
  ];
  const ids = ['days', 'hours', 'minutes', 'seconds'];
  const digits = currentLanguage === 'mr' ? '०१२३४५६७८९' : '0123456789';

  ids.forEach((id, index) => {
    const value = String(values[index]).padStart(2, '0');
    const element = document.getElementById(id);
    const formattedValue = value.replace(/\d/g, (digit) => digits[Number(digit)]);
    if (element.textContent !== formattedValue) {
      element.textContent = formattedValue;
      if (id === 'seconds') {
        element.classList.remove('count-tick');
        void element.offsetWidth;
        element.classList.add('count-tick');
      }
    }
  });
}

updateCountdown();
window.setInterval(updateCountdown, 1_000);

document.getElementById('calendar-button').addEventListener('click', () => {
  const start = '20270126T070500Z';
  const end = '20270126T090500Z';
  const event = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Prathamesh and Sayali//Wedding Invitation//EN',
    'BEGIN:VEVENT',
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${invitation[currentLanguage].calendarTitle}`,
    'LOCATION:Gore Mangal Karyalay, Brahmanpuri, Miraj',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const download = document.createElement('a');
  download.href = URL.createObjectURL(new Blob([event], { type: 'text/calendar;charset=utf-8' }));
  download.download = 'prathamesh-sayali-wedding.ics';
  download.click();
  URL.revokeObjectURL(download.href);
});