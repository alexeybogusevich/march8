const reasons = [
  'За твою улыбку', 'За твои глаза', 'За твою нежность', 'За твою доброту', 'За то, как ты смеешься',
  'За то, что с тобой спокойно', 'За то, что с тобой интересно', 'За то, что с тобой тепло', 'За твою красоту', 'За твою искренность',
  'За твою заботу', 'За твою поддержку', 'За то, как ты смотришь на меня', 'За твой голос', 'За твой смех',
  'За твой характер', 'За твою силу', 'За твою мягкость', 'За твою верность', 'За твою женственность',
  'За то, что ты вдохновляешь', 'За то, что ты мотивируешь', 'За то, что рядом с тобой легко', 'За то, что ты умеешь любить', 'За твои объятия',
  'За твои поцелуи', 'За то, как ты обнимаешь', 'За то, как ты держишь меня за руку', 'За твои сообщения', 'За твои милые привычки',
  'За твою энергию', 'За твою страсть к жизни', 'За твою утонченность', 'За твою внутреннюю красоту', 'За твою внешнюю красоту',
  'За твою честность', 'За твою заботу обо мне', 'За то, как ты умеешь слушать', 'За то, как ты умеешь поддержать', 'За то, как ты умеешь вдохновить',
  'За твою уверенность', 'За твою хрупкость', 'За то, как ты радуешься мелочам', 'За то, как ты выглядишь утром', 'За то, как ты выглядишь вечером',
  'За твой стиль', 'За твой вкус', 'За твою улыбку глазами', 'За твою чувственность', 'За то, что ты — это ты',
  'За то, что ты делаешь меня счастливым', 'За то, что ты делаешь мои дни лучше', 'За то, что ты делаешь мир красивее', 'За то, что ты рядом', 'За твое тепло',
  'За твое сердце', 'За твое терпение', 'За то, что ты нежная и сильная одновременно', 'За то, что ты очень красивая', 'За то, что ты настоящая',
  'За то, как ты умеешь любить', 'За то, как ты умеешь мечтать', 'За то, как ты улыбаешься мне', 'За то, как ты в меня веришь', 'За твои милые взгляды',
  'За то, как ты умеешь быть серьезной и смешной', 'За то, как ты меня понимаешь', 'За то, как ты чувствуешь меня', 'За то, как ты смотришь в камеру', 'За то, как ты позируешь со мной',
  'За твое внимание', 'За твое присутствие в моей жизни', 'За то, как ты меня меняешь к лучшему', 'За твою нежность ко мне', 'За твою ласку',
  'За твой ум', 'За твою харизму', 'За твою мягкую силу', 'За то, как ты пахнешь', 'За то, как ты смеешься над моими шутками',
  'За то, как ты молчишь рядом со мной', 'За то, как ты умеешь делать дом из любого места', 'За то, что ты моя любимая', 'За то, что ты моя радость', 'За то, что ты моя поддержка',
  'За то, что ты мое вдохновение', 'За то, что ты мое спокойствие', 'За то, что ты моя слабость', 'За то, что ты мой fire', 'За то, что ты мой heartbeat',
  'За то, что ты украшаешь мою жизнь', 'За то, что ты даешь мне силы', 'За то, что ты наполняешь меня счастьем', 'За то, что ты мой самый красивый выбор', 'За то, что ты делаешь меня лучше',
  'За то, что я могу любить именно тебя', 'За то, что мне повезло встретить тебя', 'За все твои маленькие детали', 'За каждое наше воспоминание', 'За нашу историю',
  'За то, что это только начало'
];

const photoPool = [
  { src: 'assets/photos/blue-outfit.jpg', caption: 'Потому что ты невероятно красивая.' },
  { src: 'assets/photos/elevator.jpg', caption: 'Потому что даже в обычных моментах ты выглядишь волшебно.' },
  { src: 'assets/photos/flowers.jpg', caption: 'Потому что ты заслуживаешь самые красивые цветы.' },
  { src: 'assets/photos/snow-dog.jpg', caption: 'Потому что с тобой хочется проживать все сезоны.' },
  { src: 'assets/photos/car-close.jpg', caption: 'Потому что я люблю смотреть на тебя и улыбаться.' },
  { src: 'assets/photos/bathrobes.jpg', caption: 'Потому что с тобой уютно даже молчать.' },
  { src: 'assets/photos/lou-lou.jpg', caption: 'Потому что рядом с тобой каждый вечер — особенный.' },
  { src: 'assets/photos/gym.jpg', caption: 'Потому что ты вдохновляешь меня во всем.' }
];

