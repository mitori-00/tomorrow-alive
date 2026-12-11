/* ==========================================================================
   TOMORROW X ALIVE v2.0 (Phase 1) — Core Game Data
   - 5 TXT Members (Real TO DO Voice & Survival-First Camaraderie -> Love)
   - 12 Explorable School Zones (5 Member Hubs + 7 Risk/Loot Zones)
   - Crafting & Gift Recipes (Materials -> Survival Gear & Gifts)
   - 18 Multi-Endings (5 True / 5 Normal / 5 Dark / 1 Group / 2 Bad)
   ========================================================================== */

window.GAME_DATA = {
  characters: {
    soobin: {
      id: 'soobin',
      name: '수빈',
      en: 'SOOBIN',
      role: '학생회장 · 통신/통솔 담당',
      zone: 'broadcast',
      zoneName: '방송실',
      color: '#6ce5ff',
      badge: '📡',
      favGift: 'energyDrink',
      favGiftName: '비상 비타민 드링크',
      shortDesc: '방송실에서 무전과 교내 상황을 정리하는 차분한 리더.',
      bio: '솔직히 본인도 꽤 무서워하지만 티 안 내고 팀을 추스르는 편. 조용히 사람 상태를 먼저 챙긴다.',
      polaroidTitle: '새벽 2시의 방송실 콘솔',
      polaroidQuote: '"잠깐만, 다친 데는 없지? 아 진짜 다행이다…"'
    },
    yeonjun: {
      id: 'yeonjun',
      name: '연준',
      en: 'YEONJUN',
      role: '선봉 · 척후 & 돌파 담당',
      zone: 'gym',
      zoneName: '체육관',
      color: '#ff6b9d',
      badge: '⚾',
      favGift: 'bandage',
      favGiftName: '고급 압박 붕대',
      shortDesc: '위험한 길이면 말보다 몸이 먼저 나가는 행동파 맏형.',
      bio: '평소엔 장난도 잘 치고 직설적이지만, 좀비가 튀어나오면 망설임 없이 앞장서서 길을 튼다.',
      polaroidTitle: '체육관 뒷문, 붕대 감은 손목',
      polaroidQuote: '"야 내가 앞장설게. 넌 내 뒤만 보고 따라와."'
    },
    beomgyu: {
      id: 'beomgyu',
      name: '범규',
      en: 'BEOMGYU',
      role: '메이커 · 함정 & 무드 담당',
      zone: 'workshop',
      zoneName: '기술실',
      color: '#8dff70',
      badge: '🔧',
      favGift: 'cassette',
      favGiftName: '빈 카세트 테이프',
      shortDesc: '폐자재로 바리케이드와 미끼를 만들고 분위기를 살리는 메이커.',
      bio: '깜짝 놀라면 소리부터 지르면서도 공구만 잡으면 눈빛이 바뀐다. 축 처진 분위기를 그냥 못 둔다.',
      polaroidTitle: '기술실 작업대의 낡은 카세트',
      polaroidQuote: '"야 너무 굳어 있지 마. 어차피 나갈 건데 기운 빼면 손해지."'
    },
    taehyun: {
      id: 'taehyun',
      name: '태현',
      en: 'TAEHYUN',
      role: '전략가 · 동선 분석 담당',
      zone: 'library',
      zoneName: '도서관',
      color: '#b89cff',
      badge: '🗺️',
      favGift: 'coffee',
      favGiftName: '따뜻한 캔커피',
      shortDesc: '학교 도면과 감염자 패턴을 분석해 생존 확률을 높이는 현실주의자.',
      bio: '빈말이나 위로엔 서툴지만 팩트와 동선 계산은 정확하다. 챙겨줄 때도 무심하게 툭 던지는 스타일.',
      polaroidTitle: '빨간 펜으로 그은 도서관 도면',
      polaroidQuote: '"소리만 안 내면 안 쫓아와. 계산대로만 움직이면 살 수 있어."'
    },
    hueningkai: {
      id: 'hueningkai',
      name: '휴닝카이',
      en: 'HUENINGKAI',
      role: '의무 · 보급 & 회복 담당',
      zone: 'infirmary',
      zoneName: '보건실',
      color: '#ffcb6b',
      badge: '🩹',
      favGift: 'starCharm',
      favGiftName: '야광 종이별 부적',
      shortDesc: '보건실 약품과 식량을 챙기며 의외의 담력을 보여주는 막내.',
      bio: '밝고 리액션이 크지만 막상 위험한 순간엔 침착하게 먼저 나선다. 다친 사람 보면 그냥 못 지나친다.',
      polaroidTitle: '보건실 구급상자와 반창고',
      polaroidQuote: '"살짝 무섭긴 한데… 그래도 같이 있으니까 버틸 만하지 않아?"'
    }
  },

  memberOrder: ['soobin', 'yeonjun', 'beomgyu', 'taehyun', 'hueningkai'],

  /* 12 Explorable Zones + 3 Base/Story Zones */
  locations: {
    hallway: { id: 'hallway', name: '봉쇄된 복도', type: 'story' },
    base: { id: 'base', name: '생존 거점 (2-3반)', type: 'story' },
    rooftop: { id: 'rooftop', name: '학교 옥상', type: 'story' },

    // 5 Member Hubs
    broadcast: { id: 'broadcast', name: '방송실', type: 'member', member: 'soobin', reward: '배터리 · 통신 단서', noise: 10 },
    gym: { id: 'gym', name: '체육관', type: 'member', member: 'yeonjun', reward: '테이프 · 방어 장비', noise: 14 },
    workshop: { id: 'workshop', name: '기술실', type: 'member', member: 'beomgyu', reward: '와이어 · 함정 부품', noise: 12 },
    library: { id: 'library', name: '도서관', type: 'member', member: 'taehyun', reward: '도면 · 진실 단서', noise: 6 },
    infirmary: { id: 'infirmary', name: '보건실', type: 'member', member: 'hueningkai', reward: '약품 · 멘탈 회복', noise: 8 },

    // 7 Sub-Zones (Loot, Materials, Clues, Noise Risk)
    cafeteria: { id: 'cafeteria', name: '급식실', type: 'sub', badge: '🍱', reward: '식량 +2 · 물자 +1', risk: '소음 +24 (높음)', noise: 24 },
    boiler: { id: 'boiler', name: '지하 보일러실', type: 'sub', badge: '⚡', reward: '배터리 +2 · 와이어 +1', risk: '소음 +28 (매우 높음)', noise: 28 },
    principal: { id: 'principal', name: '교장실', type: 'sub', badge: '🗝️', reward: '진실 단서 · 고급 물자', risk: '소음 +20 (주의)', noise: 20 },
    science: { id: 'science', name: '과학실', type: 'sub', badge: '🧪', reward: '약품 +2 · 백신 단서', risk: '소음 +18 (주의)', noise: 18 },
    greenhouse: { id: 'greenhouse', name: '옥상 온실', type: 'sub', badge: '🌿', reward: '착륙장 시야 확보 · 식수 · 멘탈 +15', risk: '저소음 정찰 (-12)', noise: -12 },
    music: { id: 'music', name: '음악실', type: 'sub', badge: '🎸', reward: '방음 고주파 테스트 · 와이어/테이프', risk: '소음 +10 (방음)', noise: 10 },
    shed: { id: 'shed', name: '운동장 창고', type: 'sub', badge: '🧰', reward: '셔터 회로 확인 · 테이프 +2 · 방어 +1', risk: '소음 +22 (높음)', noise: 22 }
  },

  subZoneOrder: ['cafeteria', 'boiler', 'principal', 'science', 'greenhouse', 'music', 'shed'],

  materialLabels: {
    tape: { name: '강력 테이프', icon: '🩹' },
    battery: { name: '배터리', icon: '🔋' },
    wire: { name: '전선·와이어', icon: '🔌' },
    med: { name: '의료 약품', icon: '💊' },
    food: { name: '비상 식량', icon: '🍫' }
  },

  recipes: {
    // Survival Gear
    decoy: {
      id: 'decoy', category: 'gear', name: '음향 미끼 장치', icon: '📡',
      desc: '방어전 미니게임 즉시 돌파 또는 감염자 유인용.',
      cost: { wire: 1, battery: 1 }
    },
    barricadeKit: {
      id: 'barricadeKit', category: 'gear', name: '강화 바리케이드 키트', icon: '🛡️',
      desc: '제작 즉시 거점 방어력 +2, 물자 +1 상승.',
      cost: { tape: 2, wire: 1 },
      instant: { defense: 2, supplies: 1 }
    },
    medkit: {
      id: 'medkit', category: 'gear', name: '응급 처치 키트', icon: '🧰',
      desc: '제작 즉시 멘탈 +25 회복 및 소음 -10.',
      cost: { med: 1, tape: 1 },
      instant: { mental: 25, noise: -10 }
    },
    // Member Gifts
    energyDrink: {
      id: 'energyDrink', category: 'gift', name: '비상 비타민 드링크', icon: '⚡',
      favOf: 'soobin', desc: '피로 회복용 드링크. 카페인에 민감한 멤버는 부담스러워할 수도 있다.',
      cost: { food: 1, med: 1 }
    },
    bandage: {
      id: 'bandage', category: 'gift', name: '고급 압박 붕대', icon: '🩹',
      favOf: 'yeonjun', desc: '몸을 많이 쓰는 선봉 담당에게 꼭 필요한 압박 붕대.',
      cost: { med: 1, tape: 1 }
    },
    cassette: {
      id: 'cassette', category: 'gift', name: '빈 카세트 테이프', icon: '📼',
      favOf: 'beomgyu', desc: '잠깐 숨 돌릴 때 듣거나 녹음하기 좋은 낡은 테이프.',
      cost: { wire: 1, tape: 1 }
    },
    coffee: {
      id: 'coffee', category: 'gift', name: '따뜻한 캔커피', icon: '☕',
      favOf: 'taehyun', desc: '밤샘 계산과 동선 분석에 어울리는 진한 블랙 캔커피.',
      cost: { food: 1, battery: 1 }
    },
    starCharm: {
      id: 'starCharm', category: 'gift', name: '야광 종이별 부적', icon: '⭐',
      favOf: 'hueningkai', desc: '어두운 밤에 은은하게 빛나는 부적. 현실파에겐 뜬구름 같을 수도.',
      cost: { tape: 1, food: 1 }
    }
  },

  clues: {
    tape_recording: { id: 'tape_recording', title: '방송실 통화 녹음 (코드명 B-07)', desc: '발발 3시간 전 교장실 통화: "B-07 누출, 21일간 자체 격리. 옥상 비상문 코드는…" 하고 끊긴 녹음.' },
    boiler_key: { id: 'boiler_key', title: '지하 발전기·비상 통로 마스터키', desc: '정전 시 비상 발전기 복구 및 서쪽 비상 계단 셔터를 여는 마스터키.' },
    virus_log: { id: 'virus_log', title: '감염자 19kHz 청각 반응 일지', desc: '감염자가 일반 소음엔 몰리지만, 19kHz 고주파엔 수 초간 경직된다는 관찰 기록.' },
    vaccine_ampoule: { id: 'vaccine_ampoule', title: 'B-07 초기 억제 앰플', desc: '보건교사가 냉장고에 숨겨둔 응급 억제제. 긁히거나 스친 직후 투여 시 감염 차단.' },
    principal_memo: { id: 'principal_memo', title: '교장실 봉쇄 명령서 & 코드 0304', desc: '정문 원격 봉쇄 지시서. 뒷면에 적힌 옥상 착륙장 철문 해제 코드: [0304].' }
  },

  /* 18 Multi-Endings (5 True / 5 Normal / 5 Dark / 1 Group / 2 Bad) */
  endings: {
    // TRUE (5 — Earned camaraderie -> genuine confession)
    soobin_true: {
      id: 'soobin_true', type: 'TRUE ENDING · SOOBIN', member: 'soobin',
      title: '새벽 5시, 무전기를 끄고',
      caption: 'SOOBIN X YOU · DAWN ON AIR',
      desc: '구조 헬기가 옥상에 내려앉기 직전, 수빈이 무전기 전원을 끄고 길게 한숨을 내쉬었다. "와… 진짜 살았다, 우리." 그러더니 슬쩍 네 손목을 잡으며 귀 끝이 빨개진 채 중얼거렸다. "야, 솔직히 말해도 돼? 나 이거 끝나면 그냥 생존 동기 말고… 너랑 따로 좀 만나고 싶어."'
    },
    yeonjun_true: {
      id: 'yeonjun_true', type: 'TRUE ENDING · YEONJUN', member: 'yeonjun',
      title: '붕대 풀고, 나란히',
      caption: 'YEONJUN X YOU · SAFE ZONE',
      desc: '옥상 철문을 끝까지 버텨내고 헬기 불빛 아래 선 연준이 붕대 감은 손으로 네 어깨를 툭 쳤다. "야, 고생했다 진짜. 너 아니었으면 나 중간에 뻗었어." 잠시 뜸을 들이다 씨익 웃는 얼굴. "일단 나가서 밥부터 제대로 먹자. 데이트 신청 맞으니까 딴소리하지 말고."'
    },
    beomgyu_true: {
      id: 'beomgyu_true', type: 'TRUE ENDING · BEOMGYU', member: 'beomgyu',
      title: '카세트 B면의 다음 트랙',
      caption: 'BEOMGYU X YOU · TRACK B-SIDE',
      desc: '여명이 올라오는 옥상 난간에 기대어 범규가 이어폰 한쪽을 건넸다. "야 이거 내가 밤새 몰래 녹음해 둔 거거든. 살아나가면 제일 먼저 들려주려고." 헬기 소리가 가까워지자 장난기를 싹 빼고 진지하게 웃었다. "우리 이제 안 도망쳐도 되잖아. 앞으로도 내 옆에 있어주라."'
    },
    taehyun_true: {
      id: 'taehyun_true', type: 'TRUE ENDING · TAEHYUN', member: 'taehyun',
      title: '계산 끝, 정답은 너',
      caption: 'TAEHYUN X YOU · PROBABILITY 100%',
      desc: '너덜너덜해진 학교 도면을 접어 주머니에 넣은 태현이 담담하게 너를 쳐다봤다. "객관적으로 따져봐도 우리가 살아남은 건 네 판단 덕분이 커." 잠시 시선을 피했다가 다시 똑바로 마주했다. "그리고… 그거랑 별개로 나 너 좋아해. 나가서 시간 될 때 연락할게."'
    },
    hueningkai_true: {
      id: 'hueningkai_true', type: 'TRUE ENDING · HUENINGKAI', member: 'hueningkai',
      title: '마지막 반창고와 내일',
      caption: 'HUENINGKAI X YOU · FIRST AID',
      desc: '헬기 서치라이트가 옥상을 비추자 휴닝카이가 네 손등의 긁힌 자국에 마지막 반창고를 붙여주며 환하게 웃었다. "다행이다, 진짜 아무도 안 놓치고 나왔어!" 그러다 네 손을 꼭 쥐고 살짝 수줍게 덧붙였다. "있잖아, 나 이제 좀비 없어도 계속 너 챙기고 싶은데… 그래도 되지?"'
    },

    // NORMAL (5)
    soobin_normal: {
      id: 'soobin_normal', type: 'NORMAL ENDING · SOOBIN', member: 'soobin',
      title: '다시 평범한 오후로',
      caption: 'SOOBIN · AFTER THE SIREN',
      desc: '무사히 구조되어 일상으로 돌아온 뒤에도 수빈은 종종 먼저 연락해 안부를 묻는다. "요즘 잘 자? 밥은 챙겨 먹고?" 아직 확실히 꺼내지 못한 마음은 천천히 다음 만남으로 이어지고 있다.'
    },
    yeonjun_normal: {
      id: 'yeonjun_normal', type: 'NORMAL ENDING · YEONJUN', member: 'yeonjun',
      title: '흉터 하나, 전우 하나',
      caption: 'YEONJUN · SCAR & PROMISE',
      desc: '손목에 작은 흉터를 남긴 채 학교를 빠져나온 연준은 여전히 쿨하게 웃으며 손을 흔든다. "야, 떡볶이 먹으러 갈 때 불러라. 내가 살게." 치열했던 21일의 전우애가 천천히 다른 감정으로 번져가기 시작했다.'
    },
    beomgyu_normal: {
      id: 'beomgyu_normal', type: 'NORMAL ENDING · BEOMGYU', member: 'beomgyu',
      title: '테이프가 멈춘 뒤',
      caption: 'BEOMGYU · AFTER SCHOOL',
      desc: '고장 난 카세트를 새로 고친 범규는 여전히 시끄럽고 장난스럽게 네 주변을 맴돈다. "야 이번엔 진짜 좋은 노래 찾았다니까?" 평범한 방과 후가 생각보다 훨씬 소중해졌다.'
    },
    taehyun_normal: {
      id: 'taehyun_normal', type: 'NORMAL ENDING · TAEHYUN', member: 'taehyun',
      title: '생존자 정기 점검',
      caption: 'TAEHYUN · NEXT CALCULATION',
      desc: '탈출에 성공한 뒤에도 태현은 무심한 말투로 톡을 보낸다. "주말에 시간 돼? 생존자 정기 점검 겸 커피나 마시자." 서툰 핑계 너머로 그의 진심이 조금씩 보이기 시작했다.'
    },
    hueningkai_normal: {
      id: 'hueningkai_normal', type: 'NORMAL ENDING · HUENINGKAI', member: 'hueningkai',
      title: '종이별의 약속',
      caption: 'HUENINGKAI · PAPER STAR',
      desc: '길었던 3주가 끝나고, 휴닝카이는 여전히 변함없는 에너지로 네 곁을 지킨다. 구급상자 대신 맛있는 간식을 챙겨오는 날들이 늘어나며, 두 사람의 다음 페이지가 열렸다.'
    },

    // DARK / OBSESSION (5 — High Affection, Low Trust: survival trauma breakdown)
    soobin_dark: {
      id: 'soobin_dark', type: 'DARK ENDING · SOOBIN', member: 'soobin',
      title: '꺼져버린 무전기',
      caption: 'SOOBIN · SIGNAL BLOCKED',
      desc: '신뢰가 어긋난 끝에서 수빈의 불안은 극단으로 치달았다. 그는 구조 무전기 배터리를 조용히 빼낸 채 방송실 철문을 안쪽에서 걸어 잠갔다. "밖은 아무도 못 믿어, {name}. 여기 있으면 적어도 넌 안 다쳐… 그냥 나랑만 있자."'
    },
    yeonjun_dark: {
      id: 'yeonjun_dark', type: 'DARK ENDING · YEONJUN', member: 'yeonjun',
      title: '철문 너머의 빗장',
      caption: 'YEONJUN · BEHIND THE DOOR',
      desc: '서로를 온전히 믿지 못한 채 무리하게 앞장선 연준이 너를 옥상 계단 안쪽으로 밀어 넣고 밖에서 빗장을 걸었다. 창문 너머로 숨을 몰아쉬며 억지로 웃는 얼굴이 마지막이었다. "야, 이번엔 내 말 좀 들어… 꼭 살아서 나가."'
    },
    beomgyu_dark: {
      id: 'beomgyu_dark', type: 'DARK ENDING · BEOMGYU', member: 'beomgyu',
      title: '볼륨 맥스, 혼자 남은 1층',
      caption: 'BEOMGYU · TRACK FINAL',
      desc: '감염자 무리를 전부 끌어들이겠다며 범규는 교내 전체 스피커를 켠 채 1층 방송 제어실에 홀로 남았다. 무전기 너머로 들려온 마지막 장난 섞인 목소리. "야 뒤돌아보면 반칙이다? 내 노래 끝나기 전에 무조건 뛰어."'
    },
    taehyun_dark: {
      id: 'taehyun_dark', type: 'DARK ENDING · TAEHYUN', member: 'taehyun',
      title: '통제된 유일한 변수',
      caption: 'TAEHYUN · LOCKED VARIABLE',
      desc: '"널 그냥 두면 또 위험한 쪽으로 뛰어들잖아." 태현이 도서관 서고 문을 잠그고 열쇠를 주머니에 넣었다. 평소답지 않게 거친 숨을 고르며 너를 붙잡았다. "구조대가 올 때까지 넌 내 시야 안에서만 움직여. 못 보내."'
    },
    hueningkai_dark: {
      id: 'hueningkai_dark', type: 'DARK ENDING · HUENINGKAI', member: 'hueningkai',
      title: '마지막 앰플의 주인',
      caption: 'HUENINGKAI · LAST AMPOULE',
      desc: '단 하나 남은 억제 앰플을 네 팔에 주사한 휴닝카이가 보건실 커튼을 조용히 닫았다. 평소처럼 웃으려 애쓰지만 손끝이 떨리고 있었다. "괜찮아, {name}만 무사하면 돼… 난 진짜 괜찮으니까 빨리 가."'
    },

    // GROUP & BAD (3)
    together: {
      id: 'together', type: 'GROUP ENDING · TXT', member: null,
      title: 'TOMORROW X TOGETHER',
      caption: 'ALL 6 SURVIVORS · TOMORROW ALIVE',
      desc: '수빈의 통솔, 연준의 돌파, 범규의 함정, 태현의 동선 계산, 휴닝카이의 보급, 그리고 네 선택이 맞물려 단 한 명의 낙오자 없이 옥상에 올라섰다. "야 우리 진짜 다 살았다!" 여섯 명의 내일이 다시 시작된다.'
    },
    bad_mental: {
      id: 'bad_mental', type: 'BAD ENDING · PANIC', member: null,
      title: '꺼져버린 비상등',
      caption: 'SIGNAL LOST · MENTAL COLLAPSE',
      desc: '끝없는 긴장과 소음 끝에 멘탈이 한계에 다다랐다. 복도 너머의 발소리에 몸이 굳어버린 순간, 무전기 너머로 다급하게 네 이름을 부르는 멤버들의 목소리만 멀어져 갔다…'
    },
    bad_breach: {
      id: 'bad_breach', type: 'BAD ENDING · BREACHED', member: null,
      title: '무너진 바리케이드',
      caption: 'OUTPOST BREACHED',
      desc: '물자와 방어력이 바닥난 채 맞이한 마지막 밤. 2-3반 교실 문이 끝내 버티지 못했다. 칠흑 같은 어둠 속에서 다음 기회를 기약하며 기록이 끊겼다…'
    }
  },

  chapterDays: [1, 3, 5, 7, 9, 12, 14, 16, 18, 20, 21],

  weekTitles: {
    1: 'WEEK 1 · 봉쇄와 적응',
    2: 'WEEK 2 · 균열과 결단',
    3: 'WEEK 3 · 탈출 카운트다운'
  },

  createInitialState(playerName = '모아') {
    return {
      playerName: playerName.trim() || '모아',
      day: 1,
      maxDays: 21,
      week: 1,
      act: 1,
      timeOfDay: 'morning',
      location: 'hallway',
      mental: 85,
      supplies: 4,
      defense: 2,
      noise: 15,
      ap: 2,
      maxAp: 2,
      routeMember: null,
      visitedToday: [],
      clearedSubZones: [],
      memberVisits: { soobin: 0, yeonjun: 0, beomgyu: 0, taehyun: 0, hueningkai: 0 },
      nightWatches: { soobin: 0, yeonjun: 0, beomgyu: 0, taehyun: 0, hueningkai: 0 },
      affection: { soobin: 12, yeonjun: 12, beomgyu: 12, taehyun: 12, hueningkai: 12 },
      trust: { soobin: 18, yeonjun: 18, beomgyu: 18, taehyun: 18, hueningkai: 18 },
      materials: { tape: 2, battery: 1, wire: 1, med: 1, food: 1 },
      inventory: { decoy: 0, energyDrink: 0, bandage: 0, cassette: 0, coffee: 0, starCharm: 0 },
      clues: [],
      flags: {},
      messages: [],
      unreadMsg: 0,
      chatUnlockedDay: 0,
      repliedChats: [],
      triggeredTriangles: [],
      pendingAfterMinigame: null,
      sceneId: 'prologue_1',
      lineIndex: 0,
      backlog: [],
      mode: 'vn'
    };
  }
};
