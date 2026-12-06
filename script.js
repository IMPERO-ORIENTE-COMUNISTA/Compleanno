const startButton = document.getElementById('startButton');
const introScreen = document.getElementById('introScreen');
const balloonsScreen = document.getElementById('balloonsScreen');
const balloonContainer = document.getElementById('balloonContainer');
const balloonsCounter = document.getElementById('balloonsCounter');
const dedicationScreen = document.getElementById('dedicationScreen');
const musicPlayer = document.getElementById('musicPlayer');

const balloonImages = [
  'immagini/palloncino_giallo.png',
  'immagini/palloncino_rosso.png',
  'immagini/palloncino_verde.png'
];

const musicFiles = [
  'music/12 to 12 [sombr].mp3',
  'music/All I Wanted [Panamore].mp3',
  'music/ANGELS [Chase Atlantic].mp3',
  'music/Arms Around You (feat. Maluma & Swae Lee).mp3',
  'music/Baby I\'m Yours [Artic Monkeys].mp3',
  'music/Blink [Corbyn Besson].mp3',
  'music/BLUE [Billie Eilish].mp3',
  'music/come closer [sombr].mp3',
  'music/dance with me [Lucidbeatz].mp3',
  'music/DIE FOR ME [Chase atlantic].mp3',
  'music/DJ Got Us Fallin\' In Love [Usher].mp3',
  'music/face to face [Alice Shone].mp3',
  'music/GIRLS [The Kid LAROI].mp3',
  'music/Good Luck, Babe! [Champell Roan].mp3',
  'music/HER [Chase Atlantic].mp3',
  'music/her [JVKE].mp3',
  'music/i like the way you kiss me [Artemas].mp3',
  'music/I Wanna Be Yours [Artic Monkeys].mp3',
  'music/if u think i\'m pretty [Artemas].mp3',
  'music/Love Me Not [Ravyn Lenae].mp3',
  'music/Maui Wowie [Kid Cudi].mp3',
  'music/Mmm Yeah [Austin Mahore].mp3',
  'music/Moonlight [Chase Atlantic].mp3',
  'music/My Love Mine All Mine [Mitski].mp3',
  'music/NIGHTS LIKE THIS [The Kid LAROI].mp3',
  'music/Pretty Girl [Clairo].mp3',
  'music/R U Mine[Artic Monkeys].mp3',
  'music/Right Here [Chase Atlantic].mp3',
  'music/Shut up My Moms Calling [Hotel Ugly].mp3',
  'music/southbound [Artemas].mp3',
  'music/this is what falling in love feels like [JVKE].mp3',
  'music/Until I Found You [Stephen Sanchez].mp3',
  'music/YOU [Chase Atlantic].mp3'
];

const audioTracks = musicFiles.map((src) => ({
  src,
  title: src
    .split('/')
    .pop()
    .replace(/\.[^/.]+$/, '')
}));

let poppedCount = 0;
const balloonPositions = [];
let currentTrack = null;
let availableTrackIndexes = [];
// Percorso principale del progetto.
// Funziona anche quando il sito è pubblicato su GitHub Pages.
const PROJECT_BASE_URL = new URL('./', document.currentScript.src);

function assetUrl(path) {
  return new URL(path, PROJECT_BASE_URL).href;
}
function playTrack(track) {
  const playerContainer = document.getElementById('musicPlayer');

  playerContainer.innerHTML = `
    <audio id="audioPlayer" controls preload="metadata" style="width:100%;">
      Il tuo browser non supporta la riproduzione audio.
    </audio>
  `;

  const audioElement = document.getElementById('audioPlayer');
  const titleElement = document.getElementById('trackTitle');

  titleElement.textContent = track.title;

  audioElement.onerror = () => {
    titleElement.textContent = `Impossibile caricare: ${track.title}`;
    console.error('Errore caricamento audio:', audioElement.src);
  };

  // Percorso corretto anche su GitHub Pages
  audioElement.src = assetUrl(track.src);
  audioElement.load();

  audioElement.play().catch(error => {
    console.info('Premi Play nel lettore musicale.', error);
  });
}

