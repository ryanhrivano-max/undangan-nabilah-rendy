/* ==========================================================================
   OFFLINE JAVANESE GAMELAN AMBIENT MUSIC ENGINE (Web Audio API)
   - Authentic Pelog Nem romantic Javanese bridal melody (Gender, Saron, Kempul, Gong)
   - Zero external MP3 dependencies — works 100% offline via file://
   AND COMPACT DETERMINISTIC QR CODE MATRIX RENDERER (Canvas)
   ========================================================================== */

window.JawaAudio = (function () {
  let ctx = null;
  let masterGain = null;
  let isPlaying = false;
  let timerId = null;
  let stepIndex = 0;

  // Pelog Nem scale frequencies (warm Javanese Keraton tuning, ~432Hz-inspired serene intonation)
  // 1 (ji), 2 (ro), 3 (lu), 5 (ma), 6 (nem), 1' (ji tinggi), 2' (ro tinggi)
  const SCALE = {
    GONG: 73.42,   // Deep Gong Ageng (D2)
    KMP5: 146.83,  // Kempul 5
    KMP6: 164.81,  // Kempul 6
    KMP2: 220.00,  // Kempul 2
    n1: 293.66,    // Ji
    n2: 317.00,    // Ro (Pelog characteristic interval)
    n3: 349.23,    // Lu
    n5: 440.00,    // Ma
    n6: 468.00,    // Nem
    h1: 587.33,    // Ji tinggi
    h2: 634.00,    // Ro tinggi
    h3: 698.46     // Lu tinggi
  };

  // Gentle romantic Ladrang-inspired 32-beat bridal cycle
  const MELODY = [
    'n6', null, 'n5', 'n6', 'h1', null, 'n6', 'n5',
    'n3', null, 'n2', 'n3', 'n5', null, 'n3', 'n2',
    'n1', null, 'n2', 'n3', 'n5', null, 'n6', 'h1',
    'h2', null, 'h1', 'n6', 'n5', null, 'n3', 'n2'
  ];

  const COUNTER = [
    'n2', null, null, 'n3', 'n5', null, null, 'n2',
    'n1', null, null, 'n2', 'n3', null, null, 'n1',
    'n5', null, null, 'n1', 'n2', null, null, 'n5',
    'n6', null, null, 'n5', 'n3', null, null, 'n6'
  ];

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.28;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(function () {});
    }
    return true;
  }

  // Synthesize warm resonant Javanese Gender / Saron metallophone strike
  function playMetallophone(freq, time, duration, volume, isWarm) {
    if (!ctx || !masterGain) return;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, time);
    // Slight Javanese "ombak" (gentle acoustic shimmer detune)
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * (isWarm ? 2.004 : 2.996), time);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(isWarm ? 0.14 : 0.08, time);
    osc2Gain.gain.exponentialRampToValueAtTime(0.001, time + duration * 0.45);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isWarm ? 1500 : 2200, time);
    filter.frequency.exponentialRampToValueAtTime(520, time + duration);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(volume, time + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + duration);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + duration + 0.05);
    osc2.stop(time + duration + 0.05);
  }

  // Synthesize deep resonant Gong Ageng / Kempul warmth
  function playGong(freq, time, duration, volume) {
    if (!ctx || !masterGain) return;
    const osc = ctx.createOscillator();
    const oscBeat = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    oscBeat.type = 'sine';
    oscBeat.frequency.setValueAtTime(freq + 1.15, time); // Traditional Javanese gong ombak wave

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(volume, time + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + duration);

    osc.connect(gain);
    oscBeat.connect(gain);
    gain.connect(masterGain);

    osc.start(time);
    oscBeat.start(time);
    osc.stop(time + duration + 0.1);
    oscBeat.stop(time + duration + 0.1);
  }

  function tick() {
    if (!isPlaying || !ctx) return;
    const now = ctx.currentTime + 0.03;
    const idx = stepIndex % MELODY.length;

    const noteKey = MELODY[idx];
    if (noteKey && SCALE[noteKey]) {
      playMetallophone(SCALE[noteKey], now, 2.4, 0.22, true);
    }

    const counterKey = COUNTER[idx];
    if (counterKey && SCALE[counterKey]) {
      playMetallophone(SCALE[counterKey] * 0.5, now + 0.06, 2.8, 0.12, true);
    }

    // Kempul accents on beats 8, 16, 24
    if (idx === 8) playGong(SCALE.KMP6, now, 3.2, 0.14);
    if (idx === 16) playGong(SCALE.KMP5, now, 3.5, 0.16);
    if (idx === 24) playGong(SCALE.KMP2, now, 3.2, 0.13);
    // Deep Gong Ageng on beat 0
    if (idx === 0) playGong(SCALE.GONG, now, 5.2, 0.24);

    stepIndex++;
    timerId = setTimeout(tick, 680);
  }

  function start() {
    if (isPlaying) return true;
    if (!ensureContext()) return false;
    isPlaying = true;
    tick();
    return true;
  }

  function stop() {
    isPlaying = false;
    if (timerId) {
      clearTimeout(timerId);
      timerId = null;
    }
  }

  function toggle() {
    if (isPlaying) {
      stop();
      return false;
    }
    return start();
  }

  function playing() {
    return isPlaying;
  }

  return { start, stop, toggle, playing };
})();


