const startButton = document.getElementById('startButton');
const introScreen = document.getElementById('introScreen');
const balloonsScreen = document.getElementById('balloonsScreen');
const balloonContainer = document.getElementById('balloonContainer');
const balloonsCounter = document.getElementById('balloonsCounter');
const dedicationScreen = document.getElementById('dedicationScreen');
const musicPlayer = document.getElementById('musicPlayer');

const balloonColors = ['#ff7fbf', '#ffcf6d', '#8bc34a', '#5dade2', '#a569bd', '#f39c12', '#ec7063', '#48c9b0'];
const musicVideos = ['3AtDnEC4zak', 'v2AC41dglnM', 'JGwWNGJdvx8', 'LsoLEjrDogU', '2Vv-BfVoq4g'];

let poppedCount = 0;
let balloonMovers = [];

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function createBalloon(index) {
  const balloon = document.createElement('button');
  balloon.type = 'button';
  balloon.className = 'balloon';
  balloon.style.backgroundColor = balloonColors[index % balloonColors.length];
  balloon.style.left = `${randomBetween(8, 82)}%`;
  balloon.style.top = `${randomBetween(8, 70)}%`;
  balloon.style.transform = `translate(-50%, -50%) rotate(${randomBetween(-12, 12)}deg)`;
  balloon.dataset.index = index;

  balloon.addEventListener('click', () => popBalloon(balloon));

  balloonContainer.appendChild(balloon);

  const mover = setInterval(() => {
    if (!balloon.parentElement) {
      clearInterval(mover);
      return;
    }

    balloon.style.left = `${randomBetween(5, 90)}%`;
    balloon.style.top = `${randomBetween(5, 75)}%`;
    balloon.style.transform = `translate(-50%, -50%) rotate(${randomBetween(-15, 15)}deg)`;
  }, 1400 + Math.random() * 1200);

  balloonMovers.push(mover);
}

function popBalloon(balloon) {
  if (balloon.classList.contains('pop')) return;

  balloon.classList.add('pop');
  poppedCount += 1;
  balloonsCounter.textContent = `Palloncini scoppiati: ${poppedCount} / 17`;

  setTimeout(() => {
    balloon.remove();
  }, 300);

  if (poppedCount === 17) {
    setTimeout(() => showDedication(), 800);
  }
}

function startExperience() {
  introScreen.classList.add('hidden');
  balloonsScreen.classList.remove('hidden');

  for (let i = 0; i < 17; i += 1) {
    createBalloon(i);
  }
}

function showDedication() {
  balloonsScreen.classList.add('hidden');
  dedicationScreen.classList.remove('hidden');
  displayRandomMusic();
}

function displayRandomMusic() {
  const songId = musicVideos[Math.floor(Math.random() * musicVideos.length)];
  const embedUrl = `https://www.youtube.com/embed/${songId}?autoplay=1&controls=1&rel=0`;
  musicPlayer.innerHTML = `
    <iframe width="100%" height="230" src="${embedUrl}" title="Musica di compleanno" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
  `;
}

startButton.addEventListener('click', startExperience);
