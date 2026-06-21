/* =========================================
   PIXEL HEART CATCH - GAME ENGINE (TRUE PIXEL-ART SPRITES)
   ============================= */

(() => {
  'use strict';

  const SPRITES = {
    girlPalette: {
      "k": "#241420", "B": "#2c3450", "b": "#3d4868", "n": "#1c2238", "x": "#0f1320",
      "H": "#8c2540", "h": "#b8395c", "D": "#6e1c33", "s": "#ffe3cc", "S": "#f0c8a8",
      "e": "#7a1f33", "E": "#3a1018", "L": "#ffffff", "r": "#ff9bb0", "m": "#a83344",
      "R": "#c9304f", "v": "#8c2038", "j": "#2c3450", "J": "#3d4868", "w": "#ffffff",
      "g": "#9a96a0", "G": "#7e7a86", "p": "#ffe3cc", "o": "#1c1620", "O": "#2e2530"
    },
    girlStand: [
      "...........................",
      "...........kkkk............",
      ".........kkBBBBkk..........",
      ".......kkBBbbbbBBkk........",
      "......kBBbbbbbbbbBBk.......",
      ".....kBbbbbbbbbbbbbBk......",
      "....kBbbbbbbbbbbbbbbBk.....",
      "...kBbbbbnnnnnnbbbbbBk.....",
      "...kBbbbnxxxxnnbbbbbBk.....",
      "..kBHHHHHHHHHHHHHHHHHBk....",
      ".kHHhhhhHHHHHHHHHhhhHHk....",
      ".kHhhhhhHHHHHHHHHhhhhHk....",
      "kHhhhhsssssssssssshhHHk....",
      "kHhhssssssssssssssshHHk....",
      "kHhssskEEsssssskEEsshHk....",
      "kHhsssEELssssssEELssshk....",
      "kHhssskEksssssskEksssshk...",
      "kHhssssssssssssssssssshk...",
      "kHhssssrssssssssrsssshk....",
      "kHhsssssssmmmsssssssshk....",
      ".kHsssssssssssssssssHk.....",
      ".kHHsssssssssssssHHHk......",
      "..kHHDssssssssDDHHk........",
      "...kDDDssssssDDDk..........",
      "....kDDDD..DDDDk...........",
      "......kkRRkRRkk............",
      ".......kRRrvRRk............",
      "......pkRRrvRRkp...........",
      ".....ppkRRRRRRkpp..........",
      "....pppkjjjjjjkpppp........",
      "...ppppkjJJJJjkppppp.......",
      "..pppkkjJJwwJJjkkppp.......",
      "...ppkjJJJJJJjkpp..........",
      "...ppkjjjjjjjjkpp..........",
      "....kkjjggggggjkkk.........",
      "....kjgggGGGGgggjk.........",
      "....kjggGGGGGGggjk.........",
      "....kjgggggggggjk..........",
      "....kjgggggggggjk..........",
      ".....ko......ok............",
      ".....ko......ok............",
      "....kooko...okook..........",
      "....OOOOk...kOOOO..........",
    ],
    girlWalk: [
      "...........................",
      "...........kkkk............",
      ".........kkBBBBkk..........",
      ".......kkBBbbbbBBkk........",
      "......kBBbbbbbbbbBBk.......",
      ".....kBbbbbbbbbbbbbBk......",
      "....kBbbbbbbbbbbbbbbBk.....",
      "...kBbbbbnnnnnnbbbbbBk.....",
      "...kBbbbnxxxxnnbbbbbBk.....",
      "..kBHHHHHHHHHHHHHHHHHBk....",
      ".kHHhhhhHHHHHHHHHhhhHHk....",
      ".kHhhhhhHHHHHHHHHhhhhHk....",
      "kHhhhhsssssssssssshhHHk....",
      "kHhhssssssssssssssshHHk....",
      "kHhssskEEsssssskEEsshHk....",
      "kHhsssEELssssssEELssshk....",
      "kHhssskEksssssskEksssshk...",
      "kHhssssssssssssssssssshk...",
      "kHhssssrssssssssrsssshk....",
      "kHhsssssssmmmsssssssshk....",
      ".kHsssssssssssssssssHk.....",
      ".kHHsssssssssssssHHHk......",
      "..kHHDssssssssDDHHk........",
      "...kDDDssssssDDDk..........",
      "....kDDDD..DDDDk...........",
      "......kkRRkRRkk............",
      ".......kRRrvRRk............",
      "......pkRRrvRRkp...........",
      ".....ppkRRRRRRkpp..........",
      "....pppkjjjjjjkpppp........",
      "...ppppkjJJJJjkppppp.......",
      "..pppkkjJJwwJJjkkppp.......",
      "...ppkjJJJJJJjkpp..........",
      "...ppkjjjjjjjjkpp..........",
      "....kkjjggggggjkkk.........",
      "....kjgggGGGGgggjk.........",
      "....kjggGGGGGGggjk.........",
      "....kjgggggggggjk..........",
      "....kjgggggggggjk..........",
      ".....ok......ko............",
      "....ok........ok...........",
      "...kook......kook..........",
      "...OOOk......kOOO..........",
    ],
    heartShape: [
      "..kkk...kkk..",
      ".krrk.k.krrk.",
      "krrrkk.kkrRrk",
      "krwrrkkkrrRRk",
      "krrrrrrrrrRRk",
      "krrrrrrrrrRRk",
      ".krrrrrrrRRk.",
      "..krrrrrRRk..",
      "...krrrRRk...",
      "....krRRk....",
      ".....kRk.....",
      "............."
    ],
    heartPaletteNormal: { "k": "#7a1f3d", "r": "#ff84a8", "R": "#ff5c8f", "d": "#d6437a", "w": "#ffffff" },

    heartPaletteBonus:  { "k": "#8a5a00", "r": "#ffe07a", "R": "#ffd84a", "d": "#e0a800", "w": "#fffceb" },
    heartPaletteBomb:   { "k": "#2a1a30", "r": "#9c7aa8", "R": "#7a5a8a", "d": "#5a3a6a", "w": "#c9b3d4" },
    catSprite: [
      ".......kk.......",
      "......koOk......",
      ".....koOOOk.....",
      "....kOooooOk....",
      "...kOoo..ooOk...",
      "..kOoowoookOOk..",
      ".kOoooppoooOOOk.",
      "kOoooooooooOOOk.",
      "kOOOOOOOOOOOOk..",
      ".kOOk..k.kOOk...",
      "..kk....k.kk...."
    ],
    catPalette: { "k": "#3a1f3d", "o": "#f0c290", "O": "#d89a5f", "w": "#fff3e0", "p": "#ff9bb5" },
    lamppostSprite: [
      "..kk....",
      ".kyyk...",
      "kyyyyk..",
      ".kkkk...",
      "..kk....",
      "..kk....",
      "kkkkkk..",
      "..kk....",
      "..kk....",
      "..kk....",
      "..kk....",
      "..kk....",
      "..kk....",
      ".kkkk...",
    ],
    lamppostPalette: { "k": "#2c1f4a", "y": "#ffe07a" },
    benchSprite: [
      "k..k..k..k",
      "kkkkkkkkkk",
      "..........",
      "kkkkkkkkkk",
      "k........k",
      "k........k",
      "k........k",
    ],
    benchPalette: { "k": "#7a4a8a" },
  };

  // pre-pad sprite rows to equal width so indexing is safe
  function padGrid(rows) {
    const w = Math.max(...rows.map(r => r.length));
    return rows.map(r => r.padEnd(w, '.'));
  }
  SPRITES.girlStand = padGrid(SPRITES.girlStand);
  SPRITES.girlWalk = padGrid(SPRITES.girlWalk);
  SPRITES.heartShape = padGrid(SPRITES.heartShape);
  SPRITES.catSprite = padGrid(SPRITES.catSprite);
  SPRITES.lamppostSprite = padGrid(SPRITES.lamppostSprite);
  SPRITES.benchSprite = padGrid(SPRITES.benchSprite);

  // Generic pixel-grid renderer: draws each char cell as a px*px square.
  function drawPixelGrid(ctx, grid, palette, originX, originY, px, flipX = false) {
    const rows = grid.length;
    const cols = grid[0].length;
    for (let y = 0; y < rows; y++) {
      const row = grid[y];
      for (let x = 0; x < cols; x++) {
        const ch = row[x];
        if (ch === '.' || ch === undefined) continue;
        const color = palette[ch];
        if (!color) continue;
        const drawCol = flipX ? (cols - 1 - x) : x;
        ctx.fillStyle = color;
        // +0.5 overdraw avoids hairline seams from sub-pixel rounding
        ctx.fillRect(
          Math.round(originX + drawCol * px),
          Math.round(originY + y * px),
          px + 0.6,
          px + 0.6
        );
      }
    }
  }

  // ----------------------------- CANVAS SETUP ---------------------------------------------------------//
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const gamePanel = document.getElementById('game-panel');

  let CW = 0, CH = 0, DPR = 1;

  function resizeCanvas() {
    const rect = gamePanel.getBoundingClientRect();
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    CW = rect.width;
    CH = rect.height;
    canvas.width = Math.floor(CW * DPR);
    canvas.height = Math.floor(CH * DPR);
    canvas.style.width = CW + 'px';
    canvas.style.height = CH + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

    ctx.imageSmoothingEnabled = false;
    if (player) {
      player.groundY = CH - GROUND_HEIGHT;
      player.x = Math.min(player.x, CW - player.w / 2 - 10);
    }
    initBuildings();
    initStars();
  }

  // ----------------------------------------------------------DOM REFS----------------------------------------------------------//
  const scoreEl = document.getElementById('score-value');
  const comboEl = document.getElementById('combo-value');
  const comboBarFill = document.getElementById('combo-bar-fill');
  const comboTag = document.getElementById('combo-tag');
  const livesRow = document.getElementById('lives-row');
  const startScreen = document.getElementById('start-screen');

  const pauseScreen = document.getElementById('pause-screen');
  const gameoverCard = document.getElementById('gameover-card');
  const finalScoreEl = document.getElementById('final-score-value');
  const newBestTag = document.getElementById('newbest-tag');
  const startHighscoreEl = document.getElementById('start-highscore');

  const startBtn = document.getElementById('start-btn');
  const resumeBtn = document.getElementById('resume-btn');
  const restartFromPauseBtn = document.getElementById('restart-from-pause-btn');
  const retryBtn = document.getElementById('retry-btn');
  const menuBtn = document.getElementById('menu-btn');
  const pauseBtn = document.getElementById('pause-btn');

  const btnLeft = document.getElementById('btn-left');
  const btnRight = document.getElementById('btn-right');

  const soundTogglePanel = document.getElementById('sound-toggle-panel');
  const soundToggleGame = document.getElementById('sound-toggle-game');
  const soundIcon = document.getElementById('sound-icon');
  const soundLabel = document.getElementById('sound-label');

  // ----------------------------------------------------------CONSTANTS-----------------//

  const GROUND_HEIGHT = 70;
  const MAX_LIVES = 3;
  const HIGH_SCORE_KEY = 'pixelHeartCatch_highScore';

  const COMBO_TIERS = [
    { min: 0, label: '' },
    { min: 5, label: '✨ NICE! ✨' },
    { min: 10, label: '✨ GREAT! ✨' },
    { min: 12, label: '✨ AMAZING! ✨' },
    { min: 20, label: '🔥 ON FIRE! 🔥' },
    { min: 30, label: '👑 LEGENDARY! 👑' },
  ];

  // -----------------------STATE----------------------------------------------------------//

  let state = 'menu';
  let score = 0;
  let combo = 0;
  let bestCombo = 0;
  let lives = MAX_LIVES;
  let highScore = parseInt(localStorage.getItem(HIGH_SCORE_KEY) || '0', 10);
  let soundOn = true;

  let hearts = [];
  let particles = [];
  let floatingTexts = [];
  let clouds = [];
  let stars = [];
  let spawnTimer = 0;
  let spawnInterval = 1100;
  let elapsedMs = 0;
  let fallSpeedBase = 90;
  let lastTime = 0;
  let rafId = null;
  let shake = 0;
  let twinkleTime = 0;

  startHighscoreEl.textContent = String(highScore).padStart(5, '0');

  // --------AUDIO--------------------------------------------//

  let audioCtx = null;
  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  }

  function beep(freq, duration, type = 'square', volume = 0.18, slideTo = null, delay = 0) {
    if (!soundOn || !audioCtx) return;
    const t0 = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + duration);
    gain.gain.setValueAtTime(volume, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  const sfx = {
    catch: () => beep(520 + Math.random() * 80, 0.12, 'square', 0.15, 880),
    miss: () => beep(180, 0.28, 'sawtooth', 0.18, 80),
    combo: (n) => beep(440 + Math.min(n, 30) * 12, 0.1, 'triangle', 0.13, 1100),
    lifeLost: () => beep(220, 0.4, 'sawtooth', 0.2, 60),
    gameOver: () => {
      beep(300, 0.18, 'square', 0.18, 200, 0);
      beep(220, 0.18, 'square', 0.18, 140, 0.18);
      beep(140, 0.35, 'square', 0.2, 60, 0.36);
    },
    start: () => {
      beep(440, 0.08, 'square', 0.15, null, 0);
      beep(660, 0.08, 'square', 0.15, null, 0.08);
      beep(880, 0.14, 'square', 0.15, null, 0.16);
    },
    button: () => beep(600, 0.06, 'square', 0.1, 700),
  };

  function setSoundUI() {
    soundIcon.textContent = soundOn ? '🔊' : '🔇';
    soundLabel.textContent = soundOn ? 'SOUND ON' : 'SOUND OFF';
    soundToggleGame.textContent = soundOn ? '🔊' : '🔇';
  }

  function toggleSound() {
    soundOn = !soundOn;
    setSoundUI();
    if (soundOn) { ensureAudio(); sfx.button(); }
  }

  // ----------------------------------PLAYER ----------------------------------------------//

  const GIRL_COLS = SPRITES.girlStand[0].length;
  const GIRL_ROWS = SPRITES.girlStand.length;

  const player = {
    x: 0,
    y: 0,
    w: 86, 
    h: 0,  
    speed: 420,
    vx: 0,
    groundY: 0,
    facing: 1,
    walkCycle: 0,
    catchFlash: 0,
    moveLeft: false,
    moveRight: false,
  };
  player.h = player.w * (GIRL_ROWS / GIRL_COLS);

  function initPlayer() {
    player.x = CW / 2;
    player.groundY = CH - GROUND_HEIGHT;
  }

  // --------------------------BACKGROUND ELEMENTS--------------------------------//

  function initClouds() {
    clouds = [];
    for (let i = 0; i < 4; i++) {
      clouds.push({
        x: Math.random() * 1000,
        y: 20 + Math.random() * 70,
        w: 48 + Math.floor(Math.random() * 3) * 8,
        speed: 6 + Math.random() * 8,
      });
    }
  }

  function initStars() {
    stars = [];
    if (!CW) return;
    for (let i = 0; i < 22; i++) {

      stars.push({
        x: Math.random() * CW,
        y: Math.random() * CH * 0.4,
        size: Math.random() < 0.7 ? 3 : 5,
        phase: Math.random() * Math.PI * 2,
        speed: 1 + Math.random() * 1.5,
      });
    }
  }

  let buildings = [];
  function initBuildings() {
    if (!CW) return;
    buildings = [];
    const px = 8; 
    let x = -20;
    let i = 0;
    while (x < CW + 60) {
      const wBlocks = 5 + Math.floor(Math.random() * 6);
      const hBlocks = 10 + Math.floor(Math.random() * 18);
      const w = wBlocks * px;
      const h = hBlocks * px;
      buildings.push({
        x, w, h, px,
        far: i % 2 === 0,
        wBlocks, hBlocks,
        seed: Math.random(),
      });
      x += w + px;
      i++;
    }
  }

  // --------------------------HEART ENTITY-----------------------------------------------------//

  function spawnHeart() {

    const size = 36 + Math.floor(Math.random() * 3) * 6; 
    const speed = fallSpeedBase + Math.random() * 40;
    const isBonus = Math.random() < 0.12;
    const isBomb = !isBonus && Math.random() < 0.08;
    hearts.push({
      x: 30 + Math.random() * (CW - 60),
      y: -40,
      size,
      speed,
      vy: speed,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.8 + Math.random() * 1.2,
      swayAmt: 10 + Math.random() * 18,
      caught: false,
      type: isBonus ? 'bonus' : (isBomb ? 'bomb' : 'normal'),
    });
  }

  // -----------------------------PARTICLES & FLOATING TEXT--------------------------//

  function spawnCatchParticles(x, y, color) {
    for (let i = 0; i < 8; i++) {
      const ang = (Math.PI * 2 * i) / 8 + Math.random() * 0.4;
      const spd = 60 + Math.random() * 80;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.5 + Math.random() * 0.3,
        age: 0,
        size: 4 + Math.floor(Math.random() * 2) * 2,
        color,
      });
    }
  }

  function spawnFloatingText(x, y, text, color) {
    floatingTexts.push({ x, y, text, color, age: 0, life: 0.9 });
  }

  // ----------------------------------------------------------
  // UI UPDATES
  // ----------------------------------------------------------
  function updateScoreUI() {
    scoreEl.textContent = String(Math.floor(score)).padStart(5, '0');
  }

  function updateComboUI() {
    comboEl.textContent = 'x ' + combo;
    const pct = Math.min(100, (combo % 20) * 5 + (combo >= 20 ? 100 : 0));
    comboBarFill.style.width = (combo === 0 ? 0 : Math.max(8, pct)) + '%';
    let label = '';
    for (const tier of COMBO_TIERS) if (combo >= tier.min) label = tier.label;
    comboTag.textContent = label || '\u00A0';
  }

  function updateLivesUI() {
    const hearts_ = livesRow.querySelectorAll('.life-heart');
    hearts_.forEach((h, i) => {
      h.classList.toggle('lost', i >= lives);
    });
  }

  // ----------------------------------------------------------
  // GAME FLOW
  // ----------------------------------------------------------

  function resetGame() {
    score = 0;
    combo = 0;
    bestCombo = 0;
    lives = MAX_LIVES;
    hearts = [];
    particles = [];
    floatingTexts = [];
    spawnTimer = 0;
    spawnInterval = 1100;
    fallSpeedBase = 90;
    elapsedMs = 0;
    shake = 0;
    initPlayer();
    updateScoreUI();
    updateComboUI();
    updateLivesUI();
    gameoverCard.classList.add('hidden');
    newBestTag.classList.add('hidden');
  }

  function startGame() {
    ensureAudio();
    resetGame();
    state = 'playing';
    startScreen.classList.add('hidden');
    pauseScreen.classList.add('hidden');
    sfx.start();
    lastTime = performance.now();
    if (!rafId) rafId = requestAnimationFrame(loop);
  }

  function pauseGame() {
    if (state !== 'playing') return;
    state = 'paused';
    pauseScreen.classList.remove('hidden');
  }

  function resumeGame() {
    if (state !== 'paused') return;
    state = 'playing';
    pauseScreen.classList.add('hidden');
    lastTime = performance.now();
  }

  function goToMenu() {
    state = 'menu';
    gameoverCard.classList.add('hidden');
    pauseScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    startHighscoreEl.textContent = String(highScore).padStart(5, '0');
  }

  function endGame() {
    state = 'gameover';
    sfx.gameOver();
    shake = 14;
    let isNew = false;
    if (Math.floor(score) > highScore) {
      highScore = Math.floor(score);
      localStorage.setItem(HIGH_SCORE_KEY, String(highScore));
      isNew = true;
    }
    finalScoreEl.textContent = String(Math.floor(score)).padStart(5, '0');
    newBestTag.classList.toggle('hidden', !isNew);
    gameoverCard.classList.remove('hidden');
  }

  function loseLife() {
    lives--;
    combo = 0;
    updateComboUI();
    updateLivesUI();
    sfx.lifeLost();
    shake = 8;
    if (lives <= 0) {
      endGame();
    }
  }

  // ----------------------------------------------------------
  // INPUT - KEYBOARD
  // ----------------------------------------------------------
  window.addEventListener('keydown', (e) => {
    if (['ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') player.moveLeft = true;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') player.moveRight = true;
    if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
      if (state === 'playing') pauseGame();
      else if (state === 'paused') resumeGame();
    }
    if (e.key === 'Enter') {
      if (state === 'menu') startGame();
      else if (state === 'gameover') startGame();
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') player.moveLeft = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') player.moveRight = false;
  });

  // ----------------------------------------------------------
  // INPUT - TOUCH BUTTONS (left/right d-pad)
  // ----------------------------------------------------------
  function bindHold(el, onDown, onUp) {
    el.addEventListener('touchstart', (e) => { e.preventDefault(); onDown(); }, { passive: false });
    el.addEventListener('touchend', (e) => { e.preventDefault(); onUp(); }, { passive: false });
    el.addEventListener('touchcancel', (e) => { e.preventDefault(); onUp(); }, { passive: false });
    el.addEventListener('mousedown', (e) => { e.preventDefault(); onDown(); });
    el.addEventListener('mouseup', (e) => { e.preventDefault(); onUp(); });
    el.addEventListener('mouseleave', () => onUp());
  }
  bindHold(btnLeft, () => player.moveLeft = true, () => player.moveLeft = false);
  bindHold(btnRight, () => player.moveRight = true, () => player.moveRight = false);

  // ----------------------------------------------------------
  // INPUT - DRAG / TAP ANYWHERE ON CANVAS TO MOVE (mobile-friendly)
  // ----------------------------------------------------------
  let dragging = false;

  function pointerToLocalX(clientX) {
    const rect = canvas.getBoundingClientRect();
    return clientX - rect.left;
  }

  function handlePointerMove(clientX) {
    if (state !== 'playing') return;
    const localX = pointerToLocalX(clientX);
    player.x = Math.max(player.w / 2 + 6, Math.min(CW - player.w / 2 - 6, localX));
  }

  canvas.addEventListener('touchstart', (e) => {
    dragging = true;
    handlePointerMove(e.touches[0].clientX);
  }, { passive: true });

  canvas.addEventListener('touchmove', (e) => {
    if (dragging) handlePointerMove(e.touches[0].clientX);
  }, { passive: true });

  canvas.addEventListener('touchend', () => { dragging = false; }, { passive: true });

  canvas.addEventListener('mousedown', (e) => {
    dragging = true;
    handlePointerMove(e.clientX);
  });
  window.addEventListener('mousemove', (e) => {
    if (dragging) handlePointerMove(e.clientX);
  });
  window.addEventListener('mouseup', () => { dragging = false; });

  // ----------------------------------------------------------
  // BUTTON BINDINGS
  // ----------------------------------------------------------
  startBtn.addEventListener('click', startGame);
  resumeBtn.addEventListener('click', resumeGame);
  restartFromPauseBtn.addEventListener('click', startGame);
  retryBtn.addEventListener('click', startGame);
  menuBtn.addEventListener('click', goToMenu);
  pauseBtn.addEventListener('click', () => {
    if (state === 'playing') pauseGame();
    else if (state === 'paused') resumeGame();
  });
  soundTogglePanel.addEventListener('click', toggleSound);
  soundToggleGame.addEventListener('click', toggleSound);

  // ----------------------------------------------------------
  // UPDATE LOOP
  // ----------------------------------------------------------
  function update(dt) {
    player.vx = 0;
    if (player.moveLeft) player.vx -= player.speed;
    if (player.moveRight) player.vx += player.speed;
    if (player.vx !== 0) player.facing = player.vx > 0 ? 1 : -1;
    player.x += player.vx * dt;
    player.x = Math.max(player.w / 2 + 6, Math.min(CW - player.w / 2 - 6, player.x));
    player.walkCycle += dt * (player.vx !== 0 ? 9 : 2.2);

    if (player.catchFlash > 0) player.catchFlash -= dt;

    elapsedMs += dt * 1000;
    fallSpeedBase = 90 + Math.min(140, elapsedMs / 1000 * 2.2);
    spawnInterval = Math.max(420, 1100 - elapsedMs / 1000 * 14);

    spawnTimer += dt * 1000;
    if (spawnTimer >= spawnInterval) {
      spawnTimer = 0;
      spawnHeart();
    }

    const groundLevel = CH - GROUND_HEIGHT;
    for (let i = hearts.length - 1; i >= 0; i--) {
      const h = hearts[i];
      h.y += h.vy * dt;
      h.sway += h.swaySpeed * dt;
      const drawX = h.x + Math.sin(h.sway) * h.swayAmt * 0.3;

      const px = player.x, py = player.y - player.h * 0.35;
      const dx = drawX - px;
      const dy = h.y - py;
      const catchDist = h.size * 0.6 + 26;

      if (!h.caught && h.y > player.groundY - player.h * 0.6 && Math.abs(dx) < catchDist && dy > -40 && dy < 50) {
        h.caught = true;
        if (h.type === 'bomb') {
          spawnFloatingText(drawX, h.y, 'OUCH!', '#ffe0e0');
          spawnCatchParticles(drawX, h.y, '#9c5a7a');
          combo = 0;
          sfx.miss();
        } else {
          const base = h.type === 'bonus' ? 50 : 10;
          const comboMult = 1 + Math.floor(combo / 5) * 0.2;
          const gained = Math.round(base * comboMult);
          score += gained;
          combo++;
          bestCombo = Math.max(bestCombo, combo);
          spawnFloatingText(drawX, h.y, '+' + gained, '#ffd84a');
          spawnCatchParticles(drawX, h.y, h.type === 'bonus' ? '#ffd84a' : '#ff6f9c');
          player.catchFlash = 0.25;
          sfx.catch();
          if (combo > 0 && combo % 5 === 0) sfx.combo(combo);
        }
        updateScoreUI();
        updateComboUI();
        hearts.splice(i, 1);
        continue;
      }

      if (h.y - h.size / 2 > groundLevel) {
        if (h.type !== 'bomb') {
          loseLife();
        }
        hearts.splice(i, 1);
        continue;
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.age += dt;
      if (p.age >= p.life) { particles.splice(i, 1); continue; }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 220 * dt;
    }

    for (let i = floatingTexts.length - 1; i >= 0; i--) {
      const t = floatingTexts[i];
      t.age += dt;
      if (t.age >= t.life) { floatingTexts.splice(i, 1); continue; }
      t.y -= 40 * dt;
    }

    for (const c of clouds) {
      c.x += c.speed * dt;
      if (c.x > CW + 100) c.x = -120;
    }

    twinkleTime += dt;

    if (shake > 0) shake = Math.max(0, shake - dt * 40);
  }

  // ----------------------------------------------------------
  // PIXEL-BLOCK DRAW HELPERS----------------------------------------//
  
  function pixelRect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.ceil(w), Math.ceil(h));
  }

  function drawCloudPixel(x, y, wPx) {
    const px = 8;
    const blocks = [
      "..kkkk..",
      ".kwwwwk.",
      "kwwwwwwk",
      "kwwwwwwk",
      ".kkkkkk.",
    ];
    const scale = wPx / (blocks[0].length * px) * px;
    for (let ry = 0; ry < blocks.length; ry++) {
      for (let rx = 0; rx < blocks[ry].length; rx++) {
        const ch = blocks[ry][rx];
        if (ch === '.') continue;
        const c = ch === 'k' ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.7)';
        pixelRect(x + rx * px, y + ry * px, px + 0.5, px + 0.5, c);
      }
    }
  }

  function drawBackground() {
   
    ctx.save();
    ctx.globalAlpha = 0.06;
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 26; i++) {
      const x = (i * 53) % CW;
      const y = (i * 97) % (CH * 0.6);
      pixelRect(x, y, 3, 3, '#ffffff');
    }
    ctx.restore();

    // moon ----//

    if (CW > 0) {
      const mx = CW * 0.86, my = CH * 0.12, mr = 22;
      ctx.save();
      ctx.globalAlpha = 0.85;
      pixelRect(mx - mr, my - mr, mr * 2, mr * 2, '#fff6e0');
      ctx.globalAlpha = 0.18;
      pixelRect(mx - mr * 0.4, my - mr * 0.3, mr * 0.6, mr * 0.6, '#e8c98a');
      pixelRect(mx + mr * 0.1, my + mr * 0.2, mr * 0.4, mr * 0.4, '#e8c98a');
      ctx.restore();
    }

    // --stars---//
    for (const s of stars) {
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(twinkleTime * s.speed + s.phase));
      ctx.save();
      ctx.globalAlpha = tw;
      pixelRect(s.x, s.y, s.size, s.size, '#fff6e0');
      ctx.restore();
    }

    // clouds---//
    for (const c of clouds) drawCloudPixel(c.x, c.y, c.w);

    // pixel-block buildings----///
    const groundLevel = CH - GROUND_HEIGHT;
    for (const b of buildings) {
      const y = groundLevel - b.h;
      const baseColor = b.far ? 'rgba(91,58,130,0.45)' : 'rgba(70,40,100,0.62)';
      const winColorOn = 'rgba(255, 214, 140, 0.7)';
      const winColorDim = 'rgba(255, 214, 140, 0.25)';
      pixelRect(b.x, y, b.w, b.h + 10, baseColor);

      // rooftop ---//
      if (b.hBlocks > 20) {
        pixelRect(b.x + b.w / 2 - 1, y - 16, 2, 16, 'rgba(40,20,50,0.6)');
        const blink = Math.sin(twinkleTime * 3 + b.seed * 10) > 0.6;
        pixelRect(b.x + b.w / 2 - 2, y - 18, 4, 4, blink ? 'rgba(255,120,140,0.9)' : 'rgba(255,120,140,0.3)');
      }

      // windows grid ----//
      const px = b.px;
      for (let wy = 2; wy < b.hBlocks - 1; wy += 2) {
        for (let wx = 1; wx < b.wBlocks - 1; wx += 2) {
          const litSeed = (wx * 7 + wy * 13 + b.seed * 100) % 5;
          if (litSeed < 2.2) {
            const flicker = Math.sin(twinkleTime * 1.5 + wx * 1.3 + wy * 0.7 + b.seed * 20) > -0.7;
            pixelRect(b.x + wx * px, y + wy * px, px * 0.8, px * 0.8, flicker ? winColorOn : winColorDim);
          }
        }
      }
    }

    // ground 
    const px = 10;
    pixelRect(0, groundLevel, CW, GROUND_HEIGHT, '#3a2350');
    pixelRect(0, groundLevel, CW, px, '#c98ab0');
    pixelRect(0, groundLevel + px, CW, px * 0.6, '#a8638f');
    for (let x = 0; x < CW; x += px * 2) {
      pixelRect(x, groundLevel + px * 1.6, px, GROUND_HEIGHT - px * 1.6, 'rgba(0,0,0,0.08)');
    }
  }

  function drawHeartString(x, topY, bottomY) {
    const px = 4;
    for (let y = topY; y < bottomY; y += px * 2) {
      pixelRect(x - 1, y, 2, px, 'rgba(255,255,255,0.4)');
    }
  }

  function drawHearts() {
    const grid = SPRITES.heartShape;
    const cols = grid[0].length;
    for (const h of hearts) {
      const drawX = h.x + Math.sin(h.sway) * h.swayAmt * 0.3;
      drawHeartString(drawX, Math.max(0, h.y - 220), h.y - h.size * 0.5);

      const px = h.size / cols;
      let palette = SPRITES.heartPaletteNormal;
      if (h.type === 'bonus') palette = SPRITES.heartPaletteBonus;
      if (h.type === 'bomb') palette = SPRITES.heartPaletteBomb;
      drawPixelGrid(ctx, grid, palette, drawX - h.size / 2, h.y - h.size / 2, px);
    }
  }

  function drawParticles() {
    for (const p of particles) {
      const alpha = 1 - p.age / p.life;
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      pixelRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size, p.color);
      ctx.restore();
    }
  }

  function drawFloatingTexts() {
    ctx.save();
    ctx.font = 'bold 16px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    for (const t of floatingTexts) {
      const alpha = 1 - t.age / t.life;
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = '#7a1f3d';
      ctx.fillText(t.text, t.x + 2, t.y - 18 + 2);
      ctx.fillStyle = t.color;
      ctx.fillText(t.text, t.x, t.y - 20);
    }
    ctx.restore();
  }

  ///-pixel girl draw player---//

  function drawPlayer() {
    const groundLevel = CH - GROUND_HEIGHT;
    const w = player.w;
    const px = w / GIRL_COLS;
    const h = px * GIRL_ROWS;
    const bobFrame = Math.sin(player.walkCycle) > 0;
    const grid = (player.vx !== 0 && bobFrame) ? SPRITES.girlWalk : SPRITES.girlStand;
    const bobOffset = player.vx !== 0 ? Math.abs(Math.sin(player.walkCycle * 2)) * -3 : 0;

    const originX = player.x - w / 2;
    const originY = groundLevel - h + bobOffset;
    player.y = groundLevel; 

    // shadow ----//
    ctx.save();
    ctx.globalAlpha = 0.3;
    pixelRect(player.x - w * 0.28, groundLevel - 4, w * 0.56, 8, '#2c1f4a');
    ctx.restore();

    // catch flash glow behind sprite
    if (player.catchFlash > 0) {
      ctx.save();
      ctx.globalAlpha = player.catchFlash * 1.2;
      pixelRect(originX - 6, originY - 6, w + 12, h * 0.6, '#fff0c2');
      ctx.restore();
    }

    drawPixelGrid(ctx, grid, SPRITES.girlPalette, originX, originY, px, player.facing === -1);
  }

  function drawCat(x, y, scale) {
    const grid = SPRITES.catSprite;
    const cols = grid[0].length;
    const px = scale / cols;
    drawPixelGrid(ctx, grid, SPRITES.catPalette, x, y, px);
  }

  function drawLamppost(x, groundLevel, scale) {
    const grid = SPRITES.lamppostSprite;
    const cols = grid[0].length;
    const px = scale / cols;
    const h = px * grid.length;
    drawPixelGrid(ctx, grid, SPRITES.lamppostPalette, x - scale / 2, groundLevel - h, px);
    
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = '#ffe07a';
    ctx.beginPath();
    ctx.arc(x, groundLevel - h + px * 2, scale * 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawBench(x, groundLevel, scale) {
    const grid = SPRITES.benchSprite;
    const cols = grid[0].length;
    const px = scale / cols;
    const h = px * grid.length;
    drawPixelGrid(ctx, grid, SPRITES.benchPalette, x - scale / 2, groundLevel - h, px);
  }

  //----Main Render----///

  let catX = 0;
  function render() {
    ctx.clearRect(0, 0, CW, CH);
    ctx.save();
    if (shake > 0) {
      ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    }
    drawBackground();
    drawHearts();
    if (CW > 0) {
      const groundLevel = CH - GROUND_HEIGHT;
      drawLamppost(56, groundLevel, 36);
      drawBench(140, groundLevel, 70);
      drawBench(CW - 150, groundLevel, 70);
      drawLamppost(CW - 56, groundLevel, 36);
      drawCat(CW - 110, groundLevel - 46, 50);
    }
    drawPlayer();
    drawParticles();
    drawFloatingTexts();
    ctx.restore();
  }

  //---loop---/

  function loop(now) {
    const dt = Math.min(0.035, (now - lastTime) / 1000);
    lastTime = now;
    if (state === 'playing') {
      update(dt);
    }
    render();
    rafId = requestAnimationFrame(loop);
  }
//---------init------//

  function init() {

    resizeCanvas();
    initPlayer();
    initClouds();
    initBuildings();
    setSoundUI();
    render();
    rafId = requestAnimationFrame(loop);
  }

  window.addEventListener('resize', () => {
    resizeCanvas();
  });
  window.addEventListener('orientationchange', () => {
    setTimeout(resizeCanvas, 200);
  });

  document.body.addEventListener('touchmove', (e) => { e.preventDefault(); }, { passive: false });

  init();
})();