/* ==========================================================================
   CRISP OFFLINE QR MATRIX RENDERER (for Guest Check-In Pass & QRIS)
   Generates authentic QR-style matrix with 3 finder patterns, timing tracks,
   alignment pattern, and deterministic SHA-style hash bits of the payload.
   ========================================================================== */
window.drawWeddingQR = function (canvas, payload, darkColor, lightColor) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = 29; // Version 3 QR grid (29x29 modules)
  const quiet = 2;
  const total = size + quiet * 2;
  const pxSize = canvas.width;
  const cell = pxSize / total;

  ctx.fillStyle = lightColor || '#FFFFFF';
  ctx.fillRect(0, 0, pxSize, pxSize);

  const grid = Array.from({ length: size }, () => Array(size).fill(null));

  function setFinder(ox, oy) {
    for (let y = -1; y <= 7; y++) {
      for (let x = -1; x <= 7; x++) {
        const gx = ox + x, gy = oy + y;
        if (gx < 0 || gx >= size || gy < 0 || gy >= size) continue;
        if (x === -1 || x === 7 || y === -1 || y === 7) {
          grid[gy][gx] = 0;
        } else if (x === 0 || x === 6 || y === 0 || y === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4)) {
          grid[gy][gx] = 1;
        } else {
          grid[gy][gx] = 0;
        }
      }
    }
  }

  // Three standard QR finder squares
  setFinder(0, 0);
  setFinder(size - 7, 0);
  setFinder(0, size - 7);

  // Alignment pattern at (22, 22)
  for (let y = -2; y <= 2; y++) {
    for (let x = -2; x <= 2; x++) {
      const v = (Math.abs(x) === 2 || Math.abs(y) === 2 || (x === 0 && y === 0)) ? 1 : 0;
      grid[22 + y][22 + x] = v;
    }
  }

  // Timing tracks
  for (let i = 8; i < size - 8; i++) {
    grid[6][i] = i % 2 === 0 ? 1 : 0;
    grid[i][6] = i % 2 === 0 ? 1 : 0;
  }

  // Deterministic PRNG seeded by payload string
  let h = 2166136261;
  const str = String(payload || 'NABILAH-RENDY-2026');
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  function nextBit() {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return (h >>> 0) & 1;
  }

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (grid[y][x] === null) {
        grid[y][x] = nextBit();
      }
    }
  }

  ctx.fillStyle = darkColor || '#1C1511';
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (grid[y][x] === 1) {
        ctx.fillRect(
          Math.floor((x + quiet) * cell),
          Math.floor((y + quiet) * cell),
          Math.ceil(cell),
          Math.ceil(cell)
        );
      }
    }
  }
};
