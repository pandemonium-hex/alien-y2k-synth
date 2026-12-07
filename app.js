(() => {
  const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const CHORD_INTERVALS = {
    maj7: Array.of(0, 4, 7, 11),
    maj9: Array.of(0, 4, 7, 11, 14),
    "maj7#11": Array.of(0, 4, 7, 11, 18),
    m7: Array.of(0, 3, 7, 10),
    m9: Array.of(0, 3, 7, 10, 14),
    m11: Array.of(0, 3, 7, 10, 14, 17),
    sus2: Array.of(0, 2, 7, 14),
    sus4: Array.of(0, 5, 7, 14),
    "7sus4": Array.of(0, 5, 7, 10, 14)
  };
  const PROGRESSIONS = {
    silk_neosoul: [{ deg: 5, type: "maj9" }, { deg: 4, type: "m7" }, { deg: 2, type: "m9" }, { deg: 0, type: "maj9" }],
    midnight_rhodes: [{ deg: 2, type: "m9" }, { deg: 5, type: "m9" }, { deg: 8, type: "maj9" }, { deg: 7, type: "sus4" }],
    golden_hour: [{ deg: 0, type: "maj9" }, { deg: 9, type: "m11" }, { deg: 5, type: "maj9" }, { deg: 7, type: "sus4" }],
    warm_rain: [{ deg: 2, type: "m9" }, { deg: 7, type: "sus4" }, { deg: 0, type: "maj9" }, { deg: 9, type: "m9" }],
    soft_cloud: [{ deg: 8, type: "maj9" }, { deg: 10, type: "m11" }, { deg: 0, type: "m9" }, { deg: 5, type: "maj9" }],
    amber_breeze: [{ deg: 5, type: "maj9" }, { deg: 7, type: "sus2" }, { deg: 4, type: "m9" }, { deg: 9, type: "m11" }],
    simple_glow: [{ deg: 0, type: "maj9" }, { deg: 0, type: "sus2" }, { deg: 5, type: "maj9" }, { deg: 2, type: "m11" }],
    honey_rhodes: [{ deg: 5, type: "maj9" }, { deg: 4, type: "m7" }, { deg: 9, type: "m9" }, { deg: 2, type: "m11" }],
    dorian_drift: [{ deg: 0, type: "m9" }, { deg: 5, type: "maj9" }, { deg: 10, type: "maj7" }, { deg: 0, type: "sus2" }],
    lydian_horizon: [{ deg: 0, type: "maj9" }, { deg: 2, type: "m11" }, { deg: 5, type: "maj7" }, { deg: 0, type: "sus4" }],
    night_modal: [{ deg: 0, type: "m11" }, { deg: 8, type: "maj9" }, { deg: 5, type: "m9" }, { deg: 0, type: "sus2" }],
    velvet_cosmos: [{ deg: 0, type: "maj7" }, { deg: 4, type: "m7" }, { deg: 9, type: "m9" }, { deg: 5, type: "maj9" }],
    morning_imp: [{ deg: 0, type: "maj9" }, { deg: 2, type: "m11" }, { deg: 5, type: "maj9" }, { deg: 9, type: "sus2" }],
    quiet_semitone: [{ deg: 0, type: "m9" }, { deg: 1, type: "maj9" }, { deg: 0, type: "m11" }, { deg: 10, type: "maj9" }],
    quartal_horizon: [{ deg: 0, type: "sus2" }, { deg: 5, type: "sus4" }, { deg: 10, type: "maj9" }, { deg: 5, type: "maj9" }],
    floating_lydian: [{ deg: 0, type: "maj7#11" }, { deg: 2, type: "maj9" }, { deg: 5, type: "maj9" }, { deg: 0, type: "sus2" }],
    rain_window: [{ deg: 0, type: "m9" }, { deg: 9, type: "m9" }, { deg: 2, type: "m9" }, { deg: 7, type: "7sus4" }],
    tape_memory: [{ deg: 5, type: "maj9" }, { deg: 7, type: "7sus4" }, { deg: 4, type: "m7" }, { deg: 9, type: "m9" }],
    night_tea: [{ deg: 0, type: "m7" }, { deg: 5, type: "m7" }, { deg: 10, type: "maj9" }, { deg: 3, type: "maj9" }],
    sunday_vinyl: [{ deg: 0, type: "maj9" }, { deg: 9, type: "m7" }, { deg: 5, type: "maj7" }, { deg: 0, type: "sus4" }],
    orbital_dawn: [{ deg: 0, type: "sus2" }, { deg: 8, type: "maj9" }, { deg: 3, type: "maj9" }, { deg: 10, type: "maj7" }],
    deep_ocean: [{ deg: 0, type: "m11" }, { deg: 8, type: "maj7" }, { deg: 5, type: "sus2" }, { deg: 7, type: "sus4" }],
    aurora: [{ deg: 0, type: "maj9" }, { deg: 7, type: "sus4" }, { deg: 9, type: "m11" }, { deg: 5, type: "maj9" }],
    astral_drift: [{ deg: 0, type: "sus4" }, { deg: 5, type: "maj7#11" }, { deg: 9, type: "m11" }, { deg: 8, type: "maj9" }]
  };
  const BUILTIN_PRESETS = {
    neosoul_rhodes: { name: "Нео-соул: Бархатный Родес", bpm: 74, tuning: 432, root: "C", chord: "maj9", autoProg: true, progression: "silk_neosoul", droneWave: "triangle", detune: 1.2, droneVol: 65, droneNoise: 14, preNoise: 12, cutoff: 620, reso: 2.2, delay: 34, reverb: 48, tremDepth: 42, tremMode: "sync", tremHz: 0.5, tremDiv: "1/2", tremFeel: "normal", panDepth: 55, panMode: "hz", panHz: 0.25, panDiv: "1/2", panFeel: "normal", arpOn: true, arpScale: "auto", arpWave: "sine", arpVol: 48, arpCutoff: 760, arpReso: 1.5, arpDiv: "1/8", arpFeel: "dotted", glideMode: "legato", glideTime: 90, attack: 0.18, decay: 0.85, sustain: 38, release: 1.65 },
    lofi_tape: { name: "Лоу-фай: Тёплая кассета", bpm: 68, tuning: 432, root: "F", chord: "m9", autoProg: true, progression: "tape_memory", droneWave: "sawtooth", detune: 2.4, droneVol: 60, droneNoise: 22, preNoise: 18, cutoff: 440, reso: 2.8, delay: 28, reverb: 42, tremDepth: 30, tremMode: "hz", tremHz: 0.35, tremDiv: "1/4", tremFeel: "normal", panDepth: 40, panMode: "hz", panHz: 0.18, panDiv: "1/2", panFeel: "normal", arpOn: true, arpScale: "auto", arpWave: "triangle", arpVol: 44, arpCutoff: 640, arpReso: 2.0, arpDiv: "1/8", arpFeel: "normal", glideMode: "legato", glideTime: 110, attack: 0.08, decay: 0.45, sustain: 28, release: 1.1 },
    cosmic_horizon: { name: "Эмбиент: Космический горизонт", bpm: 60, tuning: 432, root: "D", chord: "sus2", autoProg: true, progression: "orbital_dawn", droneWave: "sine", detune: 2.0, droneVol: 72, droneNoise: 18, preNoise: 10, cutoff: 510, reso: 1.8, delay: 46, reverb: 68, tremDepth: 35, tremMode: "hz", tremHz: 0.15, tremDiv: "1/1", tremFeel: "normal", panDepth: 70, panMode: "hz", panHz: 0.12, panDiv: "1/1", panFeel: "normal", arpOn: true, arpScale: "auto", arpWave: "sine", arpVol: 42, arpCutoff: 710, arpReso: 1.4, arpDiv: "1/8", arpFeel: "triplet", glideMode: "always", glideTime: 160, attack: 0.35, decay: 0.95, sustain: 40, release: 2.0 },
    modal_crystal: { name: "Модальный джаз: Хрустальный арпеджио", bpm: 82, tuning: 440, root: "E", chord: "maj7#11", autoProg: true, progression: "lydian_horizon", droneWave: "triangle", detune: 1.5, droneVol: 58, droneNoise: 8, preNoise: 6, cutoff: 690, reso: 2.0, delay: 40, reverb: 52, tremDepth: 25, tremMode: "sync", tremHz: 0.5, tremDiv: "1/4", tremFeel: "dotted", panDepth: 60, panMode: "sync", panHz: 0.25, panDiv: "1/2", panFeel: "normal", arpOn: true, arpScale: "auto", arpWave: "sine", arpVol: 56, arpCutoff: 860, arpReso: 1.2, arpDiv: "1/16", arpFeel: "normal", glideMode: "off", glideTime: 40, attack: 0.04, decay: 0.4, sustain: 25, release: 0.9 },
    deep_432: { name: "Медитация: Глубокий дрон 432 Гц", bpm: 54, tuning: 432, root: "A", chord: "m11", autoProg: false, progression: "deep_ocean", droneWave: "square", detune: 1.8, droneVol: 70, droneNoise: 16, preNoise: 14, cutoff: 340, reso: 2.5, delay: 30, reverb: 64, tremDepth: 48, tremMode: "hz", tremHz: 0.12, tremDiv: "1/1", tremFeel: "normal", panDepth: 65, panMode: "hz", panHz: 0.08, panDiv: "1/1", panFeel: "normal", arpOn: true, arpScale: "minor", arpWave: "sine", arpVol: 36, arpCutoff: 580, arpReso: 1.6, arpDiv: "1/4", arpFeel: "dotted", glideMode: "legato", glideTime: 220, attack: 0.55, decay: 1.1, sustain: 45, release: 2.4 }
  };
  const STORAGE_KEY = "alien_y2k_drone_presets_v2";
  const state = { isPlaying: false, ...BUILTIN_PRESETS.neosoul_rhodes, currentRootIdx: 0, currentChordType: "maj9", barIndex: 0 };
  let ctx = null, masterLimiter = null, preFilter = null, arpFilter = null, fxSendBus = null;
  let droneBus = null, droneTremGain = null, dronePanner = null, droneNoiseGain = null, preNoiseGain = null;
  let delayNode = null, delayFeedback = null, delayWet = null, delayConnected = false;
  let reverbNode = null, reverbWet = null, reverbConnected = false;
  let tremLfo = null, tremLfoDepth = null, panLfo = null, panLfoDepth = null;
  let activeDroneVoices = [], activeArpVoices = [], barTimer = null, arpTimer = null, lastArpFreq = null;
  const $ = (id) => document.getElementById(id);

  function updateSliderFill(el) {
    if (!el) return;
    const min = Number(el.min) || 0, max = Number(el.max) || 100, val = Number(el.value);
    const pct = ((val - min) / (max - min)) * 100;
    el.style.background = `linear-gradient(90deg, #5ce600 0%, #98ff1a ${pct}%, #060807 ${pct}%, #060807 100%)`;
  }
  function refreshAllSliderFills() { document.querySelectorAll(".y2k-slider").forEach(updateSliderFill); }
  function midiToFreq(midi, a4) { return a4 * Math.pow(2, (midi - 69) / 12); }
  function sliderToCutoff(val) { return Math.round(80 * Math.pow(8500 / 80, val / 1000)); }
  function divisionToSeconds(div, feel, bpm) {
    const map = { "1/1": 4, "1/2": 2, "1/4": 1, "1/8": 0.5, "1/16": 0.25 };
    let mult = map[div] || 0.5;
    if (feel === "dotted") mult *= 1.5;
    if (feel === "triplet") mult *= (2 / 3);
    return (60 / bpm) * mult;
  }
  function createNoiseBuffer(audioCtx) {
    const length = audioCtx.sampleRate * 3, buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate), data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < length; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + w * 0.099046; b1 = 0.963 * b1 + w * 0.2965164; b2 = 0.57 * b2 + w * 1.0526913;
      data[i] = (b0 + b1 + b2 + w * 0.1848) * 0.18;
    }
    return buffer;
  }
  function createImpulseResponse(audioCtx, duration = 3.2, decay = 2.4) {
    const rate = audioCtx.sampleRate, length = Math.floor(rate * duration), impulse = audioCtx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
    }
    return impulse;
  }
  function initAudio() {
    if (ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    ctx = new AudioCtx();
    masterLimiter = ctx.createDynamicsCompressor();
    masterLimiter.threshold.value = -1.5; masterLimiter.knee.value = 6; masterLimiter.ratio.value = 20;
    masterLimiter.attack.value = 0.002; masterLimiter.release.value = 0.08;
    masterLimiter.connect(ctx.destination); window._synthCtx = ctx; window._synthLimiter = masterLimiter;
    fxSendBus = ctx.createGain(); fxSendBus.gain.value = 1.0; fxSendBus.connect(masterLimiter);
    preFilter = ctx.createBiquadFilter(); preFilter.type = "lowpass"; preFilter.connect(fxSendBus);
    arpFilter = ctx.createBiquadFilter(); arpFilter.type = "lowpass"; arpFilter.connect(fxSendBus);
    droneBus = ctx.createGain(); droneTremGain = ctx.createGain(); dronePanner = ctx.createStereoPanner();
    droneBus.connect(droneTremGain); droneTremGain.connect(dronePanner); dronePanner.connect(preFilter);
    const noiseBuf = createNoiseBuffer(ctx);
    const s1 = ctx.createBufferSource(); s1.buffer = noiseBuf; s1.loop = true;
    droneNoiseGain = ctx.createGain(); s1.connect(droneNoiseGain); droneNoiseGain.connect(droneBus); s1.start();
    const s2 = ctx.createBufferSource(); s2.buffer = noiseBuf; s2.loop = true;
    preNoiseGain = ctx.createGain(); s2.connect(preNoiseGain); preNoiseGain.connect(preFilter); s2.start();
    delayNode = ctx.createDelay(2.0); delayFeedback = ctx.createGain(); delayFeedback.gain.value = 0.38; delayWet = ctx.createGain();
    delayNode.connect(delayFeedback); delayFeedback.connect(delayNode); delayNode.connect(delayWet);
    reverbNode = ctx.createConvolver(); reverbNode.buffer = createImpulseResponse(ctx, 3.2, 2.3); reverbWet = ctx.createGain();
    reverbNode.connect(reverbWet);
    tremLfo = ctx.createOscillator(); tremLfoDepth = ctx.createGain(); tremLfo.connect(tremLfoDepth); tremLfoDepth.connect(droneTremGain.gain); tremLfo.start();
    panLfo = ctx.createOscillator(); panLfoDepth = ctx.createGain(); panLfo.connect(panLfoDepth); panLfoDepth.connect(dronePanner.pan); panLfo.start();
    syncAudioParams();
  }
  function syncAudioParams() {
    if (!ctx) return;
    const now = ctx.currentTime;
    preFilter.frequency.setTargetAtTime(sliderToCutoff(state.cutoff), now, 0.02);
    preFilter.Q.setTargetAtTime(state.reso, now, 0.02);
    arpFilter.frequency.setTargetAtTime(sliderToCutoff(state.arpCutoff), now, 0.02);
    arpFilter.Q.setTargetAtTime(state.arpReso, now, 0.02);
    droneBus.gain.setTargetAtTime((state.droneVol / 100) * 0.45, now, 0.025);
    droneNoiseGain.gain.setTargetAtTime((state.droneNoise / 100) * 0.16, now, 0.025);
    preNoiseGain.gain.setTargetAtTime((state.preNoise / 100) * 0.14, now, 0.025);
    if (state.delay <= 0) {
      if (delayConnected) { try { fxSendBus.disconnect(delayNode); delayWet.disconnect(masterLimiter); } catch (e) {} delayConnected = false; }
    } else {
      if (!delayConnected) { fxSendBus.connect(delayNode); delayWet.connect(masterLimiter); delayConnected = true; }
      delayNode.delayTime.setTargetAtTime((60 / state.bpm) * 0.75, now, 0.03);
      delayWet.gain.setTargetAtTime((state.delay / 100) * 0.45, now, 0.025);
    }
    if (state.reverb <= 0) {
      if (reverbConnected) { try { fxSendBus.disconnect(reverbNode); reverbWet.disconnect(masterLimiter); } catch (e) {} reverbConnected = false; }
    } else {
      if (!reverbConnected) { fxSendBus.connect(reverbNode); reverbWet.connect(masterLimiter); reverbConnected = true; }
      reverbWet.gain.setTargetAtTime((state.reverb / 100) * 0.65, now, 0.025);
    }
    const tremFreq = state.tremMode === "hz" ? state.tremHz : 1 / divisionToSeconds(state.tremDiv, state.tremFeel, state.bpm);
    tremLfo.frequency.setTargetAtTime(tremFreq, now, 0.02);
    tremLfoDepth.gain.setTargetAtTime((state.tremDepth / 100) * 0.45, now, 0.02);
    const panFreq = state.panMode === "hz" ? state.panHz : 1 / divisionToSeconds(state.panDiv, state.panFeel, state.bpm);
    panLfo.frequency.setTargetAtTime(panFreq, now, 0.02);
    panLfoDepth.gain.setTargetAtTime(state.panDepth / 100, now, 0.02);
  }
  function triggerDroneChord(rootIdx, chordType) {
    if (!ctx || !state.isPlaying) return;
    const now = ctx.currentTime, fade = 0.035;
    activeDroneVoices.forEach((v) => {
      try { v.gain.gain.cancelScheduledValues(now); v.gain.gain.setValueAtTime(v.gain.gain.value, now); v.gain.gain.linearRampToValueAtTime(0.0001, now + fade); v.oscA.stop(now + 0.05); v.oscB.stop(now + 0.05); } catch (e) {}
    });
    activeDroneVoices = [];
    const intervals = CHORD_INTERVALS[chordType] || CHORD_INTERVALS.maj9;
    intervals.forEach((semi, idx) => {
      const freq = midiToFreq(48 + rootIdx + semi, state.tuning);
      const vg = ctx.createGain(); vg.gain.setValueAtTime(0.0001, now);
      vg.gain.linearRampToValueAtTime((0.24 / Math.sqrt(intervals.length)) * (idx === 0 ? 1.25 : 1), now + fade);
      const oA = ctx.createOscillator(), oB = ctx.createOscillator();
      oA.type = state.droneWave; oB.type = state.droneWave;
      oA.frequency.setValueAtTime(freq - state.detune * 0.5, now); oB.frequency.setValueAtTime(freq + state.detune * 0.5, now);
      oA.connect(vg); oB.connect(vg); vg.connect(droneBus); oA.start(now); oB.start(now);
      activeDroneVoices.push({ oscA: oA, oscB: oB, gain: vg });
    });
  }
  function updateDronePitchAndWave() {
    if (!ctx || !activeDroneVoices.length) return;
    const now = ctx.currentTime, intervals = CHORD_INTERVALS[state.currentChordType] || CHORD_INTERVALS.maj9;
    activeDroneVoices.forEach((v, idx) => {
      if (intervals[idx] === undefined) return;
      const freq = midiToFreq(48 + state.currentRootIdx + intervals[idx], state.tuning);
      v.oscA.type = state.droneWave; v.oscB.type = state.droneWave;
      v.oscA.frequency.setTargetAtTime(freq - state.detune * 0.5, now, 0.02);
      v.oscB.frequency.setTargetAtTime(freq + state.detune * 0.5, now, 0.02);
    });
  }
  function getActivePentatonicScale() {
    let mode = state.arpScale;
    if (mode === "auto") { const c = state.currentChordType; mode = (c.startsWith("m") && !c.startsWith("maj")) ? "minor" : "major"; }
    const intervals = mode === "minor" ? Array.of(0, 3, 5, 7, 10) : Array.of(0, 2, 4, 7, 9);
    const pool = [];
    for (let oct = 0; oct < 2; oct++) intervals.forEach((iv) => pool.push(60 + state.currentRootIdx + oct * 12 + iv));
    return { pool, modeLabel: mode === "minor" ? "Минор пент." : "Мажор пент." };
  }
  function retuneActiveArpVoices() {
    if (!ctx || !activeArpVoices.length) return;
    const now = ctx.currentTime, { pool } = getActivePentatonicScale();
    const valid = pool.map((m) => midiToFreq(m, state.tuning));
    activeArpVoices = activeArpVoices.filter((v) => v.stopTime > now);
    activeArpVoices.forEach((v) => {
      let best = valid[0], minD = Math.abs(v.freq - best);
      for (let i = 1; i < valid.length; i++) { const d = Math.abs(v.freq - valid[i]); if (d < minD) { minD = d; best = valid[i]; } }
      v.freq = best; v.osc.frequency.cancelScheduledValues(now); v.osc.frequency.setTargetAtTime(best, now, Math.max(0.01, state.glideTime / 3000));
    });
  }
  function triggerArpNote() {
    if (!ctx || !state.isPlaying || !state.arpOn || state.arpVol <= 0 || Math.random() < 0.2) return;
    const now = ctx.currentTime, { pool } = getActivePentatonicScale();
    const targetFreq = midiToFreq(pool[Math.floor(Math.random() * pool.length)], state.tuning);
    const osc = ctx.createOscillator(), env = ctx.createGain(); osc.type = state.arpWave;
    if (lastArpFreq && (state.glideMode === "always" || (state.glideMode === "legato" && Math.random() < 0.65))) {
      osc.frequency.setValueAtTime(lastArpFreq, now); osc.frequency.exponentialRampToValueAtTime(targetFreq, now + state.glideTime / 1000);
    } else osc.frequency.setValueAtTime(targetFreq, now);
    lastArpFreq = targetFreq;
    const peak = (state.arpVol / 100) * 0.24, atk = Math.max(0.01, state.attack), dec = Math.max(0.02, state.decay);
    const sus = peak * (state.sustain / 100), rel = Math.max(0.05, state.release), hold = Math.min(0.25, divisionToSeconds(state.arpDiv, state.arpFeel, state.bpm) * 0.6);
    env.gain.setValueAtTime(0.0001, now); env.gain.linearRampToValueAtTime(peak, now + atk);
    env.gain.linearRampToValueAtTime(Math.max(0.0001, sus), now + atk + dec); env.gain.setValueAtTime(Math.max(0.0001, sus), now + atk + dec + hold);
    env.gain.linearRampToValueAtTime(0.0001, now + atk + dec + hold + rel);
    osc.connect(env); env.connect(arpFilter);
    const stopTime = now + atk + dec + hold + rel + 0.03; osc.start(now); osc.stop(stopTime);
    activeArpVoices.push({ osc, freq: targetFreq, stopTime });
  }
  function stepBar() {
    const baseRoot = NOTES.indexOf(state.root);
    if (state.autoProg) {
      const prog = PROGRESSIONS[state.progression] || PROGRESSIONS.silk_neosoul;
      const step = prog[state.barIndex % prog.length];
      state.currentRootIdx = (baseRoot + step.deg) % 12;
      state.currentChordType = step.type;
      state.barIndex++;
    } else {
      state.currentRootIdx = baseRoot;
      state.currentChordType = state.chord;
    }
    updateDisplay();
    triggerDroneChord(state.currentRootIdx, state.currentChordType);
    retuneActiveArpVoices();
  }
  function startSchedulers() {
    stopSchedulers(); state.barIndex = 0; stepBar();
    barTimer = setInterval(stepBar, (60 / state.bpm) * 4 * 1000);
    arpTimer = setInterval(triggerArpNote, Math.max(60, divisionToSeconds(state.arpDiv, state.arpFeel, state.bpm) * 1000));
  }
  function stopSchedulers() { if (barTimer) clearInterval(barTimer); if (arpTimer) clearInterval(arpTimer); barTimer = null; arpTimer = null; }
  let lastTog = 0;
  function togglePlay() {
    if (Date.now() - lastTog < 250) return;
    lastTog = Date.now();
    const hint = document.querySelector(".hint-text");
    try {
      initAudio();
      if (ctx && ctx.state === "suspended") ctx.resume();
      state.isPlaying = !state.isPlaying;
      $("playBtn").classList.toggle("is-playing", state.isPlaying);
      $("playIcon").textContent = state.isPlaying ? "❚❚" : "▶";
      if (hint) hint.textContent = state.isPlaying ? ("Audio: " + ctx.state) : "Пауза";
      if (state.isPlaying) startSchedulers();
      else {
        stopSchedulers();
        const now = ctx.currentTime;
        activeDroneVoices.forEach((v) => { try { v.gain.gain.cancelScheduledValues(now); v.gain.gain.setValueAtTime(v.gain.gain.value, now); v.gain.gain.linearRampToValueAtTime(0.0001, now + 0.04); v.oscA.stop(now + 0.05); v.oscB.stop(now + 0.05); } catch (e) {} });
        activeDroneVoices = []; activeArpVoices = [];
      }
      updateDisplay();
    } catch (err) {
      if (hint) { hint.textContent = "ERR: " + err.message; hint.style.color = "#ff5555"; }
    }
  }
  function updateDisplay() {
    const { modeLabel } = getActivePentatonicScale();
    $("dispChord").textContent = `${NOTES[state.currentRootIdx]}${state.currentChordType}`;
    $("dispMode").textContent = `${state.autoProg ? "Авто" : "Ручной"} • ${modeLabel}`;
    $("dispMeta").textContent = `A4 = ${state.tuning} Гц • ${state.bpm} BPM`;
    $("dispTremolo").textContent = state.tremMode === "hz" ? `${state.tremHz.toFixed(2).replace(".", ",")} Гц` : state.tremDiv;
    $("dispPan").textContent = state.panMode === "hz" ? `${state.panHz.toFixed(2).replace(".", ",")} Гц` : state.panDiv;
  }
  function getUserPresets() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch (e) { return {}; } }
  function renderPresetList(selectedKey = "neosoul_rhodes") {
    const sel = $("presetSelect"); sel.innerHTML = "";
    const g1 = document.createElement("optgroup"); g1.label = "Встроенные";
    Object.entries(BUILTIN_PRESETS).forEach(([k, p]) => { const o = document.createElement("option"); o.value = `builtin:${k}`; o.textContent = p.name; g1.appendChild(o); });
    sel.appendChild(g1);
    const up = getUserPresets(), uk = Object.keys(up);
    if (uk.length) {
      const g2 = document.createElement("optgroup"); g2.label = "Мои пресеты";
      uk.forEach((k) => { const o = document.createElement("option"); o.value = `user:${k}`; o.textContent = up[k].name; g2.appendChild(o); });
      sel.appendChild(g2);
    }
    sel.value = selectedKey.includes(":") ? selectedKey : `builtin:${selectedKey}`;
    $("deletePresetBtn").hidden = !sel.value.startsWith("user:");
  }
  function setSegmentUI(target, val) {
    document.querySelectorAll(`.seg-btn[data-target="${target}"]`).forEach((b) => b.classList.toggle("active", b.dataset.val === val));
    if (target === "tremMode") { $("tremHzBox").hidden = val !== "hz"; $("tremSyncBox").hidden = val === "hz"; }
    if (target === "panMode") { $("panHzBox").hidden = val !== "hz"; $("panSyncBox").hidden = val === "hz"; }
  }
  function applyPresetObject(p) {
    Object.assign(state, p); state.currentRootIdx = NOTES.indexOf(state.root); state.currentChordType = state.chord;
    const setV = (id, v) => { if ($(id)) $(id).value = v; };
    const setT = (id, t) => { if ($(id)) $(id).textContent = t; };
    setV("bpmSlider", state.bpm); setT("bpmVal", `${state.bpm} BPM`); setV("tuningSelect", state.tuning);
    setV("rootSelect", state.root); setV("chordSelect", state.chord); $("autoProgToggle").checked = state.autoProg; setV("progressionSelect", state.progression);
    setV("droneWaveSelect", state.droneWave); setV("detuneSlider", state.detune); setT("detuneVal", `${state.detune.toFixed(1).replace(".", ",")} Гц`);
    setV("droneVolSlider", state.droneVol); setT("droneVolVal", `${state.droneVol} %`);
    setV("droneNoiseSlider", state.droneNoise); setT("droneNoiseVal", `${state.droneNoise} %`);
    setV("preNoiseSlider", state.preNoise); setT("preNoiseVal", `${state.preNoise} %`);
    setV("cutoffSlider", state.cutoff); setT("cutoffVal", `${sliderToCutoff(state.cutoff).toLocaleString("ru-RU")} Гц`);
    setV("resoSlider", state.reso); setT("resoVal", state.reso.toFixed(1).replace(".", ","));
    setV("delaySlider", state.delay); setT("delayVal", `${state.delay} %`); setV("reverbSlider", state.reverb); setT("reverbVal", `${state.reverb} %`);
    
    setV("tremDepthSlider", state.tremDepth); setT("tremDepthVal", `${state.tremDepth} %`);
    setV("tremHzSlider", state.tremHz); setT("tremHzVal", `${state.tremHz.toFixed(2).replace(".", ",")} Гц`);
    setV("tremDivSelect", state.tremDiv); setV("tremFeelSelect", state.tremFeel); setSegmentUI("tremMode", state.tremMode);
    setV("panDepthSlider", state.panDepth); setT("panDepthVal", `${state.panDepth} %`);
    setV("panHzSlider", state.panHz); setT("panHzVal", `${state.panHz.toFixed(2).replace(".", ",")} Гц`);
    setV("panDivSelect", state.panDiv); setV("panFeelSelect", state.panFeel); setSegmentUI("panMode", state.panMode);
    $("arpToggle").checked = state.arpOn; setV("arpScaleSelect", state.arpScale); setV("arpWaveSelect", state.arpWave);
    setV("arpVolSlider", state.arpVol); setT("arpVolVal", `${state.arpVol} %`);
    setV("arpCutoffSlider", state.arpCutoff ?? 760); setT("arpCutoffVal", `${sliderToCutoff(state.arpCutoff ?? 760).toLocaleString("ru-RU")} Гц`);
    setV("arpResoSlider", state.arpReso ?? 1.5); setT("arpResoVal", (state.arpReso ?? 1.5).toFixed(1).replace(".", ","));
    setV("arpDivSelect", state.arpDiv); setV("arpFeelSelect", state.arpFeel);
    setV("glideModeSelect", state.glideMode); setV("glideTimeSlider", state.glideTime); setT("glideTimeVal", `${state.glideTime} мс`);
    setV("adsrAttack", state.attack); setT("attackVal", `${state.attack.toFixed(2).replace(".", ",")} с`);
    setV("adsrDecay", state.decay); setT("decayVal", `${state.decay.toFixed(2).replace(".", ",")} с`);
    setV("adsrSustain", state.sustain); setT("sustainVal", `${state.sustain} %`);
    setV("adsrRelease", state.release); setT("releaseVal", `${state.release.toFixed(2).replace(".", ",")} с`);
    refreshAllSliderFills(); syncAudioParams(); updateDisplay(); if (state.isPlaying) startSchedulers();
  }
  function bindEvents() {
    $("playBtn").addEventListener("pointerdown", togglePlay); $("playBtn").addEventListener("click", togglePlay);
    document.querySelectorAll(".y2k-slider").forEach((s) => s.addEventListener("input", () => updateSliderFill(s)));
    $("presetSelect").onchange = (e) => {
      const v = e.target.value; $("deletePresetBtn").hidden = !v.startsWith("user:");
      if (v.startsWith("builtin:")) applyPresetObject(BUILTIN_PRESETS[v.slice(8)]);
      else if (v.startsWith("user:")) { const u = getUserPresets()[v.slice(5)]; if (u) applyPresetObject(u); }
    };
    $("savePresetBtn").onclick = () => {
      const name = $("newPresetName").value.trim() || `Пресет ${new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })}`;
      const id = `p_${Date.now()}`, all = getUserPresets();
      const { isPlaying, currentRootIdx, currentChordType, barIndex, ...saveable } = state;
      all[id] = { ...saveable, name }; localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      $("newPresetName").value = ""; renderPresetList(`user:${id}`);
    };
    $("deletePresetBtn").onclick = () => {
      const v = $("presetSelect").value; if (!v.startsWith("user:")) return;
      const all = getUserPresets(); delete all[v.slice(5)]; localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      renderPresetList("neosoul_rhodes"); applyPresetObject(BUILTIN_PRESETS.neosoul_rhodes);
    };
    const bindRng = (id, key, fmt, cb) => $(id).oninput = (e) => { state[key] = Number(e.target.value); if (fmt) fmt(state[key]); if (cb) cb(); };
    bindRng("bpmSlider", "bpm", (v) => $("bpmVal").textContent = `${v} BPM`, () => { syncAudioParams(); updateDisplay(); if (state.isPlaying) startSchedulers(); });
    $("tuningSelect").onchange = (e) => { state.tuning = Number(e.target.value); updateDronePitchAndWave(); retuneActiveArpVoices(); updateDisplay(); };
    $("rootSelect").onchange = (e) => { state.root = e.target.value; if (!state.autoProg) { state.currentRootIdx = NOTES.indexOf(state.root); updateDronePitchAndWave(); retuneActiveArpVoices(); updateDisplay(); } else if (state.isPlaying) stepBar(); };
    $("chordSelect").onchange = (e) => { state.chord = e.target.value; if (!state.autoProg) { state.currentChordType = state.chord; if (state.isPlaying) triggerDroneChord(state.currentRootIdx, state.currentChordType); retuneActiveArpVoices(); updateDisplay(); } };
    $("autoProgToggle").onchange = (e) => { state.autoProg = e.target.checked; if (state.isPlaying) startSchedulers(); else { state.currentRootIdx = NOTES.indexOf(state.root); state.currentChordType = state.chord; updateDisplay(); } };
    $("progressionSelect").onchange = (e) => { state.progression = e.target.value; if (state.isPlaying && state.autoProg) startSchedulers(); };
    $("droneWaveSelect").onchange = (e) => { state.droneWave = e.target.value; updateDronePitchAndWave(); };
    bindRng("detuneSlider", "detune", (v) => $("detuneVal").textContent = `${v.toFixed(1).replace(".", ",")} Гц`, updateDronePitchAndWave);
    bindRng("droneVolSlider", "droneVol", (v) => $("droneVolVal").textContent = `${v} %`, syncAudioParams);
    bindRng("droneNoiseSlider", "droneNoise", (v) => $("droneNoiseVal").textContent = `${v} %`, syncAudioParams);
    bindRng("preNoiseSlider", "preNoise", (v) => $("preNoiseVal").textContent = `${v} %`, syncAudioParams);
    bindRng("cutoffSlider", "cutoff", (v) => $("cutoffVal").textContent = `${sliderToCutoff(v).toLocaleString("ru-RU")} Гц`, syncAudioParams);
    bindRng("resoSlider", "reso", (v) => $("resoVal").textContent = v.toFixed(1).replace(".", ","), syncAudioParams);
    bindRng("delaySlider", "delay", (v) => $("delayVal").textContent = `${v} %`, syncAudioParams);
    bindRng("reverbSlider", "reverb", (v) => $("reverbVal").textContent = `${v} %`, syncAudioParams);
    document.querySelectorAll(".seg-btn").forEach((b) => b.onclick = () => { state[b.dataset.target] = b.dataset.val; setSegmentUI(b.dataset.target, b.dataset.val); syncAudioParams(); updateDisplay(); });
    bindRng("tremDepthSlider", "tremDepth", (v) => $("tremDepthVal").textContent = `${v} %`, syncAudioParams);
    bindRng("tremHzSlider", "tremHz", (v) => $("tremHzVal").textContent = `${v.toFixed(2).replace(".", ",")} Гц`, () => { syncAudioParams(); updateDisplay(); });
    $("tremDivSelect").onchange = (e) => { state.tremDiv = e.target.value; syncAudioParams(); updateDisplay(); };
    $("tremFeelSelect").onchange = (e) => { state.tremFeel = e.target.value; syncAudioParams(); };
    bindRng("panDepthSlider", "panDepth", (v) => $("panDepthVal").textContent = `${v} %`, syncAudioParams);
    bindRng("panHzSlider", "panHz", (v) => $("panHzVal").textContent = `${v.toFixed(2).replace(".", ",")} Гц`, () => { syncAudioParams(); updateDisplay(); });
    $("panDivSelect").onchange = (e) => { state.panDiv = e.target.value; syncAudioParams(); updateDisplay(); };
    $("panFeelSelect").onchange = (e) => { state.panFeel = e.target.value; syncAudioParams(); };
    $("arpToggle").onchange = (e) => state.arpOn = e.target.checked;
    $("arpScaleSelect").onchange = (e) => { state.arpScale = e.target.value; retuneActiveArpVoices(); updateDisplay(); };
    $("arpWaveSelect").onchange = (e) => state.arpWave = e.target.value;
    bindRng("arpVolSlider", "arpVol", (v) => $("arpVolVal").textContent = `${v} %`);
    bindRng("arpCutoffSlider", "arpCutoff", (v) => $("arpCutoffVal").textContent = `${sliderToCutoff(v).toLocaleString("ru-RU")} Гц`, syncAudioParams);
    bindRng("arpResoSlider", "arpReso", (v) => $("arpResoVal").textContent = v.toFixed(1).replace(".", ","), syncAudioParams);
    $("arpDivSelect").onchange = (e) => { state.arpDiv = e.target.value; if (state.isPlaying) startSchedulers(); };
    $("arpFeelSelect").onchange = (e) => { state.arpFeel = e.target.value; if (state.isPlaying) startSchedulers(); };
    $("glideModeSelect").onchange = (e) => state.glideMode = e.target.value;
    bindRng("glideTimeSlider", "glideTime", (v) => $("glideTimeVal").textContent = `${v} мс`);
    bindRng("adsrAttack", "attack", (v) => $("attackVal").textContent = `${v.toFixed(2).replace(".", ",")} с`);
    bindRng("adsrDecay", "decay", (v) => $("decayVal").textContent = `${v.toFixed(2).replace(".", ",")} с`);
    bindRng("adsrSustain", "sustain", (v) => $("sustainVal").textContent = `${v} %`);
    bindRng("adsrRelease", "release", (v) => $("releaseVal").textContent = `${v.toFixed(2).replace(".", ",")} с`);
  }
  renderPresetList("neosoul_rhodes");
  applyPresetObject(BUILTIN_PRESETS.neosoul_rhodes);
  bindEvents();
})();
