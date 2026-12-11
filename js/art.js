/* ==========================================================================
   TOMORROW X ALIVE v2.0 — 15 Scene Backgrounds & Real Character PNG Rendering
   Uses extracted transparent PNG cutouts in img/<member>.png
   ========================================================================== */

window.GAME_ART = (() => {
  function renderBackground(locationId) {
    const scenes = {
      hallway: `
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="hwSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0b0f17"/><stop offset="55%" stop-color="#171e2b"/><stop offset="100%" stop-color="#0b0e14"/></linearGradient>
            <radialGradient id="redGlow" cx="76%" cy="22%" r="38%"><stop offset="0%" stop-color="#ff2e55" stop-opacity="0.52"/><stop offset="100%" stop-color="#ff2e55" stop-opacity="0"/></radialGradient>
            <radialGradient id="greenGlow" cx="50%" cy="28%" r="28%"><stop offset="0%" stop-color="#6eff66" stop-opacity="0.28"/><stop offset="100%" stop-color="#6eff66" stop-opacity="0"/></radialGradient>
          </defs>
          <rect width="1280" height="720" fill="url(#hwSky)"/>
          <polygon points="0,0 430,200 430,520 0,720" fill="#141a25"/>
          <polygon points="1280,0 850,200 850,520 1280,720" fill="#111621"/>
          <polygon points="0,720 430,520 850,520 1280,720" fill="#1b212e"/>
          <rect x="430" y="200" width="420" height="320" fill="#0c1019"/>
          <polygon points="40,90 190,145 190,415 40,460" fill="#233046" stroke="#0b0e15" stroke-width="8"/>
          <polygon points="220,155 340,192 340,400 220,425" fill="#1d283c" stroke="#0b0e15" stroke-width="7"/>
          <rect x="602" y="218" width="76" height="28" rx="4" fill="#153f20" stroke="#6eff66" stroke-width="2"/>
          <text x="640" y="237" text-anchor="middle" fill="#baffb5" font-size="13" font-family="monospace" font-weight="bold">EXIT</text>
          <rect x="935" y="148" width="90" height="28" rx="4" fill="#4f1020" stroke="#ff2e55" stroke-width="2"/>
          <text x="980" y="167" text-anchor="middle" fill="#ffc4d0" font-size="13" font-family="monospace" font-weight="bold">비상구</text>
          <g fill="#241e1d" stroke="#0a0c10" stroke-width="5">
            <rect x="385" y="425" width="165" height="95" rx="4" transform="rotate(-7 465 470)"/>
            <rect x="520" y="390" width="190" height="125" rx="4" transform="rotate(6 615 452)"/>
            <rect x="690" y="430" width="165" height="95" rx="4" transform="rotate(-4 770 475)"/>
          </g>
          <rect width="1280" height="720" fill="url(#redGlow)"/>
          <rect width="1280" height="720" fill="url(#greenGlow)"/>
        </svg>`,

      base: `
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="baseWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#131926"/><stop offset="100%" stop-color="#0c1018"/></linearGradient>
            <radialGradient id="lampGlow" cx="50%" cy="56%" r="36%"><stop offset="0%" stop-color="#ffbe5c" stop-opacity="0.4"/><stop offset="100%" stop-color="#ffbe5c" stop-opacity="0"/></radialGradient>
          </defs>
          <rect width="1280" height="720" fill="url(#baseWall)"/>
          <rect x="40" y="75" width="230" height="310" fill="#1d2c46" stroke="#0c1018" stroke-width="10"/>
          <rect x="30" y="150" width="250" height="34" fill="#423024" transform="rotate(-6 150 165)"/>
          <rect x="30" y="255" width="250" height="36" fill="#3a2a20" transform="rotate(4 150 272)"/>
          <rect x="340" y="95" width="660" height="270" rx="6" fill="#162c27" stroke="#4c382a" stroke-width="12"/>
          <g stroke="#8fff94" stroke-width="2" fill="none" opacity="0.6">
            <rect x="420" y="150" width="190" height="120"/>
            <line x1="420" y1="210" x2="610" y2="210"/>
            <circle cx="515" cy="180" r="14" stroke="#ff5c7c"/>
            <path d="M635 160 L740 160 L740 250 L840 250" stroke-dasharray="6 5"/>
          </g>
          <rect x="0" y="490" width="1280" height="230" fill="#17151a"/>
          <rect x="370" y="450" width="540" height="110" rx="6" fill="#35271f" stroke="#16100d" stroke-width="6"/>
          <rect width="1280" height="720" fill="url(#lampGlow)"/>
        </svg>`,

      broadcast: `
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs><radialGradient id="bcGlow" cx="50%" cy="44%" r="44%"><stop offset="0%" stop-color="#4be3ff" stop-opacity="0.28"/><stop offset="100%" stop-color="#0b101b" stop-opacity="0"/></radialGradient></defs>
          <rect width="1280" height="720" fill="#0b111c"/>
          <rect x="190" y="80" width="900" height="310" rx="8" fill="#131f31" stroke="#223149" stroke-width="10"/>
          <rect x="545" y="34" width="190" height="38" rx="6" fill="#4f1020" stroke="#ff385c" stroke-width="2.5"/>
          <text x="640" y="59" text-anchor="middle" fill="#ffd2dc" font-size="18" font-family="monospace" font-weight="bold">ON AIR · 109.4</text>
          <polygon points="120,460 1160,460 1240,680 40,680" fill="#182030" stroke="#0c111b" stroke-width="6"/>
          <rect width="1280" height="720" fill="url(#bcGlow)"/>
        </svg>`,

      gym: `
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="gymBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#151120"/><stop offset="60%" stop-color="#251828"/><stop offset="100%" stop-color="#141114"/></linearGradient>
            <radialGradient id="gymRed" cx="25%" cy="30%" r="42%"><stop offset="0%" stop-color="#ff3b6b" stop-opacity="0.32"/><stop offset="100%" stop-color="#ff3b6b" stop-opacity="0"/></radialGradient>
          </defs>
          <rect width="1280" height="720" fill="url(#gymBg)"/>
          <g fill="#3d2738" stroke="#16111d" stroke-width="8"><rect x="90" y="70" width="190" height="120"/><rect x="330" y="70" width="190" height="120"/><rect x="760" y="70" width="190" height="120"/><rect x="1000" y="70" width="190" height="120"/></g>
          <rect x="545" y="135" width="190" height="125" rx="6" fill="rgba(255,255,255,0.06)" stroke="#95a0b5" stroke-width="5"/>
          <polygon points="0,460 1280,460 1280,720 0,720" fill="#271d18"/>
          <rect width="1280" height="720" fill="url(#gymRed)"/>
        </svg>`,

      workshop: `
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="wsLamp" cx="50%" cy="22%" r="48%"><stop offset="0%" stop-color="#ffbe55" stop-opacity="0.3"/><stop offset="100%" stop-color="#0f151b" stop-opacity="0"/></radialGradient>
            <radialGradient id="wsNeon" cx="18%" cy="55%" r="32%"><stop offset="0%" stop-color="#6eff66" stop-opacity="0.28"/><stop offset="100%" stop-color="#6eff66" stop-opacity="0"/></radialGradient>
          </defs>
          <rect width="1280" height="720" fill="#0f141b"/>
          <rect x="120" y="95" width="420" height="270" rx="6" fill="#1a222d" stroke="#2c3747" stroke-width="6"/>
          <rect x="740" y="95" width="420" height="270" rx="6" fill="#162535" stroke="#396088" stroke-width="4"/>
          <rect x="0" y="470" width="1280" height="250" fill="#231c18"/>
          <rect width="1280" height="720" fill="url(#wsLamp)"/>
          <rect width="1280" height="720" fill="url(#wsNeon)"/>
        </svg>`,

      library: `
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs><radialGradient id="libMoon" cx="50%" cy="32%" r="48%"><stop offset="0%" stop-color="#8cb4ff" stop-opacity="0.32"/><stop offset="100%" stop-color="#0b1020" stop-opacity="0"/></radialGradient></defs>
          <rect width="1280" height="720" fill="#0c1222"/>
          <rect x="440" y="55" width="175" height="390" fill="#1f3254" stroke="#0c1222" stroke-width="10"/>
          <rect x="665" y="55" width="175" height="390" fill="#1f3254" stroke="#0c1222" stroke-width="10"/>
          <g fill="#1a1724" stroke="#0a0d17" stroke-width="6"><rect x="20" y="40" width="340" height="580"/><rect x="920" y="40" width="340" height="580"/></g>
          <rect x="280" y="500" width="720" height="220" fill="#1e181e"/>
          <rect width="1280" height="720" fill="url(#libMoon)"/>
        </svg>`,

      infirmary: `
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="infSun" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#352422"/><stop offset="50%" stop-color="#1f1c26"/><stop offset="100%" stop-color="#11131c"/></linearGradient>
            <radialGradient id="infWarm" cx="52%" cy="35%" r="48%"><stop offset="0%" stop-color="#ffc97a" stop-opacity="0.36"/><stop offset="100%" stop-color="#ffc97a" stop-opacity="0"/></radialGradient>
          </defs>
          <rect width="1280" height="720" fill="url(#infSun)"/>
          <rect x="370" y="70" width="540" height="320" fill="#543c2f" stroke="#1b1822" stroke-width="10"/>
          <rect x="980" y="130" width="210" height="290" rx="8" fill="#252a36" stroke="#131720" stroke-width="6"/>
          <rect x="1074" y="185" width="22" height="66" rx="3" fill="#6eff66" opacity="0.72"/>
          <rect x="1052" y="207" width="66" height="22" rx="3" fill="#6eff66" opacity="0.72"/>
          <rect width="1280" height="720" fill="url(#infWarm)"/>
        </svg>`,

      rooftop: `
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#070b17"/><stop offset="55%" stop-color="#111d36"/><stop offset="100%" stop-color="#182232"/></linearGradient>
            <radialGradient id="lantern" cx="34%" cy="68%" r="24%"><stop offset="0%" stop-color="#ffba59" stop-opacity="0.48"/><stop offset="100%" stop-color="#ffba59" stop-opacity="0"/></radialGradient>
          </defs>
          <rect width="1280" height="720" fill="url(#nightSky)"/>
          <g fill="#eaf2ff" opacity="0.85"><circle cx="140" cy="85" r="2"/><circle cx="290" cy="145" r="1.8"/><circle cx="480" cy="70" r="2.2"/><circle cx="960" cy="90" r="2.1"/><circle cx="1120" cy="160" r="1.8"/></g>
          <path d="M845 95 A42 42 0 1 0 885 168 A34 34 0 1 1 845 95 Z" fill="#f3f6ff"/>
          <rect x="0" y="495" width="1280" height="225" fill="#1b202b"/>
          <rect width="1280" height="720" fill="url(#lantern)"/>
        </svg>`,

      /* 7 NEW SUB-ZONE BACKGROUNDS */
      cafeteria: `
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <rect width="1280" height="720" fill="#10151f"/>
          <rect x="80" y="140" width="1120" height="180" rx="8" fill="#192334" stroke="#2c3a52" stroke-width="6"/>
          <rect x="140" y="420" width="420" height="120" rx="6" fill="#232936" stroke="#0d111a" stroke-width="5"/>
          <rect x="720" y="420" width="420" height="120" rx="6" fill="#232936" stroke="#0d111a" stroke-width="5"/>
          <circle cx="640" cy="90" r="260" fill="#ffbe4f" opacity="0.14"/>
        </svg>`,

      boiler: `
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <rect width="1280" height="720" fill="#090b10"/>
          <g stroke="#2a303c" stroke-width="18"><line x1="0" y1="120" x2="1280" y2="120"/><line x1="0" y1="210" x2="1280" y2="210"/><line x1="260" y1="0" x2="260" y2="720"/><line x1="980" y1="0" x2="980" y2="720"/></g>
          <rect x="460" y="170" width="360" height="390" rx="18" fill="#1a1d24" stroke="#3c4352" stroke-width="8"/>
          <circle cx="640" cy="340" r="220" fill="#ff2e55" opacity="0.2"/>
        </svg>`,

      principal: `
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <rect width="1280" height="720" fill="#141118"/>
          <rect x="340" y="80" width="600" height="290" fill="#1e2438" stroke="#3b2c26" stroke-width="14"/>
          <rect x="280" y="440" width="720" height="190" rx="8" fill="#32211b" stroke="#18100d" stroke-width="8"/>
          <circle cx="640" cy="240" r="240" fill="#b89cff" opacity="0.16"/>
        </svg>`,

      science: `
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <rect width="1280" height="720" fill="#0b151a"/>
          <rect x="120" y="120" width="320" height="300" rx="6" fill="#142730" stroke="#284c5c" stroke-width="6"/>
          <rect x="840" y="120" width="320" height="300" rx="6" fill="#142730" stroke="#284c5c" stroke-width="6"/>
          <rect x="220" y="480" width="840" height="160" fill="#1c2730" stroke="#0d1318" stroke-width="6"/>
          <circle cx="640" cy="320" r="260" fill="#6eff66" opacity="0.15"/>
        </svg>`,

      greenhouse: `
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <rect width="1280" height="720" fill="#0b1817"/>
          <g stroke="#2c5952" stroke-width="5" opacity="0.55"><line x1="0" y1="360" x2="1280" y2="360"/><line x1="320" y1="0" x2="320" y2="720"/><line x1="640" y1="0" x2="640" y2="720"/><line x1="960" y1="0" x2="960" y2="720"/></g>
          <circle cx="640" cy="240" r="280" fill="#6eff66" opacity="0.18"/>
          <ellipse cx="240" cy="620" rx="220" ry="110" fill="#18382c"/>
          <ellipse cx="1040" cy="620" rx="220" ry="110" fill="#18382c"/>
        </svg>`,

      music: `
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <rect width="1280" height="720" fill="#14111d"/>
          <rect x="260" y="90" width="760" height="220" rx="6" fill="#1e2438" stroke="#423228" stroke-width="10"/>
          <rect x="380" y="420" width="520" height="170" rx="8" fill="#181822" stroke="#3b3b52" stroke-width="6"/>
          <circle cx="640" cy="300" r="250" fill="#ff6b9d" opacity="0.16"/>
        </svg>`,

      shed: `
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <rect width="1280" height="720" fill="#131317"/>
          <rect x="140" y="130" width="380" height="440" fill="#1d1e26" stroke="#0d0e12" stroke-width="8"/>
          <rect x="760" y="130" width="380" height="440" fill="#1d1e26" stroke="#0d0e12" stroke-width="8"/>
          <circle cx="640" cy="240" r="240" fill="#ffbe4f" opacity="0.15"/>
        </svg>`
    };
    const svg = scenes[locationId] || scenes.base;
    const safeId = scenes[locationId] ? locationId : 'base';
    return `<div class="bg-wrap">${svg}<img class="bg-photo" src="img/bg/${safeId}.png?v=20261211b" alt="${safeId}" onerror="this.remove()" /></div>`;
  }

  /* ---------- REAL CHARACTER PHOTO CUTOUTS (img/<member>.png) ---------- */
  const CHARACTER_IMAGES = {
    soobin: { src: 'img/soobin.png?v=20261209b', name: '수빈' },
    yeonjun: { src: 'img/yeonjun.png?v=20261209b', name: '연준' },
    beomgyu: { src: 'img/beomgyu.png?v=20261209b', name: '범규' },
    taehyun: { src: 'img/taehyun.png?v=20261209b', name: '태현' },
    hueningkai: { src: 'img/hueningkai.png?v=20261209b', name: '휴닝카이' }
  };

  function renderCharacter(memberId, expression = 'normal') {
    const info = CHARACTER_IMAGES[memberId];
    if (!info) return '';
    return `
      <div class="char-art-wrap expr-${expression}" data-member="${memberId}">
        <img class="char-photo" src="${info.src}" alt="${info.name}" draggable="false" />
      </div>`;
  }

  return { renderBackground, renderCharacter };
})();