function playRandomTrack() {
  if (!availableTrackIndexes.length) {
    availableTrackIndexes = audioTracks.map((_, index) => index);
  }
  const randomIndex = Math.floor(Math.random() * availableTrackIndexes.length);
  const trackIndex = availableTrackIndexes.splice(randomIndex, 1)[0];
  currentTrack = audioTracks[trackIndex];
  playTrack(currentTrack);
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function isTooClose(left, top) {
  return balloonPositions.some(pos => {
    const dx = pos.left - left;
    const dy = pos.top - top;
    return Math.hypot(dx, dy) < 14;
  });
}

function getBalloonPosition() {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const left = randomBetween(10, 88);
    const top = randomBetween(12, 70);
    if (!isTooClose(left, top)) {
      balloonPositions.push({ left, top });
      return { left, top };
    }
  }
  const fallbackLeft = randomBetween(10, 88);
  const fallbackTop = randomBetween(12, 70);
  balloonPositions.push({ left: fallbackLeft, top: fallbackTop });
  return { left: fallbackLeft, top: fallbackTop };
}

function createBalloon(index) {
  const balloon = document.createElement('button');
  balloon.type = 'button';
  balloon.className = 'balloon';
  const { left, top } = getBalloonPosition();
  balloon.style.left = `${left}%`;
  balloon.style.top = `${top}%`;
  balloon.style.transform = `translate(-50%, -50%) rotate(${randomBetween(-8, 8)}deg)`;
  balloon.style.animationDuration = `${3.8 + Math.random() * 1.4}s`;
  balloon.style.animationDelay = `${Math.random() * 1.2}s`;
  balloon.style.zIndex = `${10 + (index % 2)}`;
  balloon.dataset.index = index;

  const selectedImage = balloonImages[Math.floor(Math.random() * balloonImages.length)];
  balloon.style.backgroundImage = `url("${assetUrl(selectedImage)}")`;

  balloon.addEventListener('click', () => popBalloon(balloon));

  balloonContainer.appendChild(balloon);
}

