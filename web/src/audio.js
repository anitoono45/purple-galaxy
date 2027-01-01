// Procedural Web Audio sound engine (100% offline, zero external audio assets)

export function createAudio() {
  let ctx = null;
  let enabled = true;
  let master = null;
  let windGain = null;
  let windFilter = null;
  let engineGain = null;
  let engineFilter = null;
  let spacePadGain = null;
  let unlocked = false;
  let volume = 1;
  let musicOn = true;

  function unlock() {
    if (unlocked) {
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = enabled ? 0.55 * volume : 0;
      master.connect(ctx.destination);

      // Noise buffer for wind, jetpack, rocket roar
      const bufSize = ctx.sampleRate * 2;
      const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

      // Ambient wind / cloud whoosh
      const windSrc = ctx.createBufferSource();
      windSrc.buffer = noiseBuf;
      windSrc.loop = true;
      windFilter = ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.value = 260;
      windFilter.Q.value = 1.6;
      windGain = ctx.createGain();
      windGain.gain.value = 0.04;
      windSrc.connect(windFilter).connect(windGain).connect(master);
      windSrc.start();

      // Rocket / Jetpack thruster noise
      const engSrc = ctx.createBufferSource();
      engSrc.buffer = noiseBuf;
      engSrc.loop = true;
      engineFilter = ctx.createBiquadFilter();
      engineFilter.type = 'lowpass';
      engineFilter.frequency.value = 240;
      engineGain = ctx.createGain();
      engineGain.gain.value = 0;
      engSrc.connect(engineFilter).connect(engineGain).connect(master);
      engSrc.start();

      // Lush ambient purple-galaxy pad chord (C minor 9 shimmer)
      spacePadGain = ctx.createGain();
      spacePadGain.gain.value = 0.025;
      const padFilter = ctx.createBiquadFilter();
      padFilter.type = 'lowpass';
      padFilter.frequency.value = 620;
      spacePadGain.connect(padFilter).connect(master);

      const freqs = [130.81, 196.0, 233.08, 293.66];
      for (const f of freqs) {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = f;
        const g = ctx.createGain();
        g.gain.value = 0.14;
        osc.connect(g).connect(spacePadGain);
        osc.start();
      }

      unlocked = true;
    } catch {
      // Ignore if audio unsupported
    }
  }

  function setEnabled(val) {
    enabled = val;
    if (master && ctx) master.gain.setTargetAtTime(val ? 0.55 * volume : 0, ctx.currentTime, 0.08);
  }

  function setVolume(v) {
    volume = Math.min(1, Math.max(0, v));
    if (master && ctx && enabled) master.gain.setTargetAtTime(0.55 * volume, ctx.currentTime, 0.05);
  }

  function setMusic(on) {
    musicOn = !!on;
  }

  function playThunder() {
    if (!unlocked || !enabled || !ctx) return;
    const now = ctx.currentTime;
    // Lowpassed noise rumble with slow decay
    const src = ctx.createBufferSource();
    const len = ctx.sampleRate * 1.6;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      d[i] = last * 3.2 * (1 - i / len);
    }
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 220;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.55, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 1.6);
    src.connect(f).connect(g).connect(master);
    src.start(now);
  }

  function updateAmbience(altitude, speed, thrust, boost, inCloud, reentry) {
    if (!unlocked || !ctx) return;
    const now = ctx.currentTime;
    const spaceFactor = Math.min(1, Math.max(0, (altitude - 110) / 140));

    // Wind swells inside clouds & re-entry, fades quiet in deep space
    const windVol =
      (1 - spaceFactor) * (0.045 + (inCloud ? 0.11 : 0) + Math.min(0.14, speed * 0.0022)) +
      reentry * 0.25;
    windGain.gain.setTargetAtTime(windVol, now, 0.12);
    windFilter.frequency.setTargetAtTime(inCloud ? 520 : reentry > 0.1 ? 820 : 280 + speed * 5, now, 0.12);

    // Thruster roar
    const engVol = thrust > 0.01 ? 0.16 + thrust * 0.22 + (boost ? 0.18 : 0) : 0;
    engineGain.gain.setTargetAtTime(engVol, now, 0.06);
    engineFilter.frequency.setTargetAtTime(boost ? 680 : 180 + thrust * 260, now, 0.08);

    // Cosmic pad blooms richly in outer space!
    spacePadGain.gain.setTargetAtTime(musicOn ? 0.02 + spaceFactor * 0.12 : 0, now, 0.25);
  }

  function playTone(freq, dur, type = 'sine', vol = 0.2, slide = 1) {
    if (!unlocked || !enabled || !ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slide !== 1) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq * slide), now + dur);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(g).connect(master);
    osc.start(now);
    osc.stop(now + dur);
  }

  function playCollect() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.34, 'triangle', 0.22, 1.03), i * 65);
    });
  }

  function playBoostGate() {
    playTone(220, 0.55, 'sawtooth', 0.15, 2.8);
    setTimeout(() => playTone(440, 0.48, 'triangle', 0.22, 1.8), 90);
  }

  function playBoard() {
    playTone(180, 0.25, 'triangle', 0.22, 1.5);
    setTimeout(() => playTone(320, 0.28, 'sine', 0.16, 1.25), 90);
  }

  function playJump() {
    playTone(190, 0.14, 'sine', 0.14, 1.9);
  }

  function playClick() {
    playTone(540, 0.06, 'sine', 0.12, 0.8);
  }

  function vibrate(ms = 20) {
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.vibrate === 'function') {
        window.AndroidBridge.vibrate(ms);
      } else if (navigator.vibrate) {
        navigator.vibrate(ms);
      }
    } catch {
      // Ignore
    }
  }

  return {
    unlock,
    setEnabled,
    setVolume,
    setMusic,
    isEnabled: () => enabled,
    updateAmbience,
    playThunder,
    playCollect,
    playBoostGate,
    playBoard,
    playJump,
    playClick,
    vibrate,
  };
}
