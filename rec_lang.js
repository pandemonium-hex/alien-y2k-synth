(() => {
  const I18N = {
    en: {
      hint: "Press Play to start",
      tremLfo: "Tremolo LFO", panLfo: "Pan LFO",
      mPresets: "Presets & Harmony", lblPreset: "Synth Sound Preset", phPreset: "New preset name...", btnSave: "💾 Save",
      lblBpm: "Tempo (BPM)", lblTuning: "A4 Reference Tuning", lblRoot: "Root Note", lblChord: "Drone Chord (Manual)", lblProg: "Auto Chord Progression",
      mDrone: "Drone Oscillators, LPF & Space", lblWave: "Drone Waveform", lblDetune: "Drone Detune", lblDroneVol: "Drone Volume",
      lblDroneNoise: "Drone Noise Mix", lblPreNoise: "Pre-Filter Noise", lblCutoff: "Drone Low-Pass Cutoff", lblReso: "Drone LPF Resonance",
      lblDelay: "Delay", lblReverb: "Reverb",
      mLfo1: "LFO 1 • Volume Tremolo", lblTremDepth: "Tremolo Depth", lblTremMode: "Tremolo Mode", lblTremHz: "Tremolo Rate", lblTremDiv: "Tremolo Division", lblTremFeel: "Tremolo Feel",
      mLfo2: "LFO 2 • Stereo Auto-Pan", lblPanDepth: "Pan Depth", lblPanMode: "Pan Mode", lblPanHz: "Pan Rate", lblPanDiv: "Pan Division", lblPanFeel: "Pan Feel",
      mArp: "Pentatonic Arpeggiator & LPF", lblArpOn: "Pentatonic Arpeggiator", lblArpScale: "Pentatonic Scale", lblArpWave: "Arp Waveform",
      lblArpVol: "Arp Volume", lblArpCut: "Arp Low-Pass Cutoff", lblArpRes: "Arp LPF Resonance", lblArpDiv: "Note Division", lblArpFeel: "Arp Rhythm",
      lblGlideMode: "Pitch Glide Mode", lblGlideTime: "Glide Time",
      mAdsr: "Arpeggiator ADSR Envelope", lblAtk: "Attack", lblDec: "Decay", lblSus: "Sustain", lblRel: "Release",
      saveTitle: "Save Recording", fmt: "Format", fname: "File Name", cancel: "Cancel", save: "Save",
      optAuto: "Auto (Follow Chord)", optMaj: "Major", optMin: "Minor", optNorm: "Normal", optDot: "Dotted", optTrip: "Triplet"
    },
    ru: {
      hint: "Нажмите Play для старта",
      tremLfo: "Тремоло LFO", panLfo: "Панорама LFO",
      mPresets: "Пресеты и гармония", lblPreset: "Пресет звучания синтезатора", phPreset: "Название нового пресета...", btnSave: "💾 Сохранить",
      lblBpm: "Темп (BPM)", lblTuning: "Эталонный строй A4", lblRoot: "Тоника", lblChord: "Аккорд дрона (ручной режим)", lblProg: "Авто-прогрессия аккордов",
      mDrone: "Осцилляторы дрона, фильтр НЧ и пространство", lblWave: "Форма волны дрона", lblDetune: "Расстройка дрона (Detune)", lblDroneVol: "Громкость дрона",
      lblDroneNoise: "Генератор шума дрона", lblPreNoise: "Шум в начале цепи", lblCutoff: "Срез фильтра НЧ (Дрон)", lblReso: "Резонанс фильтра НЧ",
      lblDelay: "Дилей", lblReverb: "Реверберация",
      mLfo1: "LFO 1 • Тремоло громкости", lblTremDepth: "Глубина тремоло", lblTremMode: "Режим тремоло", lblTremHz: "Частота тремоло", lblTremDiv: "Длительность тремоло", lblTremFeel: "Ритм тремоло",
      mLfo2: "LFO 2 • Стерео-панорама", lblPanDepth: "Глубина панорамы", lblPanMode: "Режим панорамы", lblPanHz: "Частота панорамы", lblPanDiv: "Длительность панорамы", lblPanFeel: "Ритм панорамы",
      mArp: "Арпеджиатор пентатоники и фильтр", lblArpOn: "Пентатоника-арпеджиатор", lblArpScale: "Лад пентатоники", lblArpWave: "Волна арпеджио",
      lblArpVol: "Громкость арпеджио", lblArpCut: "Срез фильтра НЧ (Арпеджио)", lblArpRes: "Резонанс НЧ (Арпеджио)", lblArpDiv: "Длительность нот", lblArpFeel: "Ритм арпеджио",
      lblGlideMode: "Режим Pitch Glide", lblGlideTime: "Время глайда",
      mAdsr: "Огибающая ADSR арпеджиатора", lblAtk: "Attack (Атака)", lblDec: "Decay (Спад)", lblSus: "Sustain (Удержание)", lblRel: "Release (Затухание)",
      saveTitle: "Сохранить запись", fmt: "Формат", fname: "Имя файла", cancel: "Отмена", save: "Сохранить",
      optAuto: "Авто (по аккорду)", optMaj: "Мажор", optMin: "Минор", optNorm: "Норм", optDot: "С точкой", optTrip: "Триоль"
    }
  };
  let curLang = localStorage.getItem("alien_y2k_lang") || "en";
  function applyLang(lang) {
    curLang = lang; localStorage.setItem("alien_y2k_lang", lang);
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    const t = I18N[lang];
    const setT = (sel, txt) => { const el = document.querySelector(sel); if (el) el.textContent = txt; };
    const setL = (forId, txt) => { const el = document.querySelector(`label[for="${forId}"]`); if (el) el.textContent = txt; };
    setT(".hint-text", t.hint);
    const pills = document.querySelectorAll(".metric-label");
    if (pills[0]) pills[0].textContent = t.tremLfo;
    if (pills[1]) pills[1].textContent = t.panLfo;
    const titles = document.querySelectorAll(".module-title");
    [t.mPresets, t.mDrone, t.mLfo1, t.mLfo2, t.mArp, t.mAdsr].forEach((txt, i) => {
      if (titles[i]) titles[i].innerHTML = `<span class="dot-lime"></span> ${txt}`;
    });
    setL("presetSelect", t.lblPreset);
    const inp = document.getElementById("newPresetName"); if (inp) inp.placeholder = t.phPreset;
    setT("#savePresetBtn", t.btnSave);
    setL("bpmSlider", t.lblBpm); setL("tuningSelect", t.lblTuning); setL("rootSelect", t.lblRoot); setL("chordSelect", t.lblChord); setL("progressionSelect", t.lblProg);
    setL("droneWaveSelect", t.lblWave); setL("detuneSlider", t.lblDetune); setL("droneVolSlider", t.lblDroneVol); setL("droneNoiseSlider", t.lblDroneNoise);
    setL("preNoiseSlider", t.lblPreNoise); setL("cutoffSlider", t.lblCutoff); setL("resoSlider", t.lblReso); setL("delaySlider", t.lblDelay); setL("reverbSlider", t.lblReverb);
    setL("tremDepthSlider", t.lblTremDepth); setL("tremHzSlider", t.lblTremHz); setL("tremDivSelect", t.lblTremDiv); setL("tremFeelSelect", t.lblTremFeel);
    setL("panDepthSlider", t.lblPanDepth); setL("panHzSlider", t.lblPanHz); setL("panDivSelect", t.lblPanDiv); setL("panFeelSelect", t.lblPanFeel);
    setL("arpToggle", t.lblArpOn); setL("arpScaleSelect", t.lblArpScale); setL("arpWaveSelect", t.lblArpWave); setL("arpVolSlider", t.lblArpVol);
    setL("arpCutoffSlider", t.lblArpCut); setL("arpResoSlider", t.lblArpRes); setL("arpDivSelect", t.lblArpDiv); setL("arpFeelSelect", t.lblArpFeel);
    setL("glideModeSelect", t.lblGlideMode); setL("glideTimeSlider", t.lblGlideTime);
    setL("adsrAttack", t.lblAtk); setL("adsrDecay", t.lblDec); setL("adsrSustain", t.lblSus); setL("adsrRelease", t.lblRel);
    setT("#modalTitle", t.saveTitle); setL("recFormatSelect", t.fmt); setL("recFileName", t.fname);
    setT("#cancelSaveBtn", t.cancel); setT("#confirmSaveBtn", t.save);
  }

  // Zero-CPU рекордер (подключается к masterLimiter только во время записи)
  let isRec = false, isRecPaused = false, recNode = null, recL = [], recR = [], recRate = 48000;
  function encodeWav(left, right, rate) {
    const len = left.length, buf = new ArrayBuffer(44 + len * 4), v = new DataView(buf);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    w(0, "RIFF"); v.setUint32(4, 36 + len * 4, true); w(8, "WAVE"); w(12, "fmt ");
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true);
    w(36, "data"); v.setUint32(40, len * 4, true);
    let off = 44;
    for (let i = 0; i < len; i++) {
      const l = Math.max(-1, Math.min(1, left[i])), r = Math.max(-1, Math.min(1, right[i]));
      v.setInt16(off, l < 0 ? l * 0x8000 : l * 0x7FFF, true); off += 2;
      v.setInt16(off, r < 0 ? r * 0x8000 : r * 0x7FFF, true); off += 2;
    }
    return new Blob([buf], { type: "audio/wav" });
  }

  document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
  applyLang(curLang);

  const recBtn = document.getElementById("recBtn"), pauseBtn = document.getElementById("recPauseBtn"), modal = document.getElementById("saveModal");
  recBtn.addEventListener("click", () => {
    if (!isRec) {
      if (!window._synthCtx || !window._synthLimiter) { document.getElementById("playBtn").click(); }
      const ac = window._synthCtx, lim = window._synthLimiter;
      if (!ac || !lim) return;
      recRate = ac.sampleRate; recL = []; recR = []; isRec = true; isRecPaused = false;
      recNode = ac.createScriptProcessor(4096, 2, 2);
      recNode.onaudioprocess = (e) => {
        if (!isRec || isRecPaused) return;
        recL.push(new Float32Array(e.inputBuffer.getChannelData(0)));
        recR.push(new Float32Array(e.inputBuffer.getChannelData(1)));
      };
      lim.connect(recNode); recNode.connect(ac.destination);
      recBtn.textContent = "■ STOP"; recBtn.classList.add("is-rec"); pauseBtn.hidden = false;
    } else {
      isRec = false;
      if (recNode) { try { window._synthLimiter.disconnect(recNode); recNode.disconnect(); } catch (e) {} recNode = null; }
      recBtn.textContent = "● REC"; recBtn.classList.remove("is-rec"); pauseBtn.hidden = true;
      const d = new Date(), pad = (n) => String(n).padStart(2, "0");
      document.getElementById("recFileName").value = `AlienSynth_${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}-${pad(d.getHours())}-${pad(d.getMinutes())}.wav`;
      modal.hidden = false;
    }
  });
  pauseBtn.addEventListener("click", () => { isRecPaused = !isRecPaused; pauseBtn.textContent = isRecPaused ? "▶" : "❚❚"; });
  document.getElementById("recFormatSelect").addEventListener("change", (e) => {
    const inp = document.getElementById("recFileName");
    inp.value = inp.value.replace(/\.(wav|ogg)$/i, "") + "." + e.target.value;
  });
  const closeM = () => { modal.hidden = true; recL = []; recR = []; };
  document.getElementById("closeModalBtn").onclick = closeM;
  document.getElementById("cancelSaveBtn").onclick = closeM;
  document.getElementById("confirmSaveBtn").onclick = async () => {
    const hint = document.querySelector(".hint-text");
    try {
      const total = recL.reduce((a, b) => a + b.length, 0);
      if (!total) { if (hint) hint.textContent = "Empty buffer (0 sec)"; closeM(); return; }
      const L = new Float32Array(total), R = new Float32Array(total);
      let pos = 0;
      for (let i = 0; i < recL.length; i++) { L.set(recL[i], pos); R.set(recR[i], pos); pos += recL[i].length; }
      const blob = encodeWav(L, R, recRate);
      const fname = document.getElementById("recFileName").value.trim() || "AlienSynth.wav";
      const folder = document.getElementById("recPathSelect").value;
      if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Filesystem) {
        const ab = await blob.arrayBuffer();
        const bytes = new Uint8Array(ab);
        let bin = "";
        for (let i = 0; i < bytes.byteLength; i += 8192) {
          bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
        }
        const base64 = btoa(bin);
        const dir = folder === "DOWNLOADS" ? "EXTERNAL_STORAGE" : folder;
        const relPath = folder === "DOWNLOADS" ? ("Download/" + fname) : ("AlienSynth/" + fname);
        await window.Capacitor.Plugins.Filesystem.writeFile({
          path: relPath,
          data: base64,
          directory: dir,
          recursive: true
        });
        if (hint) { hint.textContent = "Saved: " + relPath; hint.style.color = "#7cff00"; }
      } else {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = fname;
        a.click();
      }
    } catch (err) {
      if (hint) { hint.textContent = "ERR: " + err.message; hint.style.color = "#ff5555"; }
    }
    closeM();
  };
})();