function popBalloon(balloon) {
  if (balloon.classList.contains('pop')) return;

  balloon.classList.add('pop');
  poppedCount += 1;
  balloonsCounter.textContent = `Palloncini scoppiati: ${poppedCount} / 17`;

  const popSound = new Audio(assetUrl('music/pop.mp3'));
  popSound.volume = 0.6;
  popSound.play().catch(() => {});

  const balloonRect = balloon.getBoundingClientRect();
  const fragCount = 16;
  
  let baseColor = '#ff3366'; 
  const bgImage = balloon.style.backgroundImage;

  if (bgImage.includes('palloncino_giallo')) {
    baseColor = '#ffd700'; 
  } else if (bgImage.includes('palloncino_verde')) {
    baseColor = '#32cd32'; 
  } else if (bgImage.includes('palloncino_rosso')) {
    baseColor = '#ff3366'; 
  }

  for (let i = 0; i < fragCount; i += 1) {
    const fragment = document.createElement('div');
    fragment.className = 'burst-fragment';
    
    fragment.style.left = `${balloonRect.left + balloonRect.width / 2}px`;
    fragment.style.top = `${balloonRect.top + balloonRect.height / 2}px`;
    
    const size = Math.round(Math.random() * 10 + 4);
    fragment.style.width = `${size}px`;
    fragment.style.height = `${size}px`;
    fragment.style.backgroundColor = baseColor; 
    fragment.style.borderRadius = '50%';

    const angle = (i / fragCount) * Math.PI * 2 + (Math.random() * 0.4 - 0.2);
    const distance = Math.random() * 120 + 60;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;

    fragment.style.setProperty('--tx', `${tx}px`);
    fragment.style.setProperty('--ty', `${ty}px`);

    document.body.appendChild(fragment);
    setTimeout(() => fragment.remove(), 500);
  }

  balloon.style.visibility = 'hidden';
  setTimeout(() => balloon.remove(), 380);

  if (poppedCount === 17) {
    startBalloonStorm();
  }
}
// --- FUNZIONE PER L'ORDA DI PALLONCINI FINALE INTERATTIVA (VERSIONE CORRETTA AL 100%) ---
function startBalloonStorm() {
  const stormDuration = 3500; // Durata esatta richiesta: 3.5 secondi
  const intervalTime = 65;

  // Nascondiamo subito lo schermo di gioco per mostrare solo lo sfondo pulito della pagina
  balloonsScreen.classList.add('hidden');
  
  const stormInterval = setInterval(() => {
    const stormBalloon = document.createElement('div');
    stormBalloon.className = 'storm-balloon';
    
    const selectedImage = balloonImages[Math.floor(Math.random() * balloonImages.length)];
    stormBalloon.style.backgroundImage = `url("${assetUrl(selectedImage)}")`;
    
    // Posizionamento laterale sicuro per schermi mobile
    const safeLeft = Math.random() * (85 - 15) + 15;
    stormBalloon.style.left = `${safeLeft}%`;
    
    const scale = Math.random() * (1.25 - 0.85) + 0.85;
    const duration = Math.random() * (3.0 - 1.8) + 1.8;
    
    stormBalloon.style.setProperty('--scale', scale);
    stormBalloon.style.animationDuration = `${duration}s`;
    
    const randRot = Math.random() * (15 - (-15)) + (-15);
    stormBalloon.style.setProperty('--rand-rot', `${randRot}deg`);

    let autoBurstTimeout;

    // Funzione interna per attivare lo scoppio
    function triggerBurst(e) {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }

      if (!stormBalloon.parentNode) return; // Se è già scoppiato, esce subito

      // Blocca lo scoppio automatico in cima se l'utente lo ha colpito prima
      if (autoBurstTimeout) {
        clearTimeout(autoBurstTimeout);
      }

      const popSound = new Audio(assetUrl('music/pop.mp3'));
      popSound.volume = 0.4; 
      popSound.play().catch(() => {});

      const rect = stormBalloon.getBoundingClientRect();
      
      let baseColor = '#ff3366';
      if (selectedImage.includes('giallo')) baseColor = '#ffd700';
      else if (selectedImage.includes('verde')) baseColor = '#32cd32';

      const fragCount = 8; 
      for (let i = 0; i < fragCount; i += 1) {
        const fragment = document.createElement('div');
        fragment.className = 'burst-fragment';
        fragment.style.left = `${rect.left + rect.width / 2}px`;
        fragment.style.top = `${rect.top + rect.height / 2}px`;
        
        const size = Math.round(Math.random() * 8 + 4);
        fragment.style.width = `${size}px`;
        fragment.style.height = `${size}px`;
        fragment.style.backgroundColor = baseColor;
        fragment.style.borderRadius = '50%';

        const angle = (i / fragCount) * Math.PI * 2;
        const distance = Math.random() * 80 + 30;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;

        fragment.style.setProperty('--tx', `${tx}px`);
        fragment.style.setProperty('--ty', `${ty}px`);

        document.body.appendChild(fragment);
        setTimeout(() => fragment.remove(), 500);
      }

      stormBalloon.remove();
    }

    // IMPORTANTISSIMO: Aggiungiamo i listener solo ORA che la funzione triggerBurst è stata dichiarata
    stormBalloon.addEventListener('click', triggerBurst);
    stormBalloon.addEventListener('touchstart', triggerBurst, { passive: false });

    // Inseriamo il palloncino nel documento
    document.body.appendChild(stormBalloon);

    // Salviamo il timer dello scoppio automatico in cima
    autoBurstTimeout = setTimeout(() => {
      triggerBurst();
    }, (duration * 1000) - 200); 

    // Rimozione finale di sicurezza
    setTimeout(() => {
      if (stormBalloon.parentNode) stormBalloon.remove();
    }, duration * 1000);

  }, intervalTime);

  // Fine della pioggia di palloncini dopo 3.5 secondi
  setTimeout(() => {
    clearInterval(stormInterval);
    
    // Mostra la dedica attivando l'effetto di transizione CSS in entrata
    dedicationScreen.classList.remove('hidden');
    dedicationScreen.classList.add('fade-in-transition');

    // La musica parte ESATTAMENTE dopo 0.1 secondi (100 millisecondi) dalla fine dell'onda
    setTimeout(() => {
      displayRandomMusic();
    }, 100);

  }, stormDuration);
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

function changeSong() {
  playRandomTrack();
}

function displayRandomMusic() {
  availableTrackIndexes = audioTracks.map((_, index) => index);
  currentTrack = null;
  playRandomTrack();
}

startButton.addEventListener('click', startExperience);
const changeSongButton = document.getElementById('changeSongButton');
if (changeSongButton) {
  changeSongButton.addEventListener('click', changeSong);
}
// ==========================================
// --- LOGICA REVISIONATA MINI-GIOCHI -----
// ==========================================
let arcadeScoreTotal = 0;
let arcadeTimerInterval = null;
let arcadeGameInterval = null;
let isArcadeGameRunning = false;

const blurContainer = document.getElementById('blurContainer');
const stopSingleGameBtn = document.getElementById('stopSingleGameBtn');

function updateArcadeHUD(timeLeft) {
  document.getElementById('arcadeTimer').textContent = `${timeLeft}s`;
  document.getElementById('arcadeScore').textContent = arcadeScoreTotal;
}

