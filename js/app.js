/* ==========================================================================
   TOMORROW X ALIVE v2.0 (Phase 1) — Expanded Visual Novel & Survival Engine
   - 7-Day 3-Act Loop (ACT 1 Common -> ACT 2 Personal Route -> ACT 3 Finale)
   - Dual-Axis Stats (Romance x Trust) + Noise Gauge + 12-Zone Exploration
   - TXT-LINK Interactive Messenger + Workshop Crafting/Gifts
   - 3 Interactive Survival Minigames (Breath / Radio / Defense)
   - Triangle Jealousy Events + 18 Multi-Endings + 6 Save Slots
   ========================================================================== */

(() => {
  const AUTO_SAVE_KEY = 'txa_autosave_v2';
  const SLOT_PREFIX = 'txa_slot_v2_';
  const META_KEY = 'txa_meta_v2';

  /* ---------- WEB AUDIO SYNTH ---------- */
  const SFX = (() => {
    let ctx = null;
    let enabled = true;
    function ensure() {
      if (!enabled) return null;
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    }
    function beep(freq = 520, duration = 0.05, type = 'sine', gainVal = 0.04) {
      const c = ensure();
      if (!c) return;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, c.currentTime);
      g.gain.setValueAtTime(gainVal, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + duration);
      osc.connect(g);
      g.connect(c.destination);
      osc.start();
      osc.stop(c.currentTime + duration);
    }
    function click() { beep(640, 0.045, 'triangle', 0.05); }
    function typeTick() { beep(340 + Math.random() * 80, 0.02, 'square', 0.012); }
    function love() { beep(660, 0.09, 'sine', 0.055); setTimeout(() => beep(880, 0.14, 'sine', 0.055), 85); }
    function alert() { beep(240, 0.12, 'sawtooth', 0.06); setTimeout(() => beep(180, 0.16, 'sawtooth', 0.06), 130); }
    function radio() {
      const c = ensure();
      if (!c) return;
      const bufSize = c.sampleRate * 0.14;
      const buf = c.createBuffer(1, bufSize, c.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * 0.18;
      const src = c.createBufferSource();
      src.buffer = buf;
      const g = c.createGain();
      g.gain.setValueAtTime(0.05, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.14);
      src.connect(g);
      g.connect(c.destination);
      src.start();
    }
    return {
      click, typeTick, love, alert, radio,
      toggle: () => { enabled = !enabled; return enabled; },
      isEnabled: () => enabled
    };
  })();

  /* ---------- PERSISTENT COLLECTION META ---------- */
  function loadMeta() {
    try {
      const raw = localStorage.getItem(META_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { polaroids: [], endings: [] };
  }
  function saveMeta(meta) {
    try { localStorage.setItem(META_KEY, JSON.stringify(meta)); } catch (_) {}
  }
  function unlockPolaroid(memberId) {
    const meta = loadMeta();
    if (!meta.polaroids.includes(memberId)) {
      meta.polaroids.push(memberId);
      saveMeta(meta);
      const m = GAME_DATA.characters[memberId];
      if (m) showToast(`📸 폴라로이드 해금: ${m.name}`, 'love');
    }
  }
  function unlockEnding(endingId) {
    const meta = loadMeta();
    if (!meta.endings.includes(endingId)) {
      meta.endings.push(endingId);
      saveMeta(meta);
    }
  }

  /* ---------- GAME STATE ---------- */
  let state = GAME_DATA.createInitialState('모아');
  let activeScene = null;
  let pendingReply = null;
  let typingTimer = null;
  let fullCurrentText = '';
  let isTyping = false;
  let qteTimer = null;
  let qteEndAt = 0;
  let saveModalMode = 'save';
  let mapTabMode = 'members';
  let craftTabMode = 'craft';
  let activeChatId = null;

  const $ = (id) => document.getElementById(id);
  const screens = { title: $('screen-title'), game: $('screen-game'), ending: $('screen-ending') };

  /* ---------- HELPERS ---------- */
  function formatText(str) {
    return (str || '').replace(/\{name\}/g, state.playerName);
  }
  function switchScreen(name) {
    Object.entries(screens).forEach(([k, el]) => el.classList.toggle('active', k === name));
  }
  function showToast(text, style = '') {
    const layer = $('toast-layer');
    const div = document.createElement('div');
    div.className = `toast-pill ${style}`;
    div.textContent = text;
    layer.appendChild(div);
    setTimeout(() => div.remove(), 2400);
  }
  function triggerShake() {
    const stage = $('vn-stage');
    stage.classList.remove('shake');
    void stage.offsetWidth;
    stage.classList.add('shake');
  }
  function getTopMember() {
    if (state.routeMember) return state.routeMember;
    let best = 'soobin';
    let bestScore = -1;
    GAME_DATA.memberOrder.forEach((id) => {
      const score = (state.affection[id] || 0) * 1.2 + (state.trust[id] || 0) * 0.5;
      if (score > bestScore) { bestScore = score; best = id; }
    });
    return best;
  }

  /* ---------- EFFECTS ENGINE (2-Axis, Noise, Materials, Clues) ---------- */
  function applyEffects(effects) {
    if (!effects) return;
    if (typeof effects.mental === 'number' && effects.mental !== 0) {
      state.mental = Math.max(0, Math.min(100, state.mental + effects.mental));
      showToast(`🧠 멘탈 ${effects.mental > 0 ? '+' : ''}${effects.mental}`, effects.mental < 0 ? 'warn' : '');
    }
    if (typeof effects.supplies === 'number' && effects.supplies !== 0) {
      state.supplies = Math.max(0, state.supplies + effects.supplies);
      showToast(`🎒 물자 ${effects.supplies > 0 ? '+' : ''}${effects.supplies}`, effects.supplies < 0 ? 'warn' : '');
    }
    if (typeof effects.defense === 'number' && effects.defense !== 0) {
      state.defense = Math.max(0, state.defense + effects.defense);
      showToast(`🛡️ 방어력 ${effects.defense > 0 ? '+' : ''}${effects.defense}`, effects.defense < 0 ? 'warn' : '');
    }
    if (typeof effects.noise === 'number' && effects.noise !== 0) {
      state.noise = Math.max(0, Math.min(100, state.noise + effects.noise));
      showToast(`🔊 소음 ${effects.noise > 0 ? '+' : ''}${effects.noise}%`, effects.noise > 0 ? 'warn' : '');
    }
    if (effects.materials) {
      Object.entries(effects.materials).forEach(([k, v]) => {
        if (!v) return;
        state.materials[k] = Math.max(0, (state.materials[k] || 0) + v);
        const info = GAME_DATA.materialLabels[k];
        if (info) showToast(`${info.icon} ${info.name} ${v > 0 ? '+' : ''}${v}`);
      });
    }
    if (effects.clue && !state.clues.includes(effects.clue)) {
      state.clues.push(effects.clue);
      const c = GAME_DATA.clues[effects.clue];
      if (c) showToast(`🔍 핵심 단서 확보: ${c.title}`, 'love');
    }
    if (effects.flag) {
      state.flags = state.flags || {};
      state.flags[effects.flag] = true;
    }
    if (effects.flags) {
      state.flags = state.flags || {};
      Object.assign(state.flags, effects.flags);
    }
    let playedLove = false;
    let playedWarn = false;
    if (effects.affection) {
      Object.entries(effects.affection).forEach(([mId, delta]) => {
        if (!delta) return;
        state.affection[mId] = Math.max(0, Math.min(100, (state.affection[mId] || 0) + delta));
        const m = GAME_DATA.characters[mId];
        if (m) {
          if (delta > 0) {
            showToast(`💖 ${m.name} 애정 +${delta}`, 'love');
            playedLove = true;
          } else {
            showToast(`💔 ${m.name} 애정 ${delta}`, 'warn');
            playedWarn = true;
          }
        }
      });
    }
    if (effects.trust) {
      Object.entries(effects.trust).forEach(([mId, delta]) => {
        if (!delta) return;
        state.trust[mId] = Math.max(0, Math.min(100, (state.trust[mId] || 0) + delta));
        const m = GAME_DATA.characters[mId];
        if (m) {
          showToast(`${delta < 0 ? '⚠️' : '🛡️'} ${m.name} 신뢰 ${delta > 0 ? '+' : ''}${delta}`, delta < 0 ? 'warn' : '');
          if (delta < 0) playedWarn = true;
        }
      });
    }
    if (typeof effects.topAffection === 'number' && effects.topAffection !== 0) {
      const top = getTopMember();
      const delta = effects.topAffection;
      state.affection[top] = Math.max(0, Math.min(100, (state.affection[top] || 0) + delta));
      showToast(`${delta > 0 ? '💖' : '💔'} ${GAME_DATA.characters[top].name} 애정 ${delta > 0 ? '+' : ''}${delta}`, delta > 0 ? 'love' : 'warn');
      if (delta > 0) playedLove = true; else playedWarn = true;
    }
    if (typeof effects.topTrust === 'number' && effects.topTrust !== 0) {
      const top = getTopMember();
      const delta = effects.topTrust;
      state.trust[top] = Math.max(0, Math.min(100, (state.trust[top] || 0) + delta));
      showToast(`${delta < 0 ? '⚠️' : '🛡️'} ${GAME_DATA.characters[top].name} 신뢰 ${delta > 0 ? '+' : ''}${delta}`, delta < 0 ? 'warn' : '');
      if (delta < 0) playedWarn = true;
    }
    if (playedWarn) SFX.alert();
    else if (playedLove) SFX.love();
    updateHud();
  }

  function getWeekNumber(day) {
    if (day <= 7) return 1;
    if (day <= 14) return 2;
    return 3;
  }

  function updateHud() {
    state.week = getWeekNumber(state.day);
    const timeLabel = { morning: '오전', day: '낮', evening: '저녁', night: '밤' }[state.timeOfDay] || '낮';
    const dayPill = $('hud-day');
    dayPill.textContent = `W${state.week} · DAY ${state.day}/${state.maxDays || 21} · ${timeLabel}`;
    dayPill.classList.toggle('night', state.timeOfDay === 'night');

    const locObj = GAME_DATA.locations[state.location];
    $('hud-location').textContent = locObj ? locObj.name : state.location;

    $('hud-mental-val').textContent = state.mental;
    const mBar = $('hud-mental-bar');
    mBar.style.width = `${state.mental}%`;
    mBar.classList.toggle('low', state.mental <= 30);

    const nEl = $('hud-noise-val');
    nEl.textContent = `${state.noise}%`;
    nEl.style.color = state.noise >= 65 ? '#ff5c7c' : '#6eff66';

    $('hud-supply-val').textContent = state.supplies;
    $('hud-defense-val').textContent = state.defense;
    $('fx-vignette').classList.toggle('danger', state.mental <= 25 || state.noise >= 75 || Boolean(qteTimer));

    const badge = $('msg-badge');
    const unread = getUnreadChatCount();
    badge.textContent = unread;
    badge.classList.toggle('hidden', unread <= 0);
  }

  function updateSoundButtons() {
    const on = SFX.isEnabled();
    $('btn-sound').textContent = on ? '🔊' : '🔇';
    $('btn-title-sound').textContent = on ? '🔊 SFX ON' : '🔇 SFX OFF';
  }

  /* ---------- SAVE / LOAD (6 SLOTS) ---------- */
  function autoSave() {
    try {
      const payload = {
        state,
        savedAt: new Date().toLocaleString('ko-KR', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
      };
      localStorage.setItem(AUTO_SAVE_KEY, JSON.stringify(payload));
      refreshContinueButton();
    } catch (_) {}
  }
  function refreshContinueButton() {
    const btn = $('btn-continue');
    const meta = $('continue-meta');
    try {
      const raw = localStorage.getItem(AUTO_SAVE_KEY);
      if (!raw) { btn.disabled = true; meta.textContent = '저장 기록 없음'; return; }
      const parsed = JSON.parse(raw);
      btn.disabled = false;
      meta.textContent = `W${getWeekNumber(parsed.state.day || 1)} · DAY ${parsed.state.day}/21 · ${parsed.state.playerName}`;
    } catch (_) { btn.disabled = true; }
  }
  function saveToSlot(slotNum) {
    const payload = {
      state: JSON.parse(JSON.stringify(state)),
      savedAt: new Date().toLocaleString('ko-KR', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
    };
    localStorage.setItem(SLOT_PREFIX + slotNum, JSON.stringify(payload));
    SFX.click();
    showToast(`💾 슬롯 0${slotNum} 저장 완료!`);
    renderSaveSlots();
  }
  function loadFromData(savedState) {
    clearQte();
    GAME_MINIGAMES.cleanup();
    $('minigame-overlay').classList.add('hidden');
    state = Object.assign(GAME_DATA.createInitialState(savedState.playerName), savedState);
    state.clearedSubZones = state.clearedSubZones || [];
    pendingReply = null;
    closeAllModals();
    switchScreen('game');
    updateHud();
    if (state.mode === 'map') openDayMap();
    else if (state.mode === 'night_select') openNightWatchSelect();
    else loadSceneById(state.sceneId, state.lineIndex || 0);
  }

  /* ---------- QTE ENGINE ---------- */
  function clearQte() {
    if (qteTimer) { clearInterval(qteTimer); qteTimer = null; }
    $('qte-banner').classList.add('hidden');
    $('fx-vignette').classList.toggle('danger', state.mental <= 25 || state.noise >= 75);
  }
  function startQte(seconds, onTimeout) {
    clearQte();
    $('qte-banner').classList.remove('hidden');
    $('fx-vignette').classList.add('danger');
    SFX.alert();
    const totalMs = seconds * 1000;
    qteEndAt = Date.now() + totalMs;
    qteTimer = setInterval(() => {
      const remain = Math.max(0, qteEndAt - Date.now());
      $('qte-fill').style.width = `${(remain / totalMs) * 100}%`;
      $('qte-timer-text').textContent = `${(remain / 1000).toFixed(1)}s`;
      if (remain <= 0) { clearQte(); onTimeout(); }
    }, 60);
  }

  /* ---------- SCENE & DIALOGUE ENGINE ---------- */
  function setSceneVisuals(locationId, charId, expr, isRadio = false, radioTag = '') {
    if (locationId) {
      state.location = locationId;
      $('scene-bg').innerHTML = GAME_ART.renderBackground(locationId);
    }
    const charSlot = $('char-slot');
    if (charId && GAME_DATA.characters[charId]) {
      const prevChar = charSlot.dataset.char;
      charSlot.innerHTML = GAME_ART.renderCharacter(charId, expr || 'normal');
      charSlot.dataset.char = charId;
      if (prevChar !== charId) {
        charSlot.classList.remove('enter');
        void charSlot.offsetWidth;
        charSlot.classList.add('enter');
      }
    } else {
      charSlot.innerHTML = '';
      charSlot.dataset.char = '';
    }
    $('radio-banner').classList.toggle('hidden', !isRadio);
    $('dialogue-box').classList.toggle('radio-mode', Boolean(isRadio));
    if (isRadio && radioTag) $('radio-sender-tag').textContent = radioTag;
    updateHud();
  }

  function typeText(text) {
    clearInterval(typingTimer);
    const el = $('dialogue-text');
    fullCurrentText = formatText(text);
    el.textContent = '';
    isTyping = true;
    $('dialogue-next').style.visibility = 'hidden';
    let i = 0;
    typingTimer = setInterval(() => {
      i += 1;
      el.textContent = fullCurrentText.slice(0, i);
      if (i % 4 === 0) SFX.typeTick();
      if (i >= fullCurrentText.length) finishTyping();
    }, 20);
  }
  function finishTyping() {
    clearInterval(typingTimer);
    $('dialogue-text').textContent = fullCurrentText;
    isTyping = false;
    $('dialogue-next').style.visibility = 'visible';
  }

  function renderCurrentLine() {
    if (!activeScene) return;
    $('map-overlay').classList.add('hidden');
    $('night-overlay').classList.add('hidden');
    $('choice-layer').classList.add('hidden');
    $('choice-layer').innerHTML = '';

    const line = pendingReply || activeScene.lines[state.lineIndex];
    if (!line) { handleSceneEnd(); return; }

    if (activeScene.timeOfDay) state.timeOfDay = activeScene.timeOfDay;
    setSceneVisuals(activeScene.location, line.char, line.expr, activeScene.radio, activeScene.radioTag);

    const spEl = $('speaker-name');
    const roleEl = $('speaker-role');
    if (line.speaker) {
      spEl.classList.remove('hidden');
      spEl.textContent = line.speaker;
      const member = line.char ? GAME_DATA.characters[line.char] : null;
      if (member) {
        spEl.style.color = member.color;
        spEl.style.borderLeftColor = member.color;
        spEl.style.background = `${member.color}22`;
        roleEl.classList.remove('hidden');
        roleEl.textContent = member.role;
      } else {
        spEl.style.color = '#6eff66';
        spEl.style.borderLeftColor = '#6eff66';
        spEl.style.background = 'rgba(110,255,102,0.16)';
        roleEl.classList.add('hidden');
      }
    } else {
      spEl.classList.add('hidden');
      roleEl.classList.add('hidden');
    }

    const formatted = formatText(line.text);
    const lastLog = state.backlog[state.backlog.length - 1];
    if (!lastLog || lastLog.text !== formatted) {
      state.backlog.push({ speaker: line.speaker || '내레이션', text: formatted });
      if (state.backlog.length > 60) state.backlog.shift();
    }

    typeText(line.text);

    const isLastLine = !pendingReply && state.lineIndex === activeScene.lines.length - 1;
    if (isLastLine && activeScene.choices && activeScene.choices.length > 0) {
      renderChoices(activeScene.choices);
    }
    autoSave();
  }

  function renderChoices(choices) {
    const layer = $('choice-layer');
    layer.innerHTML = '';
    layer.classList.remove('hidden');
    choices.forEach((ch) => {
      if (!checkCondition(ch)) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `choice-btn ${ch.qte ? 'qte-choice' : ''}`;
      const lackSupply = ch.requireSupplies && state.supplies < ch.requireSupplies;
      const lackClue = ch.requireClue && !state.clues.includes(ch.requireClue);
      const lackFlag = ch.requireFlag && !(state.flags && state.flags[ch.requireFlag]);
      const locked = Boolean(lackSupply || lackClue || lackFlag);
      if (locked) { btn.disabled = true; btn.style.opacity = '0.45'; }

      const spanText = document.createElement('span');
      spanText.textContent = formatText(ch.text);
      btn.appendChild(spanText);

      if (ch.tag) {
        const tag = document.createElement('span');
        tag.className = `choice-tag ${(ch.requireSupplies || locked) ? 'cost' : ''}`;
        if (lackSupply) tag.textContent = '물자 부족';
        else if (lackClue) tag.textContent = '단서 필요';
        else if (lackFlag) tag.textContent = '선행 조건 필요';
        else tag.textContent = ch.tag;
        btn.appendChild(tag);
      }

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        SFX.click();
        clearQte();
        layer.classList.add('hidden');
        if (ch.payoffToast) showToast(`✨ 복선 회수: ${ch.payoffToast}`, 'love');
        applyEffects(ch.effects);
        if (state.mental <= 0) { showEnding('bad_mental'); return; }
        if (ch.reply) { pendingReply = ch.reply; renderCurrentLine(); }
        else if (ch.next) loadSceneById(ch.next);
        else handleSceneEnd();
      });
      layer.appendChild(btn);
    });

    if (activeScene.qteSeconds) {
      startQte(activeScene.qteSeconds, () => {
        layer.classList.add('hidden');
        triggerShake();
        showToast('⏱ 시간 초과! 대응이 늦어졌다!', 'warn');
        applyEffects(activeScene.timeoutEffects);
        if (state.mental <= 0) { showEnding('bad_mental'); return; }
        loadSceneById(activeScene.timeoutNext);
      });
    }
  }

  function advanceDialogue() {
    if (state.mode !== 'vn' || !activeScene) return;
    if (!$('choice-layer').classList.contains('hidden')) {
      if (isTyping) finishTyping();
      return;
    }
    if (isTyping) { finishTyping(); return; }
    SFX.click();
    if (pendingReply) { pendingReply = null; handleSceneEnd(); return; }
    if (state.lineIndex < activeScene.lines.length - 1) {
      state.lineIndex += 1;
      renderCurrentLine();
    } else {
      handleSceneEnd();
    }
  }

  /* ---------- TRIANGLE EVENT CHECKER ---------- */
  function checkTriangleEvent() {
    for (const tri of GAME_STORY.triangleEvents) {
      if (state.triggeredTriangles.includes(tri.id)) continue;
      const [a, b] = tri.pair;
      if ((state.affection[a] || 0) >= tri.minAffection && (state.affection[b] || 0) >= tri.minAffection) {
        state.triggeredTriangles.push(tri.id);
        showToast('⚡ 생존 의견 충돌 이벤트 발생!', 'love');
        loadSceneObj(tri.id, { ...tri, timeOfDay: 'day', onEnd: 'after_day_event' });
        return true;
      }
    }
    return false;
  }

  /* ---------- SCENE END & FLOW ROUTER ---------- */
  function handleSceneEnd() {
    clearQte();
    const endedScene = activeScene;
    if (endedScene && endedScene.effects) {
      applyEffects(endedScene.effects);
      if (state.mental <= 0) { showEnding('bad_mental'); return; }
    }

    // Trigger Radio Tuning Minigame if attached to scene
    if (endedScene && endedScene.triggerMinigame === 'radio') {
      GAME_MINIGAMES.startRadio($('minigame-overlay'), { targetFreq: endedScene.targetFreq }, (res) => {
        if (res.success) {
          showToast('📡 주파수 고정 성공! 신뢰 +6 · 단서 확인!', 'love');
          applyEffects({ trust: { soobin: 6, taehyun: 6 }, mental: 5 });
        }
        startNightDefenseMinigame();
      });
      return;
    }

    const action = endedScene ? endedScene.onEnd : null;
    if (action === 'enter_day_map') {
      unlockDailyChats();
      openDayMap();
    } else if (action === 'after_day_event') {
      // Check if noise >= 75 -> Stealth Breath-Hold Minigame!
      if (state.noise >= 75) {
        triggerShake();
        showToast('⚠ 소음이 너무 커서 감염자가 접근한다!', 'warn');
        GAME_MINIGAMES.startBreath($('minigame-overlay'), {}, (res) => {
          state.noise = 20;
          if (res.success) {
            showToast('🫁 숨참기 성공! 무사히 따돌렸다! (멘탈 +5)');
            applyEffects({ mental: 5 });
          } else {
            showToast('💥 들켰다! 겨우 도망쳤지만 멘탈 -15', 'warn');
            applyEffects({ mental: -15 });
            if (state.mental <= 0) { showEnding('bad_mental'); return; }
          }
          continueAfterDayEvent();
        });
        return;
      }
      continueAfterDayEvent();
    } else if (action === 'start_night_defense') {
      startNightDefenseMinigame();
    } else if (action === 'enter_night_watch') {
      openNightWatchSelect();
    } else if (action === 'advance_next_day') {
      advanceNextDay();
    } else if (action === 'trigger_ending') {
      evaluateAndShowEnding();
    }
  }

  function continueAfterDayEvent() {
    if (checkTriangleEvent()) return;
    if (state.ap > 0) {
      openDayMap();
      return;
    }
    startEveningEventForDay(state.day);
  }

  function startEveningEventForDay(day) {
    state.timeOfDay = 'evening';
    if (day === 1) {
      loadSceneById('radio_day_1');
    } else if (day === 3) {
      startEveningTriageMinigame();
    } else if (day === 5) {
      loadSceneById('radio_day_2');
    } else if (day === 7) {
      startEveningStealthMinigame();
    } else if (day === 9 && state.routeMember) {
      loadSceneObj(`route_${state.routeMember}_d5`, GAME_STORY.personalRoutes[state.routeMember].day5);
    } else if (day === 12) {
      loadSceneById('radio_day_3');
    } else if (day === 14) {
      startEveningTriageMinigame();
    } else if (day === 16) {
      loadSceneById('radio_day_4');
    } else if (day === 18) {
      startEveningStealthMinigame();
    } else if (day === 20 && state.routeMember) {
      loadSceneObj(`route_${state.routeMember}_d6`, GAME_STORY.personalRoutes[state.routeMember].day6);
    } else {
      startEveningCircuitMinigame();
    }
  }

  function startEveningTriageMinigame() {
    setSceneVisuals('base', null, 'normal', false);
    GAME_MINIGAMES.startTriage($('minigame-overlay'), {}, (res) => {
      if (res.success) {
        showToast('🎒 보급품 분류 완벽! 물자 +1 · 멘탈 +6', 'love');
        applyEffects({ supplies: 1, mental: 6, materials: { food: 1, med: 1 } });
      } else {
        showToast('⚠ 보급 분류 지연! 소음 +10 · 멘탈 -6', 'warn');
        applyEffects({ noise: 10, mental: -6 });
      }
      startNightDefenseMinigame();
    });
  }

  function startEveningStealthMinigame() {
    setSceneVisuals('hallway', null, 'normal', false);
    GAME_MINIGAMES.startStealth($('minigame-overlay'), {}, (res) => {
      if (res.success) {
        showToast('👣 복도 잠입 성공! 소음 -15 · 신뢰 상승!', 'love');
        applyEffects({ noise: -15, topTrust: 6, materials: { wire: 1 } });
      } else {
        triggerShake();
        showToast('💥 잠입 발각! 멘탈 -12 · 소음 +15', 'warn');
        applyEffects({ mental: -12, noise: 15 });
        if (state.mental <= 0) { showEnding('bad_mental'); return; }
      }
      startNightDefenseMinigame();
    });
  }

  function startEveningCircuitMinigame(nextFn) {
    setSceneVisuals('boiler', null, 'normal', false);
    GAME_MINIGAMES.startCircuit($('minigame-overlay'), { title: state.day >= 18 ? '⚡ 옥상 비상 전력 최종 복구' : '⚡ 정전 비상 배전반 회로 복구' }, (res) => {
      if (res.success) {
        showToast('⚡ 배전반 복구 성공! 방어 +1 · 배터리 +1', 'love');
        applyEffects({ defense: 1, materials: { battery: 1 }, topTrust: 5 });
      } else {
        triggerShake();
        showToast('💥 회로 쇼트! 멘탈 -10 · 소음 +12', 'warn');
        applyEffects({ mental: -10, noise: 12 });
        if (state.mental <= 0) { showEnding('bad_mental'); return; }
      }
      if (typeof nextFn === 'function') nextFn();
      else startNightDefenseMinigame();
    });
  }

  function getDefenseVariantForDay(day) {
    if (day <= 3) return 'basic';
    if (day <= 7) return 'dual';
    if (day <= 14) return 'blackout';
    return 'decoy19k';
  }

  function startNightDefenseMinigame() {
    if ((state.day === 9 || state.day === 20) && !(state.flags && state.flags[`circuit_done_${state.day}`])) {
      state.flags = state.flags || {};
      state.flags[`circuit_done_${state.day}`] = true;
      startEveningCircuitMinigame(() => startNightDefenseMinigame());
      return;
    }
    state.timeOfDay = 'night';
    setSceneVisuals('hallway', null, 'normal', false);
    const hasDecoy = (state.inventory.decoy || 0) > 0;
    const variant = getDefenseVariantForDay(state.day);
    GAME_MINIGAMES.startDefense($('minigame-overlay'), { hasDecoy, variant }, (res) => {
      if (res.usedDecoy) {
        state.inventory.decoy -= 1;
        showToast('📡 음향 미끼 대성공! 피해 없이 돌파!', 'love');
        applyEffects({ defense: 1, mental: 6 });
      } else if (res.success) {
        showToast('🛡️ 야간 바리케이드 방어 성공! (방어력 +1)');
        applyEffects({ defense: 1 });
      } else {
        triggerShake();
        showToast('💥 바리케이드 손상! 멘탈 -16 · 방어 -1', 'warn');
        applyEffects({ mental: -16, defense: -1 });
        if (state.mental <= 0) { showEnding('bad_mental'); return; }
      }
      if (state.day >= 20) {
        showToast('🌅 20일차 마지막 밤을 버텨냈다! DAY 21 옥상 탈출 작전 시작!', 'love');
        advanceNextDay();
      } else {
        openNightWatchSelect();
      }
    });
  }

  function checkCondition(obj) {
    if (!obj) return true;
    const flags = state.flags || {};
    if (obj.ifFlag && !flags[obj.ifFlag]) return false;
    if (obj.ifNotFlag && flags[obj.ifNotFlag]) return false;
    if (obj.ifClue && !state.clues.includes(obj.ifClue)) return false;
    if (obj.ifNotClue && state.clues.includes(obj.ifClue)) return false;
    return true;
  }

  function loadSceneObj(sceneId, sceneObj, startIndex = 0) {
    state.mode = 'vn';
    state.sceneId = sceneId;
    state.lineIndex = startIndex;
    pendingReply = null;
    const filteredLines = (sceneObj.lines || []).filter(checkCondition);
    activeScene = { ...sceneObj, lines: filteredLines.length ? filteredLines : sceneObj.lines };
    if (sceneObj.shake) triggerShake();
    if (sceneObj.radio) SFX.radio();
    renderCurrentLine();
  }

  function loadSceneById(sceneId, startIndex = 0) {
    const direct =
      GAME_STORY[sceneId] ||
      GAME_STORY.radioAfter[sceneId] ||
      (GAME_STORY.finaleScenes && GAME_STORY.finaleScenes[sceneId]) ||
      GAME_STORY.routeTransitions[sceneId];
    if (direct) { loadSceneObj(sceneId, direct, startIndex); return; }

    if (sceneId.startsWith('day_')) {
      const [, memberId, idxStr] = sceneId.split('_');
      const ep = GAME_STORY.dayEvents[memberId][Number(idxStr)] || GAME_STORY.dayEvents[memberId][0];
      loadSceneObj(sceneId, { ...ep, timeOfDay: 'day', onEnd: 'after_day_event' }, startIndex);
    } else if (sceneId.startsWith('sub_')) {
      const zoneId = sceneId.replace('sub_', '');
      loadSceneObj(sceneId, { ...GAME_STORY.subZoneEvents[zoneId], timeOfDay: 'day' }, startIndex);
    } else if (sceneId.startsWith('radio_day_')) {
      const dayNum = Number(sceneId.replace('radio_day_', ''));
      loadSceneObj(sceneId, GAME_STORY.radioEvents[dayNum], startIndex);
    } else if (sceneId.startsWith('watch_')) {
      const [, memberId, idxStr] = sceneId.split('_');
      const arr = GAME_STORY.nightWatchEvents[memberId];
      const ep = arr[Number(idxStr)] || arr[0];
      loadSceneObj(sceneId, ep, startIndex);
    } else if (sceneId.startsWith('route_')) {
      const [, memberId, dayTag] = sceneId.split('_');
      const ep = GAME_STORY.personalRoutes[memberId]?.[dayTag === 'd5' ? 'day5' : 'day6'];
      if (ep) loadSceneObj(sceneId, ep, startIndex);
      else openDayMap();
    } else {
      openDayMap();
    }
  }

  /* ---------- 12-ZONE TABBED MAP EXPLORATION ---------- */
  function openDayMap() {
    state.mode = 'map';
    state.timeOfDay = 'day';
    state.location = 'base';
    setSceneVisuals('base', null, 'normal', false);
    $('choice-layer').classList.add('hidden');
    $('night-overlay').classList.add('hidden');
    $('map-overlay').classList.remove('hidden');

    const weekTitle = (GAME_DATA.weekTitles && GAME_DATA.weekTitles[getWeekNumber(state.day)]) || `WEEK ${getWeekNumber(state.day)}`;
    const routeBadge = state.routeMember ? ` · 💖 ${GAME_DATA.characters[state.routeMember].name} 루트` : '';
    $('map-kicker').textContent = `${weekTitle} · DAY ${state.day}/21${routeBadge}`;
    $('map-ap-badge').textContent = `남은 행동 ${state.ap} / ${state.maxAp}`;

    $('map-tab-members').classList.toggle('active', mapTabMode === 'members');
    $('map-tab-subs').classList.toggle('active', mapTabMode === 'subs');

    const grid = $('map-grid');
    grid.innerHTML = '';

    if (mapTabMode === 'members') {
      GAME_DATA.memberOrder.forEach((memberId) => {
        const m = GAME_DATA.characters[memberId];
        const loc = GAME_DATA.locations[m.zone];
        const epCount = GAME_STORY.dayEvents[memberId].length;
        const visitedCount = state.memberVisits[memberId] || 0;
        const allDone = visitedCount >= epCount;
        const visitedToday = state.visitedToday.includes(memberId);
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'zone-card';
        card.disabled = visitedToday || allDone;
        const statusLabel = allDone
          ? '· 모든 에피소드 완료'
          : (visitedToday ? `· 오늘 완료 (${visitedCount}/${epCount})` : `· EP ${visitedCount + 1}/${epCount} · 소음 +${loc.noise}%`);
        card.innerHTML = `
          <div class="zone-avatar">${GAME_ART.renderCharacter(memberId, 'normal')}</div>
          <div class="zone-info">
            <div class="zone-loc">${m.badge} ${loc.name} ${statusLabel}</div>
            <div class="zone-member" style="color:${m.color}">${m.name}</div>
            <div class="zone-desc">${loc.reward}</div>
            <div class="zone-heart">💖 애정 ${state.affection[memberId]} · 🛡️ 신뢰 ${state.trust[memberId]}</div>
          </div>`;
        card.addEventListener('click', () => {
          SFX.click();
          state.ap -= 1;
          state.noise = Math.min(100, state.noise + loc.noise);
          state.visitedToday.push(memberId);
          const epIndex = Math.min(state.memberVisits[memberId], epCount - 1);
          state.memberVisits[memberId] += 1;
          loadSceneById(`day_${memberId}_${epIndex}`);
        });
        grid.appendChild(card);
      });
    } else {
      GAME_DATA.subZoneOrder.forEach((zoneId) => {
        const loc = GAME_DATA.locations[zoneId];
        const cleared = (state.clearedSubZones || []).includes(zoneId);
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'zone-card sub-zone-card';
        card.disabled = cleared;
        card.innerHTML = `
          <div class="sub-zone-icon">${loc.badge}</div>
          <div class="zone-info">
            <div class="zone-loc">${loc.name} ${cleared ? '· 수색 완료' : ''}</div>
            <div class="zone-desc">${loc.reward}</div>
            <div class="zone-heart" style="color:${loc.noise < 0 ? '#6eff66' : '#ffcb6b'}">${cleared ? '재탐색 불필요' : loc.risk}</div>
          </div>`;
        card.addEventListener('click', () => {
          SFX.click();
          state.ap -= 1;
          state.visitedToday.push(zoneId);
          state.clearedSubZones = state.clearedSubZones || [];
          if (!state.clearedSubZones.includes(zoneId)) state.clearedSubZones.push(zoneId);
          loadSceneById(`sub_${zoneId}`);
        });
        grid.appendChild(card);
      });
    }
    autoSave();
  }

  /* ---------- NIGHT WATCH SELECTION ---------- */
  function openNightWatchSelect() {
    state.mode = 'night_select';
    state.timeOfDay = 'night';
    state.location = 'rooftop';
    setSceneVisuals('rooftop', null, 'normal', false);
    $('choice-layer').classList.add('hidden');
    $('map-overlay').classList.add('hidden');
    $('night-overlay').classList.remove('hidden');

    $('night-kicker').textContent = `WEEK ${getWeekNumber(state.day)} · DAY ${state.day}/21 심야 불침번`;
    const grid = $('night-grid');
    grid.innerHTML = '';

    const membersToShow = state.routeMember ? [state.routeMember] : GAME_DATA.memberOrder;
    membersToShow.forEach((memberId) => {
      const m = GAME_DATA.characters[memberId];
      const watchCount = state.nightWatches[memberId] || 0;
      const cappedInAct1 = state.act === 1 && watchCount >= 3;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'zone-card';
      card.disabled = cappedInAct1;
      card.innerHTML = `
        <div class="zone-avatar">${GAME_ART.renderCharacter(memberId, 'smile')}</div>
        <div class="zone-info">
          <div class="zone-loc">${cappedInAct1 ? '🌙 교대 완료 · 다른 멤버 선택' : '🌙 옥상 불침번 파트너'}</div>
          <div class="zone-member" style="color:${m.color}">${m.name}</div>
          <div class="zone-desc">${m.polaroidTitle}</div>
          <div class="zone-heart">💖 ${state.affection[memberId]} · 🛡️ ${state.trust[memberId]}</div>
        </div>`;
      card.addEventListener('click', () => {
        SFX.click();
        const idx = Math.min(state.nightWatches[memberId], GAME_STORY.nightWatchEvents[memberId].length - 1);
        state.nightWatches[memberId] += 1;
        unlockPolaroid(memberId);
        loadSceneById(`watch_${memberId}_${idx}`);
      });
      grid.appendChild(card);
    });
    autoSave();
  }

  /* ---------- DAY & WEEK PROGRESSION (21-Day 3-Week Chapter Schedule) ---------- */
  function advanceNextDay() {
    const schedule = GAME_DATA.chapterDays || [1, 3, 5, 7, 9, 12, 14, 16, 18, 20, 21];
    const prevDay = state.day;
    const nextDay = schedule.find((d) => d > prevDay) || 21;
    const skippedDays = Math.max(0, nextDay - prevDay - 1);

    state.day = nextDay;
    state.week = getWeekNumber(state.day);
    state.ap = state.maxAp;
    state.visitedToday = [];
    state.noise = Math.max(10, state.noise - 22);

    if (skippedDays > 0 && state.day < 21) {
      state.mental = Math.min(100, state.mental + 4);
      showToast(`📅 ${skippedDays}일 경과 — 거점을 보강하며 조용히 버텼다 (멘탈 +4)`);
    }

    // WEEK 1 -> WEEK 2 (ACT 2 Personal Route Lock at DAY 9)
    if (state.day >= 9 && !state.routeMember) {
      state.act = 2;
      state.routeMember = getTopMember();
      const rm = GAME_DATA.characters[state.routeMember];
      showToast(`💖 WEEK 2 진입! [${rm.name}] 개인 루트 시작!`, 'love');
      unlockDailyChats();
      openDayMap();
      return;
    }

    // WEEK 3 Finale (DAY 21 Dawn!)
    if (state.day >= 21) {
      state.act = 3;
      if (state.defense <= 0 && state.supplies <= 0) {
        showEnding('bad_breach');
        return;
      }
      loadSceneById('finale_start');
      return;
    }

    if (state.day === 16) {
      showToast('🔥 WEEK 3 · 탈출 카운트다운 돌입! (DAY 16/21)', 'love');
    } else {
      showToast(`🌅 WEEK ${state.week} · DAY ${state.day}/21 아침이 밝았다!`);
    }
    unlockDailyChats();
    openDayMap();
  }

  /* ---------- TXT-LINK INTERACTIVE MESSENGER ---------- */
  function unlockDailyChats() {
    GAME_STORY.messengerChats.forEach((chat) => {
      if (chat.day <= state.day && !state.messages.some((m) => m.id === chat.id)) {
        state.messages.push({ id: chat.id, replied: false, replyText: null, botReply: null });
        showToast(`📱 새 메시지 도착: ${chat.title}`, 'love');
      }
    });
    updateHud();
  }
  function getUnreadChatCount() {
    return state.messages.filter((m) => !m.replied).length;
  }
  function renderMessenger() {
    const threadsEl = $('messenger-threads');
    const logEl = $('messenger-chat-log');
    const repliesEl = $('messenger-replies');
    threadsEl.innerHTML = '';
    logEl.innerHTML = '';
    repliesEl.innerHTML = '';

    if (state.messages.length === 0) {
      logEl.innerHTML = '<p class="modal-sub">아직 수신된 메시지가 없습니다. 1일차 탐색을 시작하면 단톡방이 열립니다!</p>';
      return;
    }
    if (!activeChatId || !state.messages.some((m) => m.id === activeChatId)) {
      activeChatId = state.messages[state.messages.length - 1].id;
    }

    const topMember = getTopMember();
    state.messages.forEach((saved) => {
      const def = GAME_STORY.messengerChats.find((c) => c.id === saved.id);
      if (!def) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `thread-pill ${saved.id === activeChatId ? 'active' : ''}`;
      const label = def.dynamicTopMember ? `💬 ${GAME_DATA.characters[topMember].name} 1:1 톡` : `👥 ${def.title}`;
      btn.innerHTML = `${label} ${saved.replied ? '' : '<span class="unread-dot"></span>'}`;
      btn.addEventListener('click', () => { SFX.click(); activeChatId = saved.id; renderMessenger(); });
      threadsEl.appendChild(btn);
    });

    const curSaved = state.messages.find((m) => m.id === activeChatId);
    const curDef = GAME_STORY.messengerChats.find((c) => c.id === activeChatId);
    if (!curDef) return;

    const appendBubble = (senderId, text, isMe = false) => {
      const resolvedId = senderId === 'TOP' ? topMember : senderId;
      const m = !isMe ? GAME_DATA.characters[resolvedId] : null;
      const row = document.createElement('div');
      row.className = `chat-row ${isMe ? 'me' : 'them'}`;
      row.innerHTML = isMe
        ? `<div class="chat-bubble me">${formatText(text)}</div>`
        : `<div class="chat-avatar">${GAME_ART.renderCharacter(resolvedId, 'smile')}</div>
           <div><div class="chat-sender" style="color:${m.color}">${m.name}</div><div class="chat-bubble">${formatText(text)}</div></div>`;
      logEl.appendChild(row);
    };

    curDef.messages.forEach((msg) => appendBubble(msg.sender, msg.text, false));
    if (curSaved.replied) {
      appendBubble(null, curSaved.replyText, true);
      if (curSaved.botReply) appendBubble(curSaved.botReply.sender, curSaved.botReply.text, false);
      repliesEl.innerHTML = '<div class="modal-sub" style="margin:0;text-align:center;">답장 완료 ✓</div>';
    } else {
      curDef.replies.forEach((rep) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'choice-btn';
        b.textContent = formatText(rep.text);
        b.addEventListener('click', () => {
          SFX.click();
          curSaved.replied = true;
          curSaved.replyText = rep.text;
          curSaved.botReply = rep.botReply;
          applyEffects(rep.effects);
          renderMessenger();
          autoSave();
        });
        repliesEl.appendChild(b);
      });
    }
    logEl.scrollTop = logEl.scrollHeight;
  }

  /* ---------- WORKSHOP CRAFTING & MEMBER GIFTS ---------- */
  function canAfford(cost) {
    return Object.entries(cost).every(([k, v]) => (state.materials[k] || 0) >= v);
  }
  function renderCraftModal() {
    $('tab-craft').classList.toggle('active', craftTabMode === 'craft');
    $('tab-gift').classList.toggle('active', craftTabMode === 'gift');

    const matBar = $('craft-materials');
    matBar.innerHTML = Object.entries(GAME_DATA.materialLabels).map(([k, info]) =>
      `<span class="mat-pill">${info.icon} ${info.name} <strong>${state.materials[k] || 0}</strong></span>`
    ).join('');

    const body = $('craft-body');
    body.innerHTML = '';

    if (craftTabMode === 'craft') {
      Object.values(GAME_DATA.recipes).forEach((rec) => {
        const affordable = canAfford(rec.cost);
        const costStr = Object.entries(rec.cost).map(([k, v]) => `${GAME_DATA.materialLabels[k].icon}${v}`).join(' + ');
        const owned = !rec.instant ? `보유: ${state.inventory[rec.id] || 0}` : '즉시 사용';
        const card = document.createElement('div');
        card.className = 'craft-card';
        card.innerHTML = `
          <div class="craft-head">
            <strong>${rec.icon} ${rec.name}</strong>
            <span class="choice-tag">${owned}</span>
          </div>
          <p class="zone-desc">${rec.desc}</p>
          <div class="craft-foot">
            <span class="craft-cost">재료: ${costStr}</span>
            <button type="button" class="btn-punk btn-primary craft-btn" ${affordable ? '' : 'disabled'}>제작</button>
          </div>`;
        card.querySelector('.craft-btn').addEventListener('click', () => {
          if (!canAfford(rec.cost)) return;
          SFX.click();
          Object.entries(rec.cost).forEach(([k, v]) => { state.materials[k] -= v; });
          if (rec.instant) {
            applyEffects(rec.instant);
            showToast(`🛠️ ${rec.name} 제작 & 즉시 적용!`);
          } else {
            state.inventory[rec.id] = (state.inventory[rec.id] || 0) + 1;
            showToast(`🛠️ ${rec.name} 제작 완료!`);
          }
          renderCraftModal();
          autoSave();
        });
        body.appendChild(card);
      });
    } else {
      const giftRecipes = Object.values(GAME_DATA.recipes).filter((r) => r.category === 'gift' && (state.inventory[r.id] || 0) > 0);
      if (giftRecipes.length === 0) {
        body.innerHTML = '<p class="modal-sub">보유한 선물이 없습니다. [아이템 제작] 탭에서 멤버 맞춤 선물을 먼저 만들어 보세요!</p>';
        return;
      }
      const mismatchMap = {
        soobin: { gift: 'bandage', line: '"어… 나 안 다쳤는데? 연준이 형 주는 게 낫지 않아?"' },
        yeonjun: { gift: 'cassette', line: '"야 지금 노래 들을 상황이냐? 범규한테나 갖다 줘."' },
        beomgyu: { gift: 'coffee', line: '"으엑 쓴 커피?! 나 아아도 잘 못 마시는데 태현이 주지…"' },
        taehyun: { gift: 'starCharm', line: '"…지금 종이별 접고 있을 때가 아닌데. 마음만 받을게."' },
        hueningkai: { gift: 'energyDrink', line: '"어, 나 카페인 먹으면 심장 너무 뛰는데… 수빈이 형 줄까?"' }
      };
      giftRecipes.forEach((gift) => {
        const card = document.createElement('div');
        card.className = 'craft-card';
        card.innerHTML = `
          <div class="craft-head">
            <strong>${gift.icon} ${gift.name} (보유 ${state.inventory[gift.id]})</strong>
            <span class="choice-tag">보급품 전달</span>
          </div>
          <div class="gift-targets"></div>`;
        const targets = card.querySelector('.gift-targets');
        GAME_DATA.memberOrder.forEach((mId) => {
          const m = GAME_DATA.characters[mId];
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'btn-punk btn-ghost gift-target-btn';
          b.textContent = `${m.name}에게 주기`;
          b.addEventListener('click', () => {
            if ((state.inventory[gift.id] || 0) <= 0) return;
            state.inventory[gift.id] -= 1;
            const isFav = gift.favOf === mId;
            const isMismatch = mismatchMap[mId] && mismatchMap[mId].gift === gift.id;
            if (isFav) {
              applyEffects({ affection: { [mId]: 14 }, trust: { [mId]: 10 } });
              const favLines = {
                soobin: '"오, 이거 진짜 필요했는데… 고마워! 잘 마실게."',
                yeonjun: '"오 뭐야, 나 주려고 챙긴 거야? 센스 미쳤네."',
                beomgyu: '"헐 대박! 이거 어디서 구했어?! 진짜 고맙다!!"',
                taehyun: '"오, 딱 필요한 타이밍이었어. 고마워, 잘 쓸게."',
                hueningkai: '"우와 이거 나 주는 거야?! 헤헤 진짜 고마워!"'
              };
              showToast(`🎁 ${m.name}: ${favLines[mId]}`, 'love');
            } else if (isMismatch) {
              applyEffects({ affection: { [mId]: -2 }, trust: { [mId]: -4 } });
              showToast(`😅 ${m.name}: ${mismatchMap[mId].line}`, 'warn');
            } else {
              applyEffects({ affection: { [mId]: 4 }, trust: { [mId]: 3 } });
              showToast(`🎁 ${m.name}: "어, 고마워! 잘 챙겨둘게."`);
            }
            renderCraftModal();
            autoSave();
          });
          targets.appendChild(b);
        });
        body.appendChild(card);
      });
    }
  }

  /* ---------- 18-ENDING EVALUATOR ---------- */
  function evaluateAndShowEnding() {
    if (state.mental <= 0) { showEnding('bad_mental'); return; }
    if (state.defense <= 0 && state.mental < 30) { showEnding('bad_breach'); return; }

    const target = state.routeMember || getTopMember();
    const aff = state.affection[target] || 0;
    const tru = state.trust[target] || 0;

    if ((aff >= 52 && tru <= 42) || (aff >= 48 && aff - tru >= 24)) {
      showEnding(`${target}_dark`);
    } else if (aff >= 68 && tru >= 62 && state.clues.length >= 2) {
      showEnding(`${target}_true`);
    } else if (aff >= 42 || tru >= 55) {
      showEnding(`${target}_normal`);
    } else {
      showEnding('together');
    }
  }

  function showEnding(endingId) {
    clearQte();
    GAME_MINIGAMES.cleanup();
    state.mode = 'ending';
    unlockEnding(endingId);

    const end = GAME_DATA.endings[endingId] || GAME_DATA.endings.together;
    $('ending-bg').innerHTML = GAME_ART.renderBackground(endingId.includes('bad_') || endingId.includes('_dark') ? 'hallway' : 'rooftop');
    $('ending-type-tag').textContent = end.type;
    $('ending-title').textContent = end.title;
    $('ending-desc').textContent = formatText(end.desc);
    $('ending-caption').textContent = end.caption;

    const photo = $('ending-photo');
    if (end.member) {
      photo.innerHTML = GAME_ART.renderCharacter(end.member, endingId.includes('_dark') ? 'serious' : 'blush');
      unlockPolaroid(end.member);
    } else {
      photo.innerHTML = GAME_ART.renderBackground(endingId.includes('bad_') ? 'hallway' : 'rooftop');
    }

    $('ending-stats').innerHTML = `
      <span class="ending-stat-pill">🧠 멘탈 ${state.mental}</span>
      <span class="ending-stat-pill">🛡️ 방어 ${state.defense}</span>
      <span class="ending-stat-pill">🔍 단서 ${state.clues.length}개</span>
    `;
    switchScreen('ending');
  }

  /* ---------- MODALS (Notebook, Backlog, Save 6 Slots, Gallery 18 Endings) ---------- */
  function openModal(id) { $(id).classList.remove('hidden'); }
  function closeModal(id) { $(id).classList.add('hidden'); }
  function closeAllModals() { document.querySelectorAll('.modal').forEach((m) => m.classList.add('hidden')); }

  function renderNotebook() {
    const list = $('notebook-list');
    list.innerHTML = '';
    GAME_DATA.memberOrder.forEach((id) => {
      const m = GAME_DATA.characters[id];
      const aff = state.affection[id] || 0;
      const tru = state.trust[id] || 0;
      const item = document.createElement('div');
      item.className = 'notebook-item';
      item.innerHTML = `
        <div class="zone-avatar">${GAME_ART.renderCharacter(id, aff >= 60 ? 'blush' : 'normal')}</div>
        <div class="notebook-meta">
          <div class="notebook-name-row">
            <span class="notebook-name" style="color:${m.color}">${m.badge} ${m.name} ${state.routeMember === id ? '★루트' : ''}</span>
            <span class="notebook-role">${m.role} · 최애: ${m.favGiftName}</span>
          </div>
          <div class="dual-bars">
            <div class="bar-label">💖 애정 ${aff}</div>
            <div class="heart-track"><div class="heart-fill" style="width:${aff}%"></div></div>
            <div class="bar-label">🛡️ 신뢰 ${tru}</div>
            <div class="heart-track"><div class="trust-fill" style="width:${tru}%"></div></div>
          </div>
        </div>`;
      list.appendChild(item);
    });

    const cluesEl = $('notebook-clues');
    if (state.clues.length === 0) {
      cluesEl.innerHTML = '<p class="modal-sub">아직 확보한 진실 단서가 없습니다. 위험 구역 수색이나 멤버 대화를 통해 단서를 찾으세요!</p>';
    } else {
      cluesEl.innerHTML = state.clues.map((cid) => {
        const c = GAME_DATA.clues[cid];
        return `<div class="ending-badge unlocked"><strong>🔍 ${c.title}</strong><span>${c.desc}</span></div>`;
      }).join('');
    }
  }

  function renderBacklog() {
    const list = $('backlog-list');
    list.innerHTML = state.backlog.length
      ? state.backlog.map((e) => `<div class="backlog-entry"><div class="backlog-speaker">${e.speaker}</div><div>${e.text}</div></div>`).join('')
      : '<p class="modal-sub">아직 기록된 대화가 없습니다.</p>';
    list.scrollTop = list.scrollHeight;
  }

  function renderSaveSlots() {
    const container = $('save-slots');
    container.innerHTML = '';
    $('tab-save').classList.toggle('active', saveModalMode === 'save');
    $('tab-load').classList.toggle('active', saveModalMode === 'load');

    for (let i = 1; i <= 6; i++) {
      let parsed = null;
      try { const raw = localStorage.getItem(SLOT_PREFIX + i); if (raw) parsed = JSON.parse(raw); } catch (_) {}
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slot-card';
      if (saveModalMode === 'load' && !parsed) btn.disabled = true;
      btn.innerHTML = `
        <div>
          <strong>SLOT 0${i}</strong>
          <div class="notebook-role">${parsed ? `ACT ${parsed.state.act} · DAY ${parsed.state.day} · ${parsed.state.playerName} · 멘탈 ${parsed.state.mental}` : '비어 있는 슬롯'}</div>
        </div>
        <span class="choice-tag">${parsed ? parsed.savedAt : (saveModalMode === 'save' ? '저장 가능' : '기록 없음')}</span>`;
      btn.addEventListener('click', () => {
        if (saveModalMode === 'save') saveToSlot(i);
        else if (parsed) { SFX.click(); loadFromData(parsed.state); }
      });
      container.appendChild(btn);
    }
  }

  function renderGallery() {
    const meta = loadMeta();
    const pGrid = $('gallery-polaroids');
    pGrid.innerHTML = '';
    GAME_DATA.memberOrder.forEach((id) => {
      const m = GAME_DATA.characters[id];
      const unlocked = meta.polaroids.includes(id);
      const card = document.createElement('div');
      card.className = `polaroid-frame gallery-polaroid ${unlocked ? '' : 'locked'}`;
      card.innerHTML = `
        <div class="polaroid-photo">${GAME_ART.renderCharacter(id, unlocked ? 'blush' : 'normal')}</div>
        <div class="polaroid-caption">${unlocked ? m.polaroidTitle : `??? (${m.name})`}</div>`;
      pGrid.appendChild(card);
    });

    const eGrid = $('gallery-endings');
    eGrid.innerHTML = Object.values(GAME_DATA.endings).map((end) => {
      const unlocked = meta.endings.includes(end.id);
      return `<div class="ending-badge ${unlocked ? 'unlocked' : ''}"><strong>${unlocked ? '✅' : '🔒'} ${unlocked ? end.title : '미해금 엔딩'}</strong><span>${end.type}</span></div>`;
    }).join('');
  }

  /* ---------- INIT & EVENTS ---------- */
  function initTitleScreen() {
    $('title-bg').innerHTML = GAME_ART.renderBackground('hallway');
    const strip = $('title-cast-strip');
    strip.innerHTML = '';
    GAME_DATA.memberOrder.forEach((id) => {
      const m = GAME_DATA.characters[id];
      const card = document.createElement('div');
      card.className = 'cast-mini-card';
      card.innerHTML = `
        <div class="cast-mini-avatar">${GAME_ART.renderCharacter(id, 'smile')}</div>
        <div class="cast-mini-name" style="color:${m.color}">${m.name}</div>
        <div class="cast-mini-role">${m.zoneName}</div>`;
      strip.appendChild(card);
    });
    refreshContinueButton();
    updateSoundButtons();
  }

  function bindEvents() {
    $('btn-new-game').addEventListener('click', () => { SFX.click(); openModal('modal-name'); setTimeout(() => $('input-player-name').focus(), 60); });
    $('btn-confirm-name').addEventListener('click', () => {
      SFX.click();
      state = GAME_DATA.createInitialState($('input-player-name').value.trim() || '모아');
      closeModal('modal-name');
      switchScreen('game');
      loadSceneById('prologue_1');
    });
    $('input-player-name').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('btn-confirm-name').click(); });
    $('btn-continue').addEventListener('click', () => {
      SFX.click();
      try { const raw = localStorage.getItem(AUTO_SAVE_KEY); if (raw) loadFromData(JSON.parse(raw).state); } catch (_) {}
    });
    $('btn-title-load').addEventListener('click', () => { SFX.click(); saveModalMode = 'load'; renderSaveSlots(); openModal('modal-save'); });
    $('btn-title-gallery').addEventListener('click', () => { SFX.click(); renderGallery(); openModal('modal-gallery'); });

    const toggleSound = () => { SFX.toggle(); updateSoundButtons(); if (SFX.isEnabled()) SFX.click(); };
    $('btn-title-sound').addEventListener('click', toggleSound);
    $('btn-sound').addEventListener('click', toggleSound);

    $('btn-messenger').addEventListener('click', () => { SFX.click(); renderMessenger(); openModal('modal-messenger'); });
    $('btn-craft').addEventListener('click', () => { SFX.click(); renderCraftModal(); openModal('modal-craft'); });
    $('btn-notebook').addEventListener('click', () => { SFX.click(); renderNotebook(); openModal('modal-notebook'); });
    $('btn-backlog').addEventListener('click', () => { SFX.click(); renderBacklog(); openModal('modal-backlog'); });
    $('btn-save-menu').addEventListener('click', () => { SFX.click(); saveModalMode = 'save'; renderSaveSlots(); openModal('modal-save'); });
    $('btn-home').addEventListener('click', () => { SFX.click(); clearQte(); GAME_MINIGAMES.cleanup(); autoSave(); switchScreen('title'); refreshContinueButton(); });

    $('map-tab-members').addEventListener('click', () => { SFX.click(); mapTabMode = 'members'; openDayMap(); });
    $('map-tab-subs').addEventListener('click', () => { SFX.click(); mapTabMode = 'subs'; openDayMap(); });
    $('tab-craft').addEventListener('click', () => { SFX.click(); craftTabMode = 'craft'; renderCraftModal(); });
    $('tab-gift').addEventListener('click', () => { SFX.click(); craftTabMode = 'gift'; renderCraftModal(); });
    $('tab-save').addEventListener('click', () => { SFX.click(); saveModalMode = 'save'; renderSaveSlots(); });
    $('tab-load').addEventListener('click', () => { SFX.click(); saveModalMode = 'load'; renderSaveSlots(); });

    $('btn-ending-gallery').addEventListener('click', () => { SFX.click(); renderGallery(); openModal('modal-gallery'); });
    $('btn-ending-title').addEventListener('click', () => { SFX.click(); switchScreen('title'); refreshContinueButton(); });
    document.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', () => { SFX.click(); closeModal(el.dataset.close); }));

    $('dialogue-box').addEventListener('click', advanceDialogue);
    $('vn-stage').addEventListener('click', (e) => {
      if (e.target.closest('button') || e.target.closest('.overlay-panel') || e.target.closest('.dialogue-box')) return;
      advanceDialogue();
    });
    document.addEventListener('keydown', (e) => {
      if (!screens.game.classList.contains('active')) return;
      if (!$('minigame-overlay').classList.contains('hidden')) return;
      const anyModal = Array.from(document.querySelectorAll('.modal')).some((m) => !m.classList.contains('hidden'));
      if (anyModal) { if (e.key === 'Escape') closeAllModals(); return; }
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); advanceDialogue(); }
    });
  }

  initTitleScreen();
  bindEvents();
})();
