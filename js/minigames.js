/* ==========================================================================
   TOMORROW X ALIVE v2.3 — 6 Interactive Survival Minigames + 4 Defense Variants
   1) breath  : Stealth Breath-Hold (keep heart rate inside green calm zone)
   2) radio   : Walkie-Talkie Frequency Tuning (lock onto target MHz)
   3) defense : 3-Lane Night Barricade Defense
                Variants: 'basic' | 'dual' | 'blackout' | 'decoy19k'
   4) circuit : Emergency Breaker Wire-Matching (connect 4 color pairs)
   5) stealth : Corridor Gaze Timing (move when infected looks away, freeze on red)
   6) triage  : Supply & First-Aid Rapid Sorting (sort 6 items into 3 bins)
   All mobile-first touch-friendly + accessibility Skip button
   ========================================================================== */

window.GAME_MINIGAMES = (() => {
  let activeLoop = null;
  let activeKeyHandler = null;
  let activeTimeouts = [];

  function cleanup() {
    if (activeLoop) {
      cancelAnimationFrame(activeLoop);
      clearInterval(activeLoop);
      activeLoop = null;
    }
    if (activeTimeouts.length) {
      activeTimeouts.forEach((id) => clearTimeout(id));
      activeTimeouts = [];
    }
    if (activeKeyHandler) {
      document.removeEventListener('keydown', activeKeyHandler);
      document.removeEventListener('keyup', activeKeyHandler);
      activeKeyHandler = null;
    }
  }

  function safeTimeout(fn, ms) {
    const id = setTimeout(fn, ms);
    activeTimeouts.push(id);
    return id;
  }

  function finish(overlay, onComplete, result) {
    cleanup();
    overlay.classList.add('hidden');
    overlay.innerHTML = '';
    if (typeof onComplete === 'function') onComplete(result);
  }

  /* ---------- 1. STEALTH BREATH-HOLD MINIGAME ---------- */
  function startBreath(overlay, options, onComplete) {
    cleanup();
    overlay.classList.remove('hidden');
    overlay.innerHTML = `
      <div class="mg-card">
        <span class="tape-tag">STEALTH MINIGAME · BREATH HOLD</span>
        <h2 class="mg-title">🫁 숨을 참아라! 감염자가 지나간다</h2>
        <p class="mg-desc">버튼을 <strong>꾹 누르고(또는 Space)</strong> 떼면서 심박 바늘을 <strong>초록 안전 구간</strong> 안에 5초간 유지하세요!</p>
        <div class="mg-progress-wrap">
          <div class="mg-label-row"><span>은신 진행도</span><span id="mg-b-pct">0%</span></div>
          <div class="mg-bar-track"><div class="mg-bar-fill" id="mg-b-fill" style="width:0%"></div></div>
        </div>
        <div class="breath-gauge">
          <div class="breath-safe-zone"></div>
          <div class="breath-needle" id="mg-b-needle" style="left:50%"></div>
        </div>
        <div class="mg-btn-row">
          <button type="button" id="mg-b-hold" class="btn-punk btn-primary mg-big-btn">🫁 누르고 있기 (숨 참기)</button>
        </div>
        <div class="mg-sub-row">
          <span class="mg-timer" id="mg-b-time">남은 시간 10.0s</span>
          <button type="button" id="mg-skip" class="btn-punk btn-ghost">스킵 (안전 통과)</button>
        </div>
      </div>
    `;

    let needle = 50;
    let holding = false;
    let progress = 0;
    let remain = 10.0;
    let lastTs = performance.now();

    const holdBtn = overlay.querySelector('#mg-b-hold');
    const setHold = (val) => {
      holding = val;
      holdBtn.classList.toggle('holding', val);
    };
    holdBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); setHold(true); });
    holdBtn.addEventListener('pointerup', () => setHold(false));
    holdBtn.addEventListener('pointerleave', () => setHold(false));

    activeKeyHandler = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        setHold(e.type === 'keydown');
      }
    };
    document.addEventListener('keydown', activeKeyHandler);
    document.addEventListener('keyup', activeKeyHandler);

    overlay.querySelector('#mg-skip').addEventListener('click', () => {
      finish(overlay, onComplete, { success: true, skipped: true });
    });

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      remain -= dt;

      const jitter = Math.sin(now / 190) * 14;
      needle += (holding ? 38 : -34) * dt + jitter * dt;
      needle = Math.max(4, Math.min(96, needle));

      const inSafe = needle >= 33 && needle <= 67;
      if (inSafe) progress = Math.min(100, progress + dt * 22);
      else progress = Math.max(0, progress - dt * 10);

      const needleEl = overlay.querySelector('#mg-b-needle');
      const fillEl = overlay.querySelector('#mg-b-fill');
      const pctEl = overlay.querySelector('#mg-b-pct');
      const timeEl = overlay.querySelector('#mg-b-time');
      if (needleEl) {
        needleEl.style.left = `${needle}%`;
        needleEl.classList.toggle('safe', inSafe);
      }
      if (fillEl) fillEl.style.width = `${progress}%`;
      if (pctEl) pctEl.textContent = `${Math.round(progress)}%`;
      if (timeEl) timeEl.textContent = `남은 시간 ${Math.max(0, remain).toFixed(1)}s`;

      if (progress >= 100) { finish(overlay, onComplete, { success: true }); return; }
      if (remain <= 0) { finish(overlay, onComplete, { success: false }); return; }
      activeLoop = requestAnimationFrame(tick);
    };
    activeLoop = requestAnimationFrame(tick);
  }

  /* ---------- 2. WALKIE-TALKIE FREQUENCY TUNING MINIGAME ---------- */
  function startRadio(overlay, options, onComplete) {
    cleanup();
    const target = options?.targetFreq || Number((101 + Math.random() * 16).toFixed(1));
    let current = Number((target + (Math.random() > 0.5 ? 5.4 : -5.4)).toFixed(1));
    current = Math.max(98.0, Math.min(120.0, current));

    overlay.classList.remove('hidden');
    overlay.innerHTML = `
      <div class="mg-card">
        <span class="tape-tag">SIGNAL TUNING · WALKIE-TALKIE</span>
        <h2 class="mg-title">📻 교내 무전기 주파수 맞추기</h2>
        <p class="mg-desc">슬라이더를 움직여 잡음이 사라지고 <strong>초록 신호 강도가 100%</strong>가 되는 비밀 채널을 찾으세요!</p>
        <div class="radio-lcd">
          <div class="radio-lcd-freq" id="mg-r-freq">${current.toFixed(1)} MHz</div>
          <div class="radio-lcd-bars" id="mg-r-bars">
            <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
          </div>
          <div class="radio-lcd-status" id="mg-r-status">잡음 수신 중...</div>
        </div>
        <input type="range" id="mg-r-slider" class="radio-slider" min="98.0" max="120.0" step="0.1" value="${current.toFixed(1)}" />
        <div class="mg-btn-row">
          <button type="button" id="mg-r-lock" class="btn-punk btn-primary" disabled>📡 채널 고정 (LOCK)</button>
        </div>
        <div class="mg-sub-row">
          <span class="mg-timer" id="mg-r-hint">신호 강도: 0%</span>
          <button type="button" id="mg-skip" class="btn-punk btn-ghost">자동 튜닝 (스킵)</button>
        </div>
      </div>
    `;

    const slider = overlay.querySelector('#mg-r-slider');
    const freqEl = overlay.querySelector('#mg-r-freq');
    const statusEl = overlay.querySelector('#mg-r-status');
    const hintEl = overlay.querySelector('#mg-r-hint');
    const lockBtn = overlay.querySelector('#mg-r-lock');
    const bars = Array.from(overlay.querySelectorAll('#mg-r-bars span'));

    function updateDisplay() {
      const val = Number(slider.value);
      const diff = Math.abs(val - target);
      const strength = Math.max(0, Math.round((1 - Math.min(diff, 6) / 6) * 100));
      freqEl.textContent = `${val.toFixed(1)} MHz`;
      hintEl.textContent = `신호 강도: ${strength}%`;

      bars.forEach((b, idx) => {
        const active = strength >= (idx + 1) * 12;
        b.style.opacity = active ? '1' : '0.18';
        b.style.height = `${active ? 32 + idx * 8 : 20}%`;
        b.style.background = diff <= 0.4 ? '#6eff66' : (diff <= 1.8 ? '#ffcb6b' : '#ff2e55');
      });

      if (diff <= 0.4) {
        statusEl.textContent = '✅ 선명한 신호 포착! 채널을 고정하세요!';
        statusEl.style.color = '#6eff66';
        lockBtn.disabled = false;
      } else if (diff <= 1.8) {
        statusEl.textContent = '치직… 목소리가 가까워지고 있다!';
        statusEl.style.color = '#ffcb6b';
        lockBtn.disabled = true;
      } else {
        statusEl.textContent = '지지직… 잡음뿐이다.';
        statusEl.style.color = '#9aa4b8';
        lockBtn.disabled = true;
      }
    }

    slider.addEventListener('input', updateDisplay);
    lockBtn.addEventListener('click', () => finish(overlay, onComplete, { success: true, freq: target }));
    overlay.querySelector('#mg-skip').addEventListener('click', () => finish(overlay, onComplete, { success: true, skipped: true }));
    updateDisplay();
  }

  /* ---------- 3. NIGHT BARRICADE DEFENSE (4 WEEK-BASED VARIANTS) ---------- */
  function startDefense(overlay, options, onComplete) {
    cleanup();
    const hasDecoy = Boolean(options?.hasDecoy);
    const variant = options?.variant || 'basic'; // 'basic' | 'dual' | 'blackout' | 'decoy19k'

    const variantMeta = {
      basic: {
        tag: 'NIGHT WAVE · BASIC DEFENSE',
        title: '🛡️ 야간 바리케이드 방어전',
        desc: '감염자가 들이받는 <strong>빨간 구역</strong>을 빠르게 탭해서 9초간 바리케이드를 지켜내세요!',
        duration: 9.0,
        spawnInterval: 1.15,
        dualChance: 0,
        dmgPerTick: 2.1
      },
      dual: {
        tag: 'NIGHT WAVE · DUAL RUSH',
        title: '🚨 양면 동시 습격 방어전!',
        desc: '<strong>2개 구역이 동시에</strong> 뚫릴 수 있습니다! 빠른 템포로 양쪽을 막아내세요! (10초)',
        duration: 10.0,
        spawnInterval: 0.95,
        dualChance: 0.48,
        dmgPerTick: 2.2
      },
      blackout: {
        tag: 'NIGHT WAVE · BLACKOUT MODE',
        title: '🔦 정전 암흑 바리케이드 방어전!',
        desc: '비상등이 꺼졌습니다! <strong>소리 파동(🔊)</strong>이 번쩍이는 구역을 기억해 즉시 탭하세요! (10초)',
        duration: 10.0,
        spawnInterval: 1.05,
        dualChance: 0.25,
        dmgPerTick: 2.0
      },
      decoy19k: {
        tag: 'NIGHT WAVE · 19kHz OVERDRIVE',
        title: '⚡ 19kHz 고주파 방어전!',
        desc: '3회 막아낼 때마다 <strong>19kHz 펄스</strong>가 충전됩니다! 발동 시 3초간 전원 경직 + 내구도 회복! (11초)',
        duration: 11.0,
        spawnInterval: 0.85,
        dualChance: 0.5,
        dmgPerTick: 2.35
      }
    };
    const cfg = variantMeta[variant] || variantMeta.basic;

    overlay.classList.remove('hidden');
    overlay.innerHTML = `
      <div class="mg-card">
        <span class="tape-tag">${cfg.tag}</span>
        <h2 class="mg-title">${cfg.title}</h2>
        <p class="mg-desc">${cfg.desc}</p>
        <div class="mg-progress-wrap">
          <div class="mg-label-row">
            <span>바리케이드 내구도 <strong id="mg-d-hp">100%</strong></span>
            <span class="mg-timer" id="mg-d-time">남은 시간 ${cfg.duration.toFixed(1)}s</span>
          </div>
          <div class="mg-bar-track"><div class="mg-bar-fill" id="mg-d-fill" style="width:100%"></div></div>
        </div>
        <div class="defense-lanes ${variant === 'blackout' ? 'blackout' : ''}">
          <button type="button" class="defense-lane" data-lane="0">
            <span class="lane-icon">🚪</span>
            <span class="lane-name">앞문</span>
            <span class="lane-state">안전</span>
          </button>
          <button type="button" class="defense-lane" data-lane="1">
            <span class="lane-icon">🪟</span>
            <span class="lane-name">복도 창문</span>
            <span class="lane-state">안전</span>
          </button>
          <button type="button" class="defense-lane" data-lane="2">
            <span class="lane-icon">🚪</span>
            <span class="lane-name">뒷문</span>
            <span class="lane-state">안전</span>
          </button>
        </div>
        ${variant === 'decoy19k' ? `
          <button type="button" id="mg-d-pulse" class="btn-punk btn-secondary pulse-bar-btn" disabled>
            ⚡ 19kHz 고주파 펄스 충전 중 (0 / 3)
          </button>
        ` : ''}
        <div class="mg-sub-row">
          ${hasDecoy ? '<button type="button" id="mg-d-decoy" class="btn-punk btn-primary">📡 음향 미끼 투척 (즉시 승리)</button>' : '<span class="mg-timer">팁: 기술실에서 음향 미끼 제작 가능</span>'}
          <button type="button" id="mg-skip" class="btn-punk btn-ghost">스킵</button>
        </div>
      </div>
    `;

    let hp = 100;
    let remain = cfg.duration;
    const threats = [0, 0, 0];
    const flashVisible = [false, false, false];
    let pulseCharge = 0;
    let freezeRemain = 0;
    const laneEls = Array.from(overlay.querySelectorAll('.defense-lane'));
    const pulseBtn = overlay.querySelector('#mg-d-pulse');

    function updatePulseBtn() {
      if (!pulseBtn) return;
      if (freezeRemain > 0) {
        pulseBtn.disabled = true;
        pulseBtn.textContent = `⚡ 19kHz 경직 발동 중! (${freezeRemain.toFixed(1)}s)`;
      } else if (pulseCharge >= 3) {
        pulseBtn.disabled = false;
        pulseBtn.classList.add('ready');
        pulseBtn.textContent = '⚡ 19kHz 고주파 펄스 발사! (전원 경직 +12%)';
      } else {
        pulseBtn.disabled = true;
        pulseBtn.classList.remove('ready');
        pulseBtn.textContent = `⚡ 19kHz 고주파 펄스 충전 중 (${pulseCharge} / 3)`;
      }
    }

    function renderLanes() {
      laneEls.forEach((el, idx) => {
        const hot = threats[idx] > 0;
        const isFrozen = freezeRemain > 0;
        el.classList.toggle('frozen', isFrozen);
        if (variant === 'blackout') {
          el.classList.toggle('alert', hot && flashVisible[idx]);
          el.classList.toggle('echo', hot && !flashVisible[idx]);
          el.querySelector('.lane-state').textContent = isFrozen
            ? '⚡ 경직됨'
            : (hot ? (flashVisible[idx] ? '🔊 쾅! 소리 감지!' : '… 어둠 속 진동') : '정적');
        } else {
          el.classList.toggle('alert', hot && !isFrozen);
          el.querySelector('.lane-state').textContent = isFrozen
            ? '⚡ 19kHz 경직!'
            : (hot ? '⚠ 들이받는 중! 탭!' : '안전');
        }
      });
    }

    function spawnThreatAt(idx) {
      threats[idx] = 1;
      if (variant === 'blackout') {
        flashVisible[idx] = true;
        safeTimeout(() => {
          flashVisible[idx] = false;
          renderLanes();
        }, 550);
      }
    }

    laneEls.forEach((el, idx) => {
      el.addEventListener('click', () => {
        if (threats[idx] > 0) {
          threats[idx] = 0;
          flashVisible[idx] = false;
          hp = Math.min(100, hp + 4);
          if (variant === 'decoy19k' && freezeRemain <= 0) {
            pulseCharge = Math.min(3, pulseCharge + 1);
            updatePulseBtn();
          }
          renderLanes();
        }
      });
    });

    if (pulseBtn) {
      pulseBtn.addEventListener('click', () => {
        if (pulseCharge < 3) return;
        pulseCharge = 0;
        freezeRemain = 3.0;
        threats[0] = 0; threats[1] = 0; threats[2] = 0;
        hp = Math.min(100, hp + 12);
        updatePulseBtn();
        renderLanes();
      });
    }

    const decoyBtn = overlay.querySelector('#mg-d-decoy');
    if (decoyBtn) {
      decoyBtn.addEventListener('click', () => finish(overlay, onComplete, { success: true, usedDecoy: true, variant }));
    }
    overlay.querySelector('#mg-skip').addEventListener('click', () => finish(overlay, onComplete, { success: true, skipped: true, variant }));

    spawnThreatAt(Math.floor(Math.random() * 3));
    renderLanes();
    updatePulseBtn();

    let spawnAcc = 0;
    activeLoop = setInterval(() => {
      const dt = 0.1;
      remain -= dt;
      if (freezeRemain > 0) {
        freezeRemain = Math.max(0, freezeRemain - dt);
        updatePulseBtn();
        if (freezeRemain === 0) renderLanes();
      } else {
        spawnAcc += dt;
        if (spawnAcc >= cfg.spawnInterval) {
          spawnAcc = 0;
          const idx1 = Math.floor(Math.random() * 3);
          spawnThreatAt(idx1);
          if (Math.random() < cfg.dualChance) {
            const idx2 = (idx1 + 1 + Math.floor(Math.random() * 2)) % 3;
            spawnThreatAt(idx2);
          }
          renderLanes();
        }

        const activeCount = threats.reduce((a, b) => a + b, 0);
        if (activeCount > 0) {
          hp = Math.max(0, hp - activeCount * cfg.dmgPerTick);
        }
      }

      const hpEl = overlay.querySelector('#mg-d-hp');
      const fillEl = overlay.querySelector('#mg-d-fill');
      const timeEl = overlay.querySelector('#mg-d-time');
      if (hpEl) hpEl.textContent = `${Math.round(hp)}%`;
      if (fillEl) {
        fillEl.style.width = `${hp}%`;
        fillEl.classList.toggle('low', hp <= 35);
      }
      if (timeEl) timeEl.textContent = `남은 시간 ${Math.max(0, remain).toFixed(1)}s`;

      if (hp <= 0) finish(overlay, onComplete, { success: false, variant });
      else if (remain <= 0) finish(overlay, onComplete, { success: true, variant });
    }, 100);
  }

  /* ---------- 4. EMERGENCY CIRCUIT WIRE-MATCHING MINIGAME ---------- */
  function startCircuit(overlay, options, onComplete) {
    cleanup();
    const title = options?.title || '⚡ 비상 배전반 회로 복구';
    const colors = [
      { id: 'red', label: '적색 (비상등)', hex: '#ff4d6d' },
      { id: 'blue', label: '청색 (통신선)', hex: '#4cc9f0' },
      { id: 'green', label: '녹색 (접지선)', hex: '#6eff66' },
      { id: 'amber', label: '황색 (차단기)', hex: '#ffbe4f' }
    ];
    const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
    const leftList = shuffle(colors);
    const rightList = shuffle(colors);

    overlay.classList.remove('hidden');
    overlay.innerHTML = `
      <div class="mg-card">
        <span class="tape-tag">POWER RESTORE · CIRCUIT BREAKER</span>
        <h2 class="mg-title">${title}</h2>
        <p class="mg-desc">왼쪽 단자를 먼저 탭한 뒤, 오른쪽의 <strong>같은 색 단자</strong>를 탭해 4개 회로를 모두 연결하세요!</p>
        <div class="mg-label-row">
          <span>연결 완료: <strong id="mg-c-count">0 / 4</strong></span>
          <span class="mg-timer" id="mg-c-time">남은 시간 14.0s</span>
        </div>
        <div class="circuit-board">
          <div class="circuit-col" id="mg-c-left">
            ${leftList.map((c) => `
              <button type="button" class="circuit-node" data-side="left" data-color="${c.id}" style="--wire:${c.hex}">
                <span class="wire-dot"></span><span>${c.label}</span>
              </button>
            `).join('')}
          </div>
          <div class="circuit-col" id="mg-c-right">
            ${rightList.map((c) => `
              <button type="button" class="circuit-node" data-side="right" data-color="${c.id}" style="--wire:${c.hex}">
                <span>${c.label}</span><span class="wire-dot"></span>
              </button>
            `).join('')}
          </div>
        </div>
        <div class="mg-sub-row">
          <span class="mg-timer" id="mg-c-msg">왼쪽 단자를 선택하세요</span>
          <button type="button" id="mg-skip" class="btn-punk btn-ghost">자동 연결 (스킵)</button>
        </div>
      </div>
    `;

    let selectedLeft = null;
    let matched = 0;
    let remain = 14.0;
    const msgEl = overlay.querySelector('#mg-c-msg');
    const countEl = overlay.querySelector('#mg-c-count');

    overlay.querySelectorAll('#mg-c-left .circuit-node').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('matched')) return;
        overlay.querySelectorAll('#mg-c-left .circuit-node').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedLeft = btn;
        msgEl.textContent = '오른쪽에서 같은 색 단자를 탭하세요!';
      });
    });

    overlay.querySelectorAll('#mg-c-right .circuit-node').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('matched') || !selectedLeft) return;
        if (btn.dataset.color === selectedLeft.dataset.color) {
          btn.classList.add('matched');
          selectedLeft.classList.remove('selected');
          selectedLeft.classList.add('matched');
          selectedLeft = null;
          matched += 1;
          countEl.textContent = `${matched} / 4`;
          msgEl.textContent = '✅ 회로 연결 성공!';
          if (matched >= 4) {
            finish(overlay, onComplete, { success: true });
          }
        } else {
          remain = Math.max(0, remain - 1.5);
          btn.classList.add('wrong');
          msgEl.textContent = '💥 스파크 발생! (-1.5초) 색을 다시 확인하세요!';
          safeTimeout(() => btn.classList.remove('wrong'), 350);
        }
      });
    });

    overlay.querySelector('#mg-skip').addEventListener('click', () => finish(overlay, onComplete, { success: true, skipped: true }));

    activeLoop = setInterval(() => {
      remain -= 0.1;
      const timeEl = overlay.querySelector('#mg-c-time');
      if (timeEl) timeEl.textContent = `남은 시간 ${Math.max(0, remain).toFixed(1)}s`;
      if (remain <= 0) finish(overlay, onComplete, { success: false });
    }, 100);
  }

  /* ---------- 5. CORRIDOR STEALTH GAZE-TIMING MINIGAME ---------- */
  function startStealth(overlay, options, onComplete) {
    cleanup();
    overlay.classList.remove('hidden');
    overlay.innerHTML = `
      <div class="mg-card">
        <span class="tape-tag">CORRIDOR STEALTH · RED LIGHT</span>
        <h2 class="mg-title">👣 어두운 복도 잠입 돌파</h2>
        <p class="mg-desc">감염자가 <strong>등을 돌렸을 때(초록)</strong>만 전진 버튼을 탭하세요! <strong>정면 주시(빨강)</strong> 때 움직이면 발각됩니다!</p>
        <div class="stealth-status safe" id="mg-s-status">🟢 등 돌림 — 지금 전진!</div>
        <div class="mg-progress-wrap">
          <div class="mg-label-row">
            <span>복도 돌파 거리 <strong id="mg-s-pct">0%</strong></span>
            <span>경계 횟수 <strong id="mg-s-strikes">0 / 3</strong></span>
          </div>
          <div class="mg-bar-track"><div class="mg-bar-fill" id="mg-s-fill" style="width:0%"></div></div>
        </div>
        <div class="mg-btn-row">
          <button type="button" id="mg-s-step" class="btn-punk btn-primary mg-big-btn">👟 조용히 한 걸음 전진</button>
        </div>
        <div class="mg-sub-row">
          <span class="mg-timer" id="mg-s-time">남은 시간 16.0s</span>
          <button type="button" id="mg-skip" class="btn-punk btn-ghost">스킵</button>
        </div>
      </div>
    `;

    let progress = 0;
    let strikes = 0;
    let remain = 16.0;
    let phase = 'safe'; // 'safe' | 'warn' | 'watch'
    let phaseRemain = 1.8;

    const statusEl = overlay.querySelector('#mg-s-status');
    const pctEl = overlay.querySelector('#mg-s-pct');
    const fillEl = overlay.querySelector('#mg-s-fill');
    const strikesEl = overlay.querySelector('#mg-s-strikes');
    const stepBtn = overlay.querySelector('#mg-s-step');

    function setPhase(next) {
      phase = next;
      statusEl.className = `stealth-status ${next}`;
      if (next === 'safe') {
        phaseRemain = 1.4 + Math.random() * 1.1;
        statusEl.textContent = '🟢 등 돌림 — 지금 전진!';
      } else if (next === 'warn') {
        phaseRemain = 0.65;
        statusEl.textContent = '🟡 고개 돌리는 중… 멈출 준비!';
      } else {
        phaseRemain = 1.2 + Math.random() * 0.9;
        statusEl.textContent = '🔴 정면 주시 중! 절대 움직이지 마!';
      }
    }

    stepBtn.addEventListener('click', () => {
      if (phase === 'watch') {
        strikes += 1;
        progress = Math.max(0, progress - 10);
        strikesEl.textContent = `${strikes} / 3`;
        statusEl.textContent = '💥 삐끗! 발소리 들렸다!';
        if (strikes >= 3) {
          finish(overlay, onComplete, { success: false });
          return;
        }
      } else {
        progress = Math.min(100, progress + (phase === 'safe' ? 11 : 7));
      }
      pctEl.textContent = `${progress}%`;
      fillEl.style.width = `${progress}%`;
      if (progress >= 100) finish(overlay, onComplete, { success: true });
    });

    overlay.querySelector('#mg-skip').addEventListener('click', () => finish(overlay, onComplete, { success: true, skipped: true }));

    activeLoop = setInterval(() => {
      const dt = 0.1;
      remain -= dt;
      phaseRemain -= dt;
      if (phaseRemain <= 0) {
        if (phase === 'safe') setPhase('warn');
        else if (phase === 'warn') setPhase('watch');
        else setPhase('safe');
      }
      const timeEl = overlay.querySelector('#mg-s-time');
      if (timeEl) timeEl.textContent = `남은 시간 ${Math.max(0, remain).toFixed(1)}s`;
      if (remain <= 0) finish(overlay, onComplete, { success: false });
    }, 100);
  }

  /* ---------- 6. SUPPLY & FIRST-AID RAPID SORTING (TRIAGE) ---------- */
  function startTriage(overlay, options, onComplete) {
    cleanup();
    const pool = [
      { icon: '🩹', name: '압박 붕대', bin: 'med' },
      { icon: '💊', name: '소독약·진통제', bin: 'med' },
      { icon: '💉', name: '응급 지혈 키트', bin: 'med' },
      { icon: '🥫', name: '비상 통조림', bin: 'food' },
      { icon: '🍫', name: '고열량 초코바', bin: 'food' },
      { icon: '💧', name: '정수 식수통', bin: 'food' },
      { icon: '🔋', name: '무전기 배터리', bin: 'gear' },
      { icon: '🔌', name: '절연 전선', bin: 'gear' },
      { icon: '🔦', name: '비상 손전등', bin: 'gear' }
    ];
    const items = [...pool].sort(() => Math.random() - 0.5).slice(0, 6);
    let idx = 0;
    let score = 0;
    let remain = 15.0;

    overlay.classList.remove('hidden');
    overlay.innerHTML = `
      <div class="mg-card">
        <span class="tape-tag">SUPPLY SORT · RAPID TRIAGE</span>
        <h2 class="mg-title">🎒 긴급 보급품 분류 작전</h2>
        <p class="mg-desc">감염자가 몰려오기 전에 보급품 6개를 <strong>올바른 보관함</strong>으로 빠르게 분류하세요! (5개 이상 성공)</p>
        <div class="mg-label-row">
          <span>진행: <strong id="mg-t-idx">1 / 6</strong> · 정확 <strong id="mg-t-score">0</strong></span>
          <span class="mg-timer" id="mg-t-time">남은 시간 15.0s</span>
        </div>
        <div class="triage-item-box" id="mg-t-item"></div>
        <div class="triage-bins">
          <button type="button" class="triage-bin" data-bin="med">🩹<span>의무함</span></button>
          <button type="button" class="triage-bin" data-bin="food">🍱<span>식량함</span></button>
          <button type="button" class="triage-bin" data-bin="gear">🔧<span>장비함</span></button>
        </div>
        <div class="mg-sub-row">
          <span class="mg-timer" id="mg-t-msg">보급품에 맞는 보관함을 탭하세요</span>
          <button type="button" id="mg-skip" class="btn-punk btn-ghost">스킵</button>
        </div>
      </div>
    `;

    const itemEl = overlay.querySelector('#mg-t-item');
    const idxEl = overlay.querySelector('#mg-t-idx');
    const scoreEl = overlay.querySelector('#mg-t-score');
    const msgEl = overlay.querySelector('#mg-t-msg');

    function renderItem() {
      const cur = items[idx];
      if (!cur) {
        finish(overlay, onComplete, { success: score >= 5, score });
        return;
      }
      idxEl.textContent = `${idx + 1} / ${items.length}`;
      itemEl.innerHTML = `<span class="triage-icon">${cur.icon}</span><strong class="triage-name">${cur.name}</strong>`;
    }

    overlay.querySelectorAll('.triage-bin').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cur = items[idx];
        if (!cur) return;
        if (btn.dataset.bin === cur.bin) {
          score += 1;
          scoreEl.textContent = score;
          msgEl.textContent = '✅ 정확하게 분류했다!';
        } else {
          msgEl.textContent = '❌ 앗, 보관함이 헷갈렸다!';
        }
        idx += 1;
        renderItem();
      });
    });

    overlay.querySelector('#mg-skip').addEventListener('click', () => finish(overlay, onComplete, { success: true, skipped: true }));
    renderItem();

    activeLoop = setInterval(() => {
      remain -= 0.1;
      const timeEl = overlay.querySelector('#mg-t-time');
      if (timeEl) timeEl.textContent = `남은 시간 ${Math.max(0, remain).toFixed(1)}s`;
      if (remain <= 0) finish(overlay, onComplete, { success: score >= 5, score });
    }, 100);
  }

  return { startBreath, startRadio, startDefense, startCircuit, startStealth, startTriage, cleanup };
})();