// Interrompe SOLO il singolo gioco attivo rimettendo a fuoco lo schermo
function stopCurrentArcadeGame() {
  isArcadeGameRunning = false;
  clearInterval(arcadeTimerInterval);
  clearInterval(arcadeGameInterval);
  
  // Rimuove la sfocatura dalla dedica
  blurContainer.classList.remove('active-blur');
  // Nasconde il tasto di arresto singolo
  stopSingleGameBtn.classList.add('hidden');
  
  document.querySelectorAll('.storm-balloon, .horizontal-balloon, .arcade-static-balloon').forEach(el => el.remove());
  document.querySelectorAll('.game-btn').forEach(btn => btn.disabled = false);
}

// Configura l'avvio, applicando la sfocatura immediata sulla dedica
function startArcadeCountdown(onEndCallback) {
  if (isArcadeGameRunning) stopCurrentArcadeGame();
  
  isArcadeGameRunning = true;
  document.querySelectorAll('.game-btn').forEach(btn => btn.disabled = true);
  document.getElementById('arcadeGameOver').classList.add('hidden');
  
  // Attiva l'effetto sfocatura sullo sfondo della dedica
  blurContainer.classList.add('active-blur');
  // Mostra il tasto per terminare il singolo livello
  stopSingleGameBtn.classList.remove('hidden');

  let timeLeft = 30;
  updateArcadeHUD(timeLeft);

  arcadeTimerInterval = setInterval(() => {
    timeLeft -= 1;
    updateArcadeHUD(timeLeft);

    if (timeLeft <= 0) {
      stopCurrentArcadeGame();
      onEndCallback();
    }
  }, 1000);
}

function arcadePopEffect(balloon, selectedImage, isStatic = false) {
  const popSound = new Audio(assetUrl('music/pop.mp3'));
  popSound.volume = 0.4;
  popSound.play().catch(() => {});

  const rect = balloon.getBoundingClientRect();
  let baseColor = '#ff3366';
  if (selectedImage.includes('giallo')) baseColor = '#ffd700';
  else if (selectedImage.includes('verde')) baseColor = '#32cd32';

  const fragCount = 8;
  for (let i = 0; i < fragCount; i += 1) {
    const fragment = document.createElement('div');
    fragment.className = 'burst-fragment';
    fragment.style.left = `${rect.left + rect.width / 2}px`;
    fragment.style.top = `${rect.top + rect.height / 2}px`;
    
    const size = Math.round(Math.random() * 8 + 4);
    fragment.style.width = `${size}px`;
    fragment.style.height = `${size}px`;
    fragment.style.backgroundColor = baseColor;
    fragment.style.borderRadius = '50%';

    const angle = (i / fragCount) * Math.PI * 2;
    const distance = Math.random() * 80 + 30;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;

    fragment.style.setProperty('--tx', `${tx}px`);
    fragment.style.setProperty('--ty', `${ty}px`);
    document.body.appendChild(fragment);
    setTimeout(() => fragment.remove(), 500);
  }

  arcadeScoreTotal += 1;
  document.getElementById('arcadeScore').textContent = arcadeScoreTotal;

  balloon.remove();
  
  if (isStatic && isArcadeGameRunning) {
    spawnStaticArcadeBalloon();
  }
}

// 1. CLASSIC RESPAWN
function spawnStaticArcadeBalloon() {
  if (!isArcadeGameRunning) return;
  const balloon = document.createElement('button');
  balloon.className = 'balloon arcade-static-balloon';
  
  const left = randomBetween(15, 85);
  const top = randomBetween(15, 80);
  balloon.style.left = `${left}%`;
  balloon.style.top = `${top}%`;
  balloon.style.transform = `translate(-50%, -50%) scale(1.1)`;
  
  const selectedImage = balloonImages[Math.floor(Math.random() * balloonImages.length)];
  balloon.style.backgroundImage = `url("${assetUrl(selectedImage)}")`;

  const trigger = (e) => {
    e.preventDefault();
    arcadePopEffect(balloon, selectedImage, true);
  };
  balloon.addEventListener('click', trigger);
  balloon.addEventListener('touchstart', trigger, { passive: false });

  document.body.appendChild(balloon);
}

function startMiniGame1() {
  startArcadeCountdown(() => {
    document.getElementById('arcadeGameOver').classList.remove('hidden');
    document.getElementById('finalScoreText').textContent = arcadeScoreTotal;
  });
  for (let i = 0; i < 8; i++) {
    spawnStaticArcadeBalloon();
  }
}

