/* ==========================================================================
   ROYAL JAVANESE WEDDING GAMELAN ENSEMBLE (Web Audio API — 100% Offline)
   Ladrang Pengantin (Pelog Nem) with Pendopo Acoustic Hall Reverb:
   - Gender Barung (warm bronze bell + ombak shimmer)
   - Saron / Demung (stately bridal balungan melody)
   - Siter / Celempung (delicate plucked zither filigree)
   - Kenong, Kempul & Gong Ageng (majestic 32-beat gongan anchor)
   ========================================================================== */

window.JawaAudio = (function () {
  let ctx = null;
  let masterGain = null;
  let dryGain = null;
  let wetGain = null;
  let reverbNode = null;
  let isPlaying = false;
  let timerId = null;
  let stepIndex = 0;

  // Authentic Pelog Nem Keraton tuning (warm, serene bridal intonation)
  const N = {
    GONG: 69.30,   // Deep Gong Ageng (C#2)
    KMP5: 138.59,  // Kempul 5
    KMP6: 155.56,  // Kempul 6
    KMP2: 196.00,  // Kempul 2
    KMP3: 220.00,  // Kempul 3
    // Lower octave (Demung / Gender rendah)
    l1: 146.83, l2: 158.50, l3: 174.61, l5: 220.00, l6: 234.00,
    // Middle octave (Saron / Balungan)
    n1: 293.66, n2: 317.00, n3: 349.23, n5: 440.00, n6: 468.00,
    // Upper octave (Gender Panerus / Siter / Kenong)
    h1: 587.33, h2: 634.00, h3: 698.46, h5: 880.00, h6: 936.00
  };

  // 32-step romantic Javanese Bridal Gending (Ladrang Pengantin Pelog Nem)
  const BALUNGAN = [
    'n6', null, 'n5', null, 'n3', null, 'n5', null,
    'n6', null, 'h1', null, 'n6', null, 'n5', null,
    'n3', null, 'n2', null, 'n1', null, 'n2', null,
    'n3', null, 'n5', null, 'n6', null, 'n5', null
  ];

  // Flowing Gender Barung & Panerus cengkok (interlocking gentle arpeggios)
  const GENDER = [
    'h1', 'n6', 'h2', 'h1', 'n6', 'n5', 'n6', 'h1',
    'n6', 'n5', 'n3', 'n5', 'h1', 'n6', 'n5', 'n3',
    'n5', 'n3', 'n2', 'n3', 'n1', 'n2', 'n3', 'n5',
    'n6', 'n5', 'n3', 'n2', 'n3', 'n5', 'n6', 'h1'
  ];

  // Delicate Siter (plucked Javanese zither) ornament notes
  const SITER = [
    null, 'h3', null, 'h2', null, 'h1', null, 'h2',
    null, 'h3', null, 'h5', null, 'h3', null, 'h1',
    null, 'h2', null, 'h1', null, 'n6', null, 'h1',
    null, 'h2', null, 'h3', null, 'h2', null, 'h1'
  ];

  function createPendopoReverb(audioCtx) {
    const rate = audioCtx.sampleRate;
    const len = Math.floor(rate * 2.5);
    const impulse = audioCtx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const t = i / len;
        // Warm wooden Pendopo decay envelope with gentle early reflections
        const env = Math.pow(1 - t, 2.7) * (i < 1800 ? 0.55 : 1.0);
        data[i] = (Math.random() * 2 - 1) * env * 0.45;
      }
    }
    const convolver = audioCtx.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  }

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      ctx = new AudioCtx();

      masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

      dryGain = ctx.createGain();
      dryGain.gain.value = 0.62;

      wetGain = ctx.createGain();
      wetGain.gain.value = 0.48;

      reverbNode = createPendopoReverb(ctx);

      dryGain.connect(masterGain);
      reverbNode.connect(wetGain);
      wetGain.connect(masterGain);
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(function () {});
    }
    return true;
  }

  function routeVoice(node) {
    node.connect(dryGain);
    node.connect(reverbNode);
  }

  // Warm bronze metallophone (Gender / Saron) with soft mallet attack & ombak beating
  function playBronze(freq, time, duration, volume, brightness) {
    if (!ctx || !dryGain) return;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator(); // Ombak detuned shimmer
    const osc3 = ctx.createOscillator(); // Soft 2nd partial
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, time);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq + 1.35, time); // Authentic Javanese ombak

    osc3.type = 'triangle';
    osc3.frequency.setValueAtTime(freq * 2.002, time);

    const g2 = ctx.createGain();
    g2.gain.value = 0.55;

    const g3 = ctx.createGain();
    g3.gain.setValueAtTime(0.16, time);
    g3.gain.exponentialRampToValueAtTime(0.001, time + duration * 0.35);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(brightness || 1900, time);
    filter.frequency.exponentialRampToValueAtTime(480, time + duration);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(volume, time + 0.028);
    gain.gain.exponentialRampToValueAtTime(0.0006, time + duration);

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    osc3.connect(g3);
    g3.connect(filter);

    filter.connect(gain);
    routeVoice(gain);

    osc1.start(time);
    osc2.start(time);
    osc3.start(time);
    osc1.stop(time + duration + 0.06);
    osc2.stop(time + duration + 0.06);
    osc3.stop(time + duration + 0.06);
  }

  // Delicate plucked Siter (Javanese zither) filigree
  function playSiter(freq, time, volume) {
    if (!ctx || !dryGain) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2800, time);
    filter.frequency.exponentialRampToValueAtTime(620, time + 1.1);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(volume, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0005, time + 1.35);

    osc.connect(filter);
    filter.connect(gain);
    routeVoice(gain);

    osc.start(time);
    osc.stop(time + 1.4);
  }

  // Majestic Gong Ageng / Kempul / Kenong resonance
  function playGong(freq, time, duration, volume) {
    if (!ctx || !dryGain) return;
    const osc = ctx.createOscillator();
    const oscBeat = ctx.createOscillator();
    const oscSub = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);

    oscBeat.type = 'sine';
    oscBeat.frequency.setValueAtTime(freq + 1.05, time);

    oscSub.type = 'sine';
    oscSub.frequency.setValueAtTime(freq * 1.5, time);

    const subG = ctx.createGain();
    subG.gain.setValueAtTime(0.18, time);
    subG.gain.exponentialRampToValueAtTime(0.001, time + duration * 0.5);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(volume, time + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.0006, time + duration);

    osc.connect(gain);
    oscBeat.connect(gain);
    oscSub.connect(subG);
    subG.connect(gain);
    routeVoice(gain);

    osc.start(time);
    oscBeat.start(time);
    oscSub.start(time);
    osc.stop(time + duration + 0.1);
    oscBeat.stop(time + duration + 0.1);
    oscSub.stop(time + duration + 0.1);
  }

  function tick() {
    if (!isPlaying || !ctx) return;
    const now = ctx.currentTime + 0.04;
    const idx = stepIndex % 32;

    // 1. Gender Barung (flowing romantic cengkok every step)
    const gKey = GENDER[idx];
    if (gKey && N[gKey]) {
      playBronze(N[gKey], now, 2.35, 0.11, 1650);
    }

    // 2. Balungan Saron / Demung (stately melody on even beats)
    const bKey = BALUNGAN[idx];
    if (bKey && N[bKey]) {
      playBronze(N[bKey], now, 2.9, 0.16, 1350);
      // Warm Demung octave below on phrase anchors (every 4 steps)
      if (idx % 4 === 0) {
        playBronze(N[bKey] * 0.5, now + 0.015, 3.4, 0.11, 900);
      }
    }

    // 3. Delicate Siter filigree on off-beats
    const sKey = SITER[idx];
    if (sKey && N[sKey]) {
      playSiter(N[sKey], now + 0.04, 0.065);
    }

    // 4. Kenong (beats 8, 16, 24) & Kempul (beats 4, 12, 20, 28) & Gong Ageng (beat 0)
    if (idx === 0) {
      playGong(N.GONG, now, 6.2, 0.28);
      playBronze(N.h1, now + 0.02, 4.0, 0.10, 1200); // Kenong 1
    } else if (idx === 8) {
      playGong(N.KMP6, now, 3.4, 0.13);
      playBronze(N.n6, now + 0.02, 3.2, 0.11, 1200);
    } else if (idx === 16) {
      playGong(N.KMP5, now, 3.8, 0.15);
      playBronze(N.n5, now + 0.02, 3.2, 0.11, 1200);
    } else if (idx === 24) {
      playGong(N.KMP2, now, 3.4, 0.13);
      playBronze(N.n3, now + 0.02, 3.2, 0.11, 1200);
    } else if (idx % 8 === 4) {
      playGong(N.KMP3, now, 2.6, 0.085);
    }

    stepIndex++;
    timerId = setTimeout(tick, 540); // Serene royal wedding tempo (~55 BPM quarter)
  }

  function start() {
    if (isPlaying) return true;
    if (!ensureContext()) return false;
    isPlaying = true;
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.linearRampToValueAtTime(0.36, now + 1.2);
    tick();
    return true;
  }

  function stop() {
    isPlaying = false;
    if (timerId) {
      clearTimeout(timerId);
      timerId = null;
    }
    if (ctx && masterGain) {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(masterGain.gain.value, now);
      masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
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
   ========================================================================== */
window.drawWeddingQR = function (canvas, payload, darkColor, lightColor) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = 29;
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

  setFinder(0, 0);
  setFinder(size - 7, 0);
  setFinder(0, size - 7);

  for (let y = -2; y <= 2; y++) {
    for (let x = -2; x <= 2; x++) {
      grid[22 + y][22 + x] = (Math.abs(x) === 2 || Math.abs(y) === 2 || (x === 0 && y === 0)) ? 1 : 0;
    }
  }

  for (let i = 8; i < size - 8; i++) {
    grid[6][i] = i % 2 === 0 ? 1 : 0;
    grid[i][6] = i % 2 === 0 ? 1 : 0;
  }

  let h = 2166136261;
  const str = String(payload || 'NABILAH-RENDY-2027');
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