const timeContent = {
  morning: {
    label: 'утро',
    title: 'Просыпаться и знать, что ты есть у меня — уже счастье',
    text: 'Ты делаешь каждое мое утро добрее, теплее и светлее.',
    theme: 'morning'
  },
  day: {
    label: 'день',
    title: 'Даже самый обычный день становится лучшим, если в нем есть ты',
    text: 'С тобой хочется жить, смеяться, гулять и просто быть рядом.',
    theme: 'day'
  },
  evening: {
    label: 'вечер',
    title: 'Самые красивые вечера — те, что с тобой',
    text: 'Когда солнце садится, я особенно чувствую, как мне повезло с тобой.',
    theme: 'evening'
  },
  night: {
    label: 'ночь',
    title: 'Ночью я думаю о тебе и улыбаюсь',
    text: 'Ты моя самая нежная мысль перед сном и самое красивое чувство внутри.',
    theme: 'night'
  }
};

const mainContent = document.getElementById('mainContent');
const openGiftButton = document.getElementById('openGift');
const music = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const heartsLayer = document.querySelector('.floating-hearts');
const reasonGrid = document.getElementById('reasonsGrid');
const reasonPhoto = document.getElementById('reasonPhoto');
const reasonCaption = document.getElementById('reasonCaption');
const mapPin = document.getElementById('mapPin');
const placePopup = document.getElementById('placePopup');
const envelopeButton = document.getElementById('envelopeButton');
const letterCard = document.getElementById('letterCard');
const timeTabs = document.querySelectorAll('.time-tab');
const timeLabel = document.getElementById('timeLabel');
const timeTitle = document.getElementById('timeTitle');
const timeText = document.getElementById('timeText');

function spawnHeart() {
  const heart = document.createElement('span');
  heart.className = 'heart';
  heart.textContent = ['💗', '💕', '💖', '🌸'][Math.floor(Math.random() * 4)];
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.animationDuration = `${7 + Math.random() * 5}s`;
  heart.style.fontSize = `${14 + Math.random() * 20}px`;
  heartsLayer.appendChild(heart);
  setTimeout(() => heart.remove(), 12000);
}

let heartTimer = null;
function startHearts() {
  if (heartTimer) return;
  for (let i = 0; i < 14; i += 1) setTimeout(spawnHeart, i * 140);
  heartTimer = setInterval(spawnHeart, 650);
}

function playMusic() {
  music.play().then(() => {
    musicToggle.textContent = '❚❚ Пауза';
  }).catch(() => {
    musicToggle.textContent = '▶ Включить музыку';
  });
}

openGiftButton.addEventListener('click', () => {
  document.body.classList.add('body-open');
  document.getElementById('intro').style.display = 'none';
  mainContent.classList.remove('hidden');
  startHearts();
  playMusic();
  setTimeout(() => {
    document.querySelector('.hero')?.scrollIntoView({ behavior: 'smooth' });
  }, 120);
});

musicToggle.addEventListener('click', () => {
  if (music.paused) {
    playMusic();
  } else {
    music.pause();
    musicToggle.textContent = '▶ Включить музыку';
  }
});

music.addEventListener('pause', () => {
  musicToggle.textContent = '▶ Включить музыку';
});

music.addEventListener('play', () => {
  musicToggle.textContent = '❚❚ Пауза';
});

reasons.forEach((reason, index) => {
  const button = document.createElement('button');
  button.className = 'reason-pill';
  button.innerHTML = `<span class="reason-number">${index + 1}</span>${reason}`;
  button.addEventListener('click', () => {
    document.querySelectorAll('.reason-pill.active').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const photo = photoPool[index % photoPool.length];
    reasonPhoto.src = photo.src;
    reasonCaption.textContent = `${reason}. ${photo.caption}`;
  });
  reasonGrid.appendChild(button);
});

document.querySelector('.reason-pill')?.classList.add('active');

mapPin.addEventListener('click', () => {
  placePopup.classList.toggle('visible');
});

envelopeButton.addEventListener('click', () => {
  envelopeButton.classList.toggle('open');
  letterCard.classList.toggle('visible');
});

function setTime(timeKey) {
  const info = timeContent[timeKey];
  timeLabel.textContent = info.label;
  timeTitle.textContent = info.title;
  timeText.textContent = info.text;
  document.body.classList.remove('theme-morning', 'theme-day', 'theme-evening', 'theme-night');
  document.body.classList.add(`theme-${info.theme}`);
  timeTabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.time === timeKey));
}

timeTabs.forEach((tab) => {
  tab.addEventListener('click', () => setTime(tab.dataset.time));
});
setTime('morning');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('is-visible');
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