// 2. ORDA VERTICALE
function startMiniGame2() {
  startArcadeCountdown(() => {
    document.getElementById('arcadeGameOver').classList.remove('hidden');
    document.getElementById('finalScoreText').textContent = arcadeScoreTotal;
  });

  arcadeGameInterval = setInterval(() => {
    const balloon = document.createElement('div');
    balloon.className = 'storm-balloon';
    const selectedImage = balloonImages[Math.floor(Math.random() * balloonImages.length)];
    balloon.style.backgroundImage = `url("${assetUrl(selectedImage)}")`;
    
    const safeLeft = Math.random() * (85 - 15) + 15;
    balloon.style.left = `${safeLeft}%`;
    
    const scale = Math.random() * (1.25 - 0.85) + 0.85;
    const duration = Math.random() * (2.8 - 1.6) + 1.6;
    balloon.style.setProperty('--scale', scale);
    balloon.style.animationDuration = `${duration}s`;
    balloon.style.setProperty('--rand-rot', `${randomBetween(-15, 15)}deg`);

    let autoTimeout = setTimeout(() => { if(balloon.parentNode) balloon.remove(); }, duration * 1000);

    const trigger = (e) => {
      clearTimeout(autoTimeout);
      arcadePopEffect(balloon, selectedImage, false);
    };
    balloon.addEventListener('click', trigger);
    balloon.addEventListener('touchstart', trigger, { passive: false });

    document.body.appendChild(balloon);
  }, 190);
}

// 3. ORDA ORIZZONTALE
function startMiniGame3() {
  startArcadeCountdown(() => {
    document.getElementById('arcadeGameOver').classList.remove('hidden');
    document.getElementById('finalScoreText').textContent = arcadeScoreTotal;
  });

  arcadeGameInterval = setInterval(() => {
    const balloon = document.createElement('div');
    balloon.className = 'horizontal-balloon';
    const selectedImage = balloonImages[Math.floor(Math.random() * balloonImages.length)];
    balloon.style.backgroundImage = `url("${assetUrl(selectedImage)}")`;
    
    const safeTop = Math.random() * (80 - 15) + 15;
    balloon.style.top = `${safeTop}%`;
    
    const scale = Math.random() * (1.25 - 0.85) + 0.85;
    const duration = Math.random() * (3.2 - 1.8) + 1.8;
    balloon.style.setProperty('--scale', scale);
    balloon.style.animationDuration = `${duration}s`;
    balloon.style.setProperty('--rand-rot', `${randomBetween(-15, 15)}deg`);

    let autoTimeout = setTimeout(() => { if(balloon.parentNode) balloon.remove(); }, duration * 1000);

    const trigger = (e) => {
      clearTimeout(autoTimeout);
      arcadePopEffect(balloon, selectedImage, false);
    };
    balloon.addEventListener('click', trigger);
    balloon.addEventListener('touchstart', trigger, { passive: false });

    document.body.appendChild(balloon);
  }, 190);
}

document.getElementById('game1Btn').addEventListener('click', startMiniGame1);
document.getElementById('game2Btn').addEventListener('click', startMiniGame2);
document.getElementById('game3Btn').addEventListener('click', startMiniGame3);

// Ascoltatore per il tasto Termina Gioco Singolo (Azzera i timer correnti ma mantiene i punti salvati)
stopSingleGameBtn.addEventListener('click', () => {
  stopCurrentArcadeGame();
  document.getElementById('arcadeTimer').textContent = "0s";
});

// Tasto Concludi Sessione definitiva
document.getElementById('endArcadeBtn').addEventListener('click', () => {
  stopCurrentArcadeGame(); 
  document.getElementById('arcadeGameOver').classList.remove('hidden');
  document.getElementById('finalScoreText').textContent = arcadeScoreTotal;
  alert(`Sessione conclusa! Punteggio totale: ${arcadeScoreTotal} punti! 🎉`);
});

// Gestione Tendina Aperta/Chiusa
const toggleArcadeBtn = document.getElementById('toggleArcadeBtn');
const arcadePanelRight = document.getElementById('arcadePanelRight');

toggleArcadeBtn.addEventListener('click', () => {
  arcadePanelRight.classList.toggle('open');
  if (arcadePanelRight.classList.contains('open')) {
    toggleArcadeBtn.textContent = '❌ Chiudi';
  } else {
    toggleArcadeBtn.textContent = '🕹️ Giochi';
  }
});
