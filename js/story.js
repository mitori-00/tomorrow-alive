/* ==========================================================================
   TOMORROW X ALIVE v2.2 — Subtle Ambiguous Dilemmas & TXT Horror Easter Eggs
   - Natural, Plausible 3-Way Choices (No Obvious "Right" vs "Evil/Dark" Phrasing)
   - Varied Choice Ordering (Answer #1 is NOT Always the Best Choice)
   - Real A vs B Survival Dilemmas & Personality Reads with Dynamic +/- Stats
   - All 5 Mystery Hooks + TO DO EP.144 & EP.126 Easter Eggs Preserved
   ========================================================================== */

window.GAME_STORY = {
  /* ===================== PROLOGUE (떡밥 1·2 투하: 정문 원격 셔터 + 소음 반응) ===================== */
  prologue_1: {
    location: 'hallway',
    timeOfDay: 'morning',
    shake: true,
    lines: [
      { speaker: null, text: '오전 10시 40분. 2교시 종이 울리자마자 교내 비상 사이렌이 터졌다. 이상한 건, 사이렌보다 1층 정문 철제 셔터가 먼저 내려갔다는 거다.' },
      { speaker: null, text: '마치 누군가 바깥에서 이 건물을 통째로 닫아버린 것처럼. 그리고 곧바로 1층 계단에서 붉은 눈의 학생들이 미친 듯이 뛰어올라왔다.' },
      { speaker: '연준', char: 'yeonjun', expr: 'serious', text: '야, 멍때리지 마!! 빨리 이쪽으로 들어와!' },
      { speaker: null, text: '연준이 내 팔목을 확 잡아당겨 2-3반 교실로 끌어넣었다. 철문이 쾅 닫히고 책상들이 문 앞에 겹겹이 쌓였다.' },
      { speaker: '범규', char: 'beomgyu', expr: 'shock', text: '으악 깜짝이야!! 야 저게 진짜 뭐야? 아까 과학실 쪽에서 애가 애를 물었다니까?!' },
      { speaker: '태현', char: 'taehyun', expr: 'serious', text: '일단 다들 소리 낮춰. 방금 복도에서 보니까 눈앞에 서 있어도 조용하면 지나치고, 소리 나는 쪽으로만 뛰어오더라.' },
      { speaker: '수빈', char: 'soobin', expr: 'serious', text: '잠깐만, 일단 다친 사람부터 확인하자. {name}, 너 안 물렸지? 긁힌 데도 없어?' }
    ],
    choices: [
      {
        text: '"응, 연준이가 끌어줘서 살았어. 일단 문 앞 책상부터 더 막을까?"',
        effects: { trust: { yeonjun: 7, taehyun: -3 }, affection: { yeonjun: 5 }, defense: 1, noise: 6 },
        next: 'prologue_2'
      },
      {
        text: '"안 다쳤어. 근데 사이렌 울리기 전에 1층 셔터가 먼저 내려간 거 같아."',
        effects: { trust: { taehyun: 8, soobin: 6, beomgyu: -2 }, flag: 'noticed_shutter' },
        next: 'prologue_2'
      },
      {
        text: '"난 괜찮아. 일단 숨 좀 고르고 다들 긁힌 데 없는지부터 보자."',
        effects: { trust: { hueningkai: 7, beomgyu: 6, yeonjun: -3 }, affection: { hueningkai: 4 }, mental: 6 },
        next: 'prologue_2'
      },
      {
        text: '"괜찮아. 지금 소리 내면 바로 몰릴 테니까 불 끄고 잠시만 조용히 있자."',
        effects: { trust: { taehyun: 6, soobin: 4, beomgyu: -4 }, affection: { beomgyu: -4 }, noise: -8 },
        next: 'prologue_2'
      }
    ]
  },

  prologue_2: {
    location: 'base',
    timeOfDay: 'morning',
    lines: [
      { speaker: '휴닝카이', char: 'hueningkai', expr: 'normal', text: '다행히 아무도 안 다쳤어… 근데 폰이 아예 안 터져. 기지국 자체를 막은 건가?' },
      { speaker: '수빈', char: 'soobin', expr: 'serious', text: '외부 통신망만 끊겼고, 교내 와이파이랑 인트라넷 메신저(TXT-LINK)는 아직 살아 있어. 이걸로 실시간 위치 공유하자.' },
      { speaker: '태현', char: 'taehyun', expr: 'serious', ifFlag: 'noticed_shutter', text: '아까 {name} 말대로 정문 셔터가 사이렌보다 먼저 내려갔다면, 이건 단순 사고가 아니야. 교장실이나 방송실에 분명 기록이 남아 있을 거야.' },
      { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '어쨌든 정문이 막혔으면 탈출구는 옥상밖에 없어. 근데 옥상 철문도 잠겨 있을 거고, 외부 구조대랑 연결할 무전기도 고쳐야 돼.' },
      { speaker: '태현', char: 'taehyun', expr: 'normal', text: '복도 나갈 땐 무조건 등 맞대고 90도씩 사주경계해. 철통방어 유지해야 안 뚫려.' },
      { speaker: '범규', char: 'beomgyu', expr: 'normal', text: '오케이, 역할 딱 나누자. 나 기술실 가서 감염자 유인할 음향 미끼랑 바리케이드 부품 구할게.' },
      { speaker: '수빈', char: 'soobin', expr: 'normal', text: '난 방송실 가서 외부 구조 주파수 잡을게. 연준이 형은 체육관 시야 확보, 태현이는 도서관 학교 도면, 카이는 보건실 약품 부탁해.' },
      { speaker: '휴닝카이', char: 'hueningkai', expr: 'smile', text: '{name}, 낮에 움직일 때 꼭 목적 정해서 다니자. 단서랑 부품 하나하나가 나중에 탈출할 때 다 쓰일 거니까!' }
    ],
    onEnd: 'enter_day_map'
  },

  /* ===================== DAY EVENTS (5 MEMBERS x 3 EPISODES — 아리까리한 A vs B 딜레마) ===================== */
  dayEvents: {
    soobin: [
      {
        location: 'broadcast',
        lines: [
          { speaker: '수빈', char: 'soobin', expr: 'serious', text: '어, {name} 왔어? 빨리 문 닫아. 방금 무전기 돌리다가 이상한 걸 찾았거든.' },
          { speaker: null, text: '수빈이 방송실 비상 녹음 테이프를 재생했다. 치지직거리는 잡음 너머로 낯선 남자의 다급한 목소리가 흘러나왔다.' },
          { speaker: null, text: '[녹음] "…과학실 보관 중이던 진정제 B-07이 누출됐습니다. 외부 신고는 보류하고 21일간 학교 자체 격리 유지하십시오. 21일차 05시 옥상 회수… 아, 옥상 철문 해제 코드는…"' },
          { speaker: null, text: '결정적인 숫자 직전에 녹음이 뚝 끊겼다. 수빈의 손끝이 미세하게 떨리고 있었다.' },
          { speaker: '수빈', char: 'soobin', expr: 'serious', text: '발발 3시간 전 녹음이야. 학교가 알고도 우리를 가둔 거라고… 야, 이거 지금 애들한테 다 말할까? 아니면 코드부터 찾고 말할까?' }
        ],
        choices: [
          {
            text: '"아직 코드도 못 찾았잖아. 교장실 확인하고 확실해지면 말하자."',
            effects: { affection: { soobin: 10 }, trust: { soobin: -8, taehyun: -4 }, clue: 'tape_recording', flag: 'hid_tape', materials: { battery: 1 } },
            reply: { speaker: '수빈', char: 'soobin', expr: 'normal', text: '…그래, 근거 없이 말하면 다들 흔들릴 수도 있지. 교장실 확인할 때까진 일단 둘만 알고 있자.' }
          },
          {
            text: '"녹음은 일단 챙겨두고, 지금 당장 쓸 무전기 배터리부터 확보하자."',
            effects: { affection: { soobin: -5 }, trust: { soobin: 4 }, clue: 'tape_recording', flag: 'hid_tape', supplies: 1, materials: { battery: 2 } },
            reply: { speaker: '수빈', char: 'soobin', expr: 'normal', text: '어… 하긴 당장 교신이 끊기면 아무 소용 없지. 일단 배터리부터 챙길게.' }
          },
          {
            text: '"조금 술렁여도 지금 단톡방에 올리자. 21일차 구조라는 목표가 확실해지잖아."',
            effects: { trust: { soobin: 12, taehyun: 4 }, affection: { soobin: 7 }, mental: -5, clue: 'tape_recording', flag: 'shared_tape', materials: { battery: 1 } },
            reply: { speaker: '수빈', char: 'soobin', expr: 'smile', text: '맞아, 숨겼다가 나중에 알면 더 크게 흔들릴 거야. 솔직하게 공유하자.' }
          }
        ]
      },
      {
        location: 'broadcast',
        lines: [
          { speaker: '수빈', char: 'soobin', expr: 'normal', text: '야, 마침 잘 왔다. 안테나 출력선 좀 잡아줄래? 배터리가 약해서 자꾸 신호가 끊겨.' },
          { speaker: null, text: '수빈과 나란히 콘솔 뒤에 앉아 전선을 감았다. 잠깐 출력이 올라가자 외부 구조대의 짧은 자동 송신이 잡혔다.' },
          { speaker: null, text: '[무전] "—제3격리구역 옥상 착륙장, 21일차 05:00 진입 예정. 착륙장 철문 개방 및 유도 신호 필수—"' },
          { speaker: '수빈', char: 'soobin', expr: 'shock', ifClue: 'principal_memo', text: '어?! 아까 교장실에서 찾은 코드 0304가 바로 저 옥상 착륙장 철문 코드잖아! 진짜 다 연결된다!' },
          { speaker: '수빈', char: 'soobin', expr: 'serious', ifNotClue: 'principal_memo', text: '착륙장 철문을 우리가 안에서 열어야 한대. 교장실에 분명 해제 코드가 있을 거야. 꼭 찾아야 돼.' },
          { speaker: '수빈', char: 'soobin', expr: 'smile', text: '휴… 솔직히 아까 복도에서 감염자랑 눈 마주쳤을 때 너무 놀라서 습관처럼 "아 죄송합니다, 지나갈게요… 감사합니다" 하고 인사할 뻔했거든. 리더랍시고 안 떠는 척하느라 죽는 줄 알았어.' }
        ],
        choices: [
          {
            text: '"그래도 네가 중심 잡아줘서 애들이 버티는 거야. 조금만 더 힘내줘."',
            effects: { affection: { soobin: -4 }, trust: { soobin: 6 }, supplies: 1, materials: { battery: 1 } },
            reply: { speaker: '수빈', char: 'soobin', expr: 'normal', text: '응… 맞지, 내가 흔들리면 안 되지. 알았어, 남은 배터리 챙겨서 갈게.' }
          },
          {
            text: '"무서우면 무섭다고 말해. 나도 똑같이 쫄려. 혼자 다 짊어지지 마."',
            effects: { affection: { soobin: 10 }, trust: { soobin: 9 }, mental: 8, materials: { wire: 1 } },
            reply: { speaker: '수빈', char: 'soobin', expr: 'blush', text: '아 진짜? 야, 그 말 들으니까 갑자기 어깨 힘 풀린다… 고마워, {name}.' }
          },
          {
            text: '"방송실이 제일 안전해 보이는데, 다음 수색은 쉬고 여기서 무전만 지킬까?"',
            effects: { affection: { soobin: 9 }, trust: { soobin: -9, yeonjun: -3 }, noise: -6, materials: { wire: 1 } },
            reply: { speaker: '수빈', char: 'soobin', expr: 'serious', text: '…솔직히 나도 네가 밖에 안 나갔으면 좋겠어. 여기서 둘이 무전만 지키면 덜 불안하긴 하겠다.' }
          }
        ]
      },
      {
        location: 'broadcast',
        lines: [
          { speaker: '수빈', char: 'soobin', expr: 'normal', text: '{name}, 잠깐만 앉아. 계속 뛰어다니기만 했잖아. 여기 이온음료 반 남은 거 마셔.' },
          { speaker: '수빈', char: 'soobin', expr: 'serious', ifFlag: 'hid_tape', text: '아까 태현이가 눈치챈 것 같더라. 방송실 녹음 얘기 왜 안 했냐고 묻는데… 솔직히 좀 미안했어. 그래도 네가 옆에서 정리해 줘서 넘겼지.' },
          { speaker: '수빈', char: 'soobin', expr: 'smile', ifFlag: 'shared_tape', text: '그때 녹음 내용 애들한테 바로 공유하길 진짜 잘했어. 다들 목표가 딱 생기니까 움직임이 달라졌잖아.' },
          { speaker: '수빈', char: 'soobin', expr: 'blush', text: '근데 진짜 웃긴 게… 이렇게 정신없는 와중에도 네가 방송실 문 열고 들어오면 제일 먼저 안심이 된다.' }
        ],
        choices: [
          {
            text: '"고마워. 근데 시간 없으니까 음료만 챙기고 바로 다음 구역 돌자."',
            effects: { affection: { soobin: -6 }, trust: { soobin: 6 }, noise: -6 },
            reply: { speaker: '수빈', char: 'soobin', expr: 'normal', text: '어, 그렇지. 잠깐 풀어질 뻔했네. 얼른 움직이자.' }
          },
          {
            text: '"나도 여기 오면 숨 좀 쉬어져. 잠깐만 문 잠그고 조금 더 있다 갈까?"',
            effects: { affection: { soobin: 11 }, trust: { soobin: -9 }, mental: 6 },
            reply: { speaker: '수빈', char: 'soobin', expr: 'serious', text: '…그래, 딱 10분만. 밖은 너무 불안하니까 여기 있는 게 낫겠다.' }
          },
          {
            text: '"나도 수빈이가 중심 잡아줘서 버티는 거야. 마지막까지 같이 나가자."',
            effects: { affection: { soobin: 11 }, trust: { soobin: 9 }, mental: 8 },
            reply: { speaker: '수빈', char: 'soobin', expr: 'blush', text: '응, 무조건. 단 한 명도 안 놓치고… 특히 너는 내가 끝까지 챙길게.' }
          }
        ]
      },
      {
        location: 'broadcast',
        lines: [
          { speaker: '수빈', char: 'soobin', expr: 'serious', text: '아까 무전 채널 정리하다가 교내 스피커 예약 송출 목록을 봤거든? 발발 당일 오전 10시 35분에 누가 강제로 전체 방송을 예약해 놨었어.' },
          { speaker: '수빈', char: 'soobin', expr: 'normal', text: '정문 셔터 내려가기 딱 5분 전이야. 이 학교에서 무슨 일이 벌어질지 미리 알았던 사람이 있었다는 거지…' }
        ],
        choices: [
          {
            text: '"지금은 범인 찾을 때보다 생존이 먼저야. 기록만 챙기고 21일차 탈출에 집중하자."',
            effects: { trust: { soobin: 8, taehyun: 4 }, affection: { soobin: -4 }, materials: { battery: 1 } },
            reply: { speaker: '수빈', char: 'soobin', expr: 'normal', text: '…맞아, 일단 살아나가야 진실도 밝힐 수 있으니까.' }
          },
          {
            text: '"소름 돋네… 네가 멘탈 흔들리지 않게 내가 옆에서 계속 체크해 줄게."',
            effects: { affection: { soobin: 10 }, trust: { soobin: 7 }, mental: 6 },
            reply: { speaker: '수빈', char: 'soobin', expr: 'blush', text: '고마워, {name}. 네가 옆에서 그렇게 말해줘서 진짜 버틴다.' }
          },
          {
            text: '"예약 로그 시간대만 태현이한테 공유해서 교장실 서류랑 대조해 보자."',
            effects: { trust: { soobin: 10, taehyun: 6 }, affection: { soobin: 5 }, materials: { wire: 1 } },
            reply: { speaker: '수빈', char: 'soobin', expr: 'smile', text: '오, 좋은 생각이야. 바로 정리해서 넘겨줄게.' }
          }
        ]
      }
    ],

    yeonjun: [
      {
        location: 'gym',
        lines: [
          { speaker: '연준', char: 'yeonjun', expr: 'serious', text: '어, {name}! 잠깐 멈춰. 체육관 뒷문 쪽에 누가 긁는 소리 났거든.' },
          { speaker: null, text: '연준이 알루미늄 배트를 고쳐 쥐고 뒷문 창문 너머를 살폈다. 감염자 두 마리가 셔터 틈새를 두드리다 바람 소리에 운동장 쪽으로 멀어졌다.' },
          { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '휴, 지나갔다. 야 근데 저 뒷문 자물쇠가 거의 다 풀려 있어. 지금 체육 매트랑 밧줄로 안쪽에서 묶어두지 않으면 오늘 밤에 여기로 뚫릴 수도 있어.' }
        ],
        choices: [
          {
            text: '"연준아, 너 손목 긁힌 거부터 붕대 감고 해. 급할수록 안 다치는 게 먼저야."',
            effects: { affection: { yeonjun: 9 }, trust: { yeonjun: -7 }, flag: 'secured_gym_door', materials: { tape: 1 } },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '그냥 벽에 스친 거라니까. 챙겨주는 건 고마운데… 이런 걸로 타이밍 놓치면 더 위험해.' }
          },
          {
            text: '"지금 묶다가 소리 나면 어떡해? 일단 매트만 기대놓고 조용히 빠지자."',
            effects: { affection: { yeonjun: -5 }, trust: { yeonjun: -7, taehyun: 4 }, noise: -8, defense: -1 },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'serious', text: '하… 대충 막아두면 오늘 밤에 바로 밀린다니까? 알았어, 일단 너 먼저 올라가.' }
          },
          {
            text: '"내가 밧줄 잡을 테니까 빨리 묶어. 소리 나기 전에 끝내자."',
            effects: { trust: { yeonjun: 11 }, affection: { yeonjun: 7 }, defense: 1, flag: 'secured_gym_door', materials: { tape: 1 } },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'smile', text: '나이스! 야, 너 손이 진짜 빠르네. 이거 묶어놨으니까 당분간 체육관 쪽은 안심이다.' }
          }
        ]
      },
      {
        location: 'gym',
        lines: [
          { speaker: '연준', char: 'yeonjun', expr: 'serious', text: '야, 아까 3층 복도 정찰하고 왔는데 중앙 계단이 책상 더미로 꽉 막혀 있더라. 옥상 가려면 체육관 2층 연결 통로를 무조건 써야 돼.' },
          { speaker: '연준', char: 'yeonjun', expr: 'normal', ifClue: 'virus_log', text: '태현이가 말한 19kHz 고주파만 제대로 먹히면, 내가 앞에서 문 여는 5초 동안 쟤네 다 굳어 있을 거 아냐? 이거 완전 승산 있는데!' },
          { speaker: '연준', char: 'yeonjun', expr: 'normal', ifNotClue: 'virus_log', text: '문제는 거기 셔터 올릴 때 쇳소리가 크게 난다는 거야. 쟤네 청각 약점이라도 알아내면 훨씬 수월할 텐데… 일단 비상용 로프부터 챙겨두자.' },
          { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '아, 그리고 나 진짜 뒤에서 뭐 튀어나오는 게 제일 무섭거든? 뒤쪽 이상하면 바로 손으로 언지 줘라. 알았지?' }
        ],
        choices: [
          {
            text: '"내가 입구에서 문 잡고 있을게. 연준이가 안쪽에서 로프 빠르게 챙겨와."',
            effects: { affection: { yeonjun: -5 }, trust: { yeonjun: -5 }, noise: -6, materials: { tape: 1 } },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '…어, 그래. 밖에서 뒤쪽 잘 보고 있어.' }
          },
          {
            text: '"내가 뒤쪽 망 볼 테니까 같이 들어가자. 10초 안에 로프랑 테이프 챙겨."',
            effects: { trust: { yeonjun: 11 }, affection: { yeonjun: 8 }, supplies: 1, materials: { tape: 2 } },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'smile', text: '오케이, 가보자고! 역시 둘이 붙어서 움직이니까 훨씬 든든하네.' }
          },
          {
            text: '"셔터 소리 너무 클 것 같아. 무리해서 뚫지 말고 그냥 돌아가는 길을 찾아보자."',
            effects: { affection: { yeonjun: 8 }, trust: { yeonjun: -8, soobin: 3 }, materials: { tape: 1 } },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'serious', text: '…내가 다칠까 봐 그러는 거지? 마음은 아는데, 여기서 망설이면 21일차 때 길이 없어.' }
          }
        ]
      },
      {
        location: 'gym',
        lines: [
          { speaker: null, text: '바리케이드 보강을 마치고 체육관 스탠드에 나란히 앉았다. 연준이 물병을 따서 먼저 건넸다.' },
          { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '야 {name}, 너 솔직히 대단하다. 첫날엔 애들 다 패닉 올까 봐 내가 일부러 센 척 좀 했거든.' },
          { speaker: '연준', char: 'yeonjun', expr: 'smile', text: '근데 네가 옆에서 하나씩 판단 딱딱 내려주니까 나도 마음이 놓이더라. 진짜 믿고 등 맡길 전우 생긴 기분이야.' },
          { speaker: '연준', char: 'yeonjun', expr: 'blush', text: '…아, 근데 요즘엔 그냥 전우만은 아닌 것 같기도 하고. 야 뭘 쳐다봐, 물이나 마셔.' }
        ],
        choices: [
          {
            text: '"갑자기 쑥스러워하긴ㅋㅋ 일단 물 마시고 체력부터 아끼자."',
            effects: { affection: { yeonjun: -5 }, trust: { yeonjun: 6 }, mental: 6 },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '…아, 그래. 내가 분위기 이상하게 잡았네. 일어나자.' }
          },
          {
            text: '"나도 네가 앞장서줘서 안 무서웠어. 탈출할 때까지 내 옆에 붙어 있어."',
            effects: { affection: { yeonjun: 12 }, trust: { yeonjun: 9 }, mental: 8 },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'blush', text: '…야, 그런 말 아무렇지 않게 하지 마라. 알았어, 끝까지 붙어 있을게.' }
          },
          {
            text: '"솔직히 조금 무서워. 마지막에 길 막히면 나부터 옥상으로 올려보내 줄 거지?"',
            effects: { affection: { yeonjun: 10 }, trust: { yeonjun: -10 }, mental: -4 },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'serious', text: '…당연하지. 내가 밖에서 빗장 잡고 버텨서라도 넌 무조건 올려보낼게.' }
          }
        ]
      },
      {
        location: 'gym',
        lines: [
          { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '야, 2층 연결 통로 셔터 윤활유 발라놓고 왔어. 이제 올릴 때 쇳소리 절반은 줄어들 거야.' },
          { speaker: '연준', char: 'yeonjun', expr: 'smile', text: '아까 1층 창고 쪽에서 너 좋아하는 단 음료도 두 캔 굴러나왔길래 챙겨놨지. 하나 마셔라!' }
        ],
        choices: [
          {
            text: '"오 대박! 반만 마시고 나머진 뛰다가 당 떨어질 때 나눠 마시자."',
            effects: { trust: { yeonjun: 10 }, affection: { yeonjun: 8 }, supplies: 1, mental: 6 },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'smile', text: 'ㅋㅋ 알뜰하네! 좋아, 가방 앞주머니에 넣어둘게.' }
          },
          {
            text: '"윤활유 작업하느라 손 다 텄잖아. 잠깐만 앉아서 붕대부터 다시 감자."',
            effects: { affection: { yeonjun: 11 }, trust: { yeonjun: 5 }, mental: 8 },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'blush', text: '에이 이 정도쯤이야… 근데 네가 감아주니까 좀 좋긴 하네.' }
          },
          {
            text: '"고마워. 근데 셔터 근처에 감염자 흔적은 없었어?"',
            effects: { trust: { yeonjun: 7 }, affection: { yeonjun: -4 }, defense: 1 },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '없었어, 깔끔해. 역시 확인부터 하고 보네.' }
          }
        ]
      }
    ],

    beomgyu: [
      {
        location: 'workshop',
        lines: [
          { speaker: '범규', char: 'beomgyu', expr: 'shock', text: '으악!! 야 들어올 때 노크 좀 해라, 나 방금 인두기 떨어뜨릴 뻔했잖아!' },
          { speaker: null, text: '기술실 작업대 위에 전선, 깡통, 타이머 회로가 널려 있다. 범규가 가슴을 쓸어내리며 씩 웃었다.' },
          { speaker: '범규', char: 'beomgyu', expr: 'smile', text: '그래도 잘 왔다! 아까 복도 지나오는데 여기 뭔가 쎄하더라니까… 평상시였으면 완전 담력 체험 각인데 지금은 살아서 나가야지. 그래서 원격 타이머 달린 음향 미끼 만들고 있거든!' },
          { speaker: '범규', char: 'beomgyu', expr: 'normal', ifClue: 'virus_log', text: '어, 잠깐! 아까 찾은 과학실 기록에 19kHz 고주파에 경직된다고 적혀 있었지?! 야 그럼 여기에 고주파 발진기까지 달면 완전 사기템 되는데?!' },
          { speaker: '범규', char: 'beomgyu', expr: 'normal', ifNotClue: 'virus_log', text: '근데 이거 주파수 대역을 어떻게 맞춰야 제일 효과가 좋을지 아직 감이 안 와. 과학실이나 도서관에 관련 메모 있으면 꼭 가져와 줘!' }
        ],
        choices: [
          {
            text: '"회로가 좀 불안해 보이는데… 일단 바리케이드 보강부터 끝내고 만드는 게 낫지 않아?"',
            effects: { affection: { beomgyu: -6 }, trust: { beomgyu: -4, taehyun: 4 }, defense: 1, materials: { tape: 1 } },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'normal', text: '음… 하긴 문이 먼저긴 하지. 알았어, 일단 테이프부터 챙겨서 보강하자.' }
          },
          {
            text: '"오, 소리 제대로 나오는지 여기서 짧게 한 번만 테스트해 볼까?"',
            effects: { affection: { beomgyu: 8 }, trust: { beomgyu: -7 }, flag: 'built_decoy_plan', noise: 16, materials: { wire: 1 } },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'shock', text: '삐—!! 으악 야 꺼 꺼!! 여기서 울리면 진짜 끝장이라고!! 아 심장 떨어질 뻔했네…' }
          },
          {
            text: '"오작동하면 위험하니까 볼륨 차단 스위치부터 같이 달자."',
            effects: { trust: { beomgyu: 11 }, affection: { beomgyu: 7 }, flag: 'built_decoy_plan', noise: -8, materials: { wire: 1, tape: 1 } },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'smile', text: '오 센스 미쳤다! 안전 스위치부터 달고 음악실 방음문에서 테스트하면 완벽하겠네!' }
          }
        ]
      },
      {
        location: 'workshop',
        lines: [
          { speaker: '범규', char: 'beomgyu', expr: 'normal', text: '야 {name}, 바리케이드 보강 끝났어. 잠깐 1분만 쉬자. 창고에서 건전지 살아있는 카세트 플레이어 찾았거든.' },
          { speaker: null, text: '범규가 이어폰 한쪽을 내밀었다. 아주 작은 볼륨으로 잔잔한 기타 멜로디가 흘러나왔다. 며칠 만에 듣는 사람 사는 소리였다.' },
          { speaker: '범규', char: 'beomgyu', expr: 'smile', text: '좀비 긁는 소리만 듣고 있으면 판단력도 흐려져. 이렇게 1분만 머리 식혀야 다음 수색 때도 실수 안 하지. 어때, 좀 살 것 같지?' }
        ],
        choices: [
          {
            text: '"좋다. 우리 여기서 조금만 더 쉴까?"',
            effects: { affection: { beomgyu: 10 }, trust: { beomgyu: -8 }, mental: 8, noise: -4 },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'normal', text: '…어? 야 솔직히 나도 좀 더 있고 싶은데, 애들 기다리겠다… 딱 한 곡만 더 듣고 나가자.' }
          },
          {
            text: '"배터리 한 개가 아쉽다. 건전지 빼서 무전기에 쓰는 게 낫지 않을까?"',
            effects: { affection: { beomgyu: -7 }, trust: { beomgyu: -3, taehyun: 5 }, mental: -4, materials: { battery: 2 } },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'normal', text: '아… 하긴 무전기가 제일 급하지. 여기 건전지 빼줄게, 수빈이 형한테 넘기자.' }
          },
          {
            text: '"네가 진짜 큰 힘이야. 딱 1분만 마저 듣고 바로 작업하자."',
            effects: { affection: { beomgyu: 11 }, trust: { beomgyu: 8 }, mental: 10, materials: { battery: 1 } },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'blush', text: '에이 뭘 또 그렇게까지 말해… 네가 좀 풀린 얼굴 보니까 나도 다행이다.' }
          }
        ]
      },
      {
        location: 'workshop',
        lines: [
          { speaker: '범규', char: 'beomgyu', expr: 'serious', text: '야, 나 솔직히 겁 엄청 많거든? 밤마다 복도에서 소리 들릴 때마다 진짜 다리 풀려.' },
          { speaker: '범규', char: 'beomgyu', expr: 'normal', text: '근데 내가 분위기 처지게 만들면 애들도 더 무서울 거 아냐. 그래서 일부러 떠드는 것도 있는데… 너랑 있을 땐 안 센 척해도 돼서 편해.' },
          { speaker: '범규', char: 'beomgyu', expr: 'blush', text: '그니까 여기서 무사히 나가면, 그땐 무서운 거 말고 진짜 재밌는 거 같이 하자. 약속했다?' }
        ],
        choices: [
          {
            text: '"네가 분위기 띄워줘서 애들도 버티는 거야. 힘들겠지만 조금만 더 버텨줘."',
            effects: { affection: { beomgyu: -6 }, trust: { beomgyu: 4 }, defense: 1 },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'normal', text: '…하하, 맞지. 내가 분위기 메이커인데. 알았어, 안 처질게.' }
          },
          {
            text: '"당연하지. 나도 너랑 같이 작업할 때가 제일 든든해. 꼭 같이 나가자."',
            effects: { affection: { beomgyu: 11 }, trust: { beomgyu: 10 }, mental: 10 },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'smile', text: '약속했다?! 나 기억력 좋은 거 알지? 무조건 살아서 나가자, {name}.' }
          },
          {
            text: '"약속할게. 대신 마지막에 길 막히면 무리해서 버티지 말고 나 먼저 챙겨줘."',
            effects: { affection: { beomgyu: 10 }, trust: { beomgyu: -10 }, mental: -4 },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'serious', text: '…응. 무슨 일이 있어도 넌 무조건 내보낼게. 내가 남아서라도.' }
          }
        ]
      },
      {
        location: 'workshop',
        lines: [
          { speaker: '범규', char: 'beomgyu', expr: 'smile', text: '짜잔! 폐스피커 뜯어서 휴대용 초소형 경보 미끼 하나 더 뽑아놨어. 던지면 3초 뒤에 딱 터지게 맞춰놨지!' },
          { speaker: '범규', char: 'beomgyu', expr: 'normal', text: '근데 전선이 하나 남는데… 이걸 미끼 출력 높이는 데 쓸지, 거점 문 앞 경보 벨에 쓸지 고민 중이야.' }
        ],
        choices: [
          {
            text: '"거점 문 앞 경보 벨부터 달자. 밤에 자다가 뚫리는 게 제일 무섭잖아."',
            effects: { trust: { beomgyu: 10, soobin: 4 }, affection: { beomgyu: 7 }, defense: 1, materials: { wire: 1 } },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'smile', text: '오 맞아! 역시 방어가 우선이지. 오늘 밤부터 바로 작동시켜 놓을게!' }
          },
          {
            text: '"탈출 날 쓸 미끼 출력에 몰아주자. 마지막 10초가 승부잖아."',
            effects: { affection: { beomgyu: 10 }, trust: { beomgyu: 8 }, materials: { wire: 1 } },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'smile', text: '크… 승부사네! 좋아, 21일차 때 제대로 터뜨려 줄게!' }
          },
          {
            text: '"둘 다 안 건드리고 예비 부품으로 뒀다가 고장 나면 바로 교체하는 건 어때?"',
            effects: { trust: { beomgyu: 5, taehyun: 4 }, affection: { beomgyu: -4 }, materials: { wire: 2 } },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'normal', text: '음… 안전빵이긴 하네! 알았어, 공구함에 잘 챙겨둘게.' }
          }
        ]
      }
    ],

    taehyun: [
      {
        location: 'library',
        lines: [
          { speaker: '태현', char: 'taehyun', expr: 'normal', text: '왔어? 발소리 조심해. 도서관 바닥 울리니까.' },
          { speaker: null, text: '열람실 책상 위에 학교 전체 피난 안내도와 과학실 관찰 노트가 깔끔하게 정리되어 있다. 태현이 빨간 펜으로 메모를 짚었다.' },
          { speaker: '태현', char: 'taehyun', expr: 'serious', text: '방금 대조 끝냈어. 쟤네가 일반 소음엔 달려드는데, 19kHz 고주파를 쏘면 청각 신경이 과부하돼서 5초 이상 제자리에 굳어버린대.' },
          { speaker: '태현', char: 'taehyun', expr: 'normal', text: '그리고 중앙 계단은 이미 막혔어. 옥상까지 가려면 서쪽 비상계단 셔터를 열거나 3층 복도를 고주파로 뚫어야 돼. 보일러실에 마스터키가 있을 확률이 높아.' }
        ],
        choices: [
          {
            text: '"정리는 완벽한데 너 어제부터 안 잤잖아. 넌 좀 쉬고 내가 보일러실 갔다 올게."',
            effects: { affection: { taehyun: 9 }, trust: { taehyun: -7 }, clue: 'virus_log', mental: 6 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'normal', text: '네가 혼자 보일러실 들어가는 게 훨씬 위험하고 비효율적이야. 마음은 고마운데, 나 빼고 혼자 움직이지 마.' }
          },
          {
            text: '"일단 도면만 챙겨두자. 현장 변수가 많으니까 움직이면서 맞춰보는 게 빠를 수도 있어."',
            effects: { affection: { taehyun: -5 }, trust: { taehyun: -8, yeonjun: 4 }, clue: 'virus_log', noise: 6 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'serious', text: '변수 줄이려고 미리 계산하는 건데… 알았어, 데이터는 챙겨 가. 대신 즉흥적으로 뛰어들진 마.' }
          },
          {
            text: '"19kHz 데이터 범규한테 바로 넘기자. 보일러실 열쇠도 오늘 안에 확보하고."',
            effects: { trust: { taehyun: 12 }, affection: { taehyun: 7 }, clue: 'virus_log', materials: { battery: 1 } },
            reply: { speaker: '태현', char: 'taehyun', expr: 'smile', text: '오케이, 말이 통하네. 너처럼 인과 딱딱 맞춰서 움직여야 우리가 살아나가.' }
          }
        ]
      },
      {
        location: 'library',
        lines: [
          { speaker: '태현', char: 'taehyun', expr: 'serious', text: '{name}, 잠깐만. 남은 식량이랑 배터리 소비량 계산해 봤거든.' },
          { speaker: '태현', char: 'taehyun', expr: 'normal', ifClue: 'principal_memo', text: '교장실 봉쇄 명령서랑 맞춰보니까 딱 21일차 새벽 5시까지 버티면 끝이야. 정문은 원격 잠금이라 어차피 못 여니까 옥상 루트에 올인하는 게 정답이야.' },
          { speaker: '태현', char: 'taehyun', expr: 'normal', ifNotClue: 'principal_memo', text: '지금 속도면 5일차 밤에 물자가 빠듯해져. 그리고 교장실에 분명 옥상 문 여는 단서가 있을 거야. 괜히 다른 데 힘 빼지 말고 핵심 구역만 털자.' }
        ],
        choices: [
          {
            text: '"맞아, 근데 다들 지쳐 보이니까 오늘은 페이스 조금만 늦춰도 되지 않을까?"',
            effects: { affection: { taehyun: -4, beomgyu: 4 }, trust: { taehyun: -6 }, mental: 8 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'normal', text: '페이스 늦추다 물자 바닥나면 더 위험해. …뭐, 체력 변수도 무시 못 하니까 조절은 해볼게.' }
          },
          {
            text: '"소음 누적되면 위험하니까 동선 효율 맞춰서 핵심 구역부터 돌자."',
            effects: { trust: { taehyun: 11 }, affection: { taehyun: 8 }, noise: -10, materials: { wire: 1 } },
            reply: { speaker: '태현', char: 'taehyun', expr: 'smile', text: '오케이 납득됐어. 무리하게 달리다가 들키는 게 제일 최악이니까.' }
          },
          {
            text: '"시간 끌릴수록 위험해져. 핵심 단서 구역부터 최단 동선으로 돌자."',
            effects: { affection: { taehyun: 9 }, trust: { taehyun: -7, soobin: -4 }, supplies: 1 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'serious', text: '…확률만 따지면 그게 제일 합리적이긴 해. 우선순위대로 빠르게 움직이자.' }
          }
        ]
      },
      {
        location: 'library',
        lines: [
          { speaker: null, text: '도서관 창문 너머로 노을이 번졌다. 태현이 주머니에서 미지근한 캔커피 하나를 꺼내 내 쪽으로 툭 밀어줬다.' },
          { speaker: '태현', char: 'taehyun', expr: 'normal', text: '마셔. 아까 자판기 밑에서 굴러나온 거야. 유통기한 확인했어.' },
          { speaker: '태현', char: 'taehyun', expr: 'normal', text: '나 원래 감정적으로 흔들리는 거 진짜 싫어하거든. 근데 네가 위험 구역 들어갈 때마다 솔직히 계산에 집중이 안 되더라.' },
          { speaker: '태현', char: 'taehyun', expr: 'blush', text: '그러니까 제발 무리하지 마. 네가 다치면 내 계획이 다 의미 없어지니까.' }
        ],
        choices: [
          {
            text: '"그럼 앞으로 위험 구역 갈 땐 네가 정해준 대로만 움직일게. 내 동선 전부 맡아줘."',
            effects: { affection: { taehyun: 11 }, trust: { taehyun: -10 }, mental: -3 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'serious', text: '…진심이야? 좋아. 그럼 앞으로 내 시야 밖으로는 한 발짝도 나가지 마.' }
          },
          {
            text: '"커피 고마워. 근데 나 때문에 계산 흔들리면 안 돼, 평소처럼 냉정하게 봐줘."',
            effects: { affection: { taehyun: -7 }, trust: { taehyun: 6 }, mental: 2 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'normal', text: '…그게 잘 안 되니까 하는 소리잖아. 알았어, 커피나 마셔.' }
          },
          {
            text: '"걱정해 줘서 고마워. 나도 네 동선 믿고 움직이는 거야. 절대 안 다칠게."',
            effects: { affection: { taehyun: 11 }, trust: { taehyun: 10 }, mental: 8 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'blush', text: '…응. 나도 너만큼은 절대 안 놓칠 거야. 무조건 같이 나가자.' }
          }
        ]
      },
      {
        location: 'library',
        lines: [
          { speaker: '태현', char: 'taehyun', expr: 'normal', text: '학교 배관 도면이랑 환풍구 지도까지 대조 끝냈어. 혹시 3층 복도가 완전히 막혀도 돌아갈 우회로 하나는 남아 있더라.' },
          { speaker: '태현', char: 'taehyun', expr: 'blush', text: '…근데 솔직히 우회로 쓰기 전에 정면으로 깔끔하게 돌파하고 싶어. 네가 옆에서 잘 받쳐주니까 충분히 가능해.' }
        ],
        choices: [
          {
            text: '"혹시 모르니 우회로 열쇠 위치까지 같이 메모해 두자. 플랜 B가 있어야 안심돼."',
            effects: { trust: { taehyun: 11 }, affection: { taehyun: 7 }, defense: 1 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'smile', text: '역시 빈틈이 없네. 좋아, 바로 도면에 표시해 둘게.' }
          },
          {
            text: '"나도 네 계획 믿어. 대신 21일차엔 내 옆에서 절대 떨어지지 마."',
            effects: { affection: { taehyun: 12 }, trust: { taehyun: 8 }, mental: 8 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'blush', text: '당연하지. 그건 내가 먼저 약속할게.' }
          },
          {
            text: '"우회로가 더 안전하면 처음부터 거기로 가는 게 낫지 않아?"',
            effects: { affection: { taehyun: -5 }, trust: { taehyun: 4 }, noise: -6 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'normal', text: '시간이 두 배 걸려. 헬기 착륙 시간 맞추려면 정면 돌파가 최선이야.' }
          }
        ]
      }
    ],

    hueningkai: [
      {
        location: 'infirmary',
        lines: [
          { speaker: '휴닝카이', char: 'hueningkai', expr: 'smile', text: '어, {name}! 마침 잘 왔어! 나 여기 약품 캐비닛 정리하다가 엄청 중요한 걸 찾았거든!' },
          { speaker: null, text: '휴닝카이가 보건실 소형 냉장고에서 파란 라벨이 붙은 작은 주사 앰플 하나를 꺼냈다.' },
          { speaker: null, text: '[라벨 메모] "B-07 초기 노출 억제제. 물리거나 깊게 긁힌 직후 3분 이내 투여 시 발병 차단 가능. 잔여 1회분."' },
          { speaker: '휴닝카이', char: 'hueningkai', expr: 'serious', text: 'B-07이라니… 아까 수빈이 형이 말한 거랑 같은 이름 아니야?! 일단 이거 절대 깨지면 안 되니까 내가 가방 안쪽에 완충재 감아서 보관할게.' }
        ],
        choices: [
          {
            text: '"딱 1회분뿐이잖아. 다들 알면 괜히 예민해지니까 네가 조용히 보관하고 있는 게 낫겠어."',
            effects: { affection: { hueningkai: 9 }, trust: { hueningkai: -9 }, clue: 'vaccine_ampoule', materials: { med: 1 } },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'serious', text: '…음, 그렇긴 하지? 일단 내가 안 깨지게 꼭 챙기고 있을게…' }
          },
          {
            text: '"제일 위험한 앞쪽을 맡는 연준이한테 맡겨두는 건 어때? 바로 쓸 수 있게."',
            effects: { affection: { hueningkai: -5 }, trust: { hueningkai: -3, yeonjun: 5 }, clue: 'vaccine_ampoule', supplies: 1 },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'normal', text: '아… 연준이 형이 제일 많이 뛰니까 그럴 수도 있겠다. 알았어, 이따 물어볼게.' }
          },
          {
            text: '"엄청난 거 찾았다! 다들 위치만 알게 공유하고, 의무 담당인 네가 끝까지 챙겨줘."',
            effects: { trust: { hueningkai: 12 }, affection: { hueningkai: 8 }, clue: 'vaccine_ampoule', materials: { med: 1 } },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'smile', text: '오케이! 내가 절대 안 깨지게 꼭 챙기고 다닐게. 아 그리고 이 소독약도 챙겨 가!' }
          }
        ]
      },
      {
        location: 'infirmary',
        lines: [
          { speaker: '휴닝카이', char: 'hueningkai', expr: 'normal', text: '{name}, 복도 끝 정수기 쪽에 식수 보충하러 갈 건데 같이 갈래? 어차피 소리만 안 내면 안 쫓아오잖아.' },
          { speaker: null, text: '어두운 복도 커튼을 젖히자 형들이었으면 5초 만에 뛰쳐나왔을 으스스한 그림자가 스쳤지만, 휴닝카이는 놀라도 비명 한 번 안 지르고 완벽한 평정심으로 물통을 채워 돌아왔다.' },
          { speaker: '휴닝카이', char: 'hueningkai', expr: 'smile', text: '후, 미션 성공! 자 반 쪽 먹어. 아까 태현이가 "단백질 부족하니까 초코바라도 아껴 먹어라"고 잔소리하더라ㅋㅋ 그래도 당 떨어지면 못 뛰잖아!' }
        ],
        choices: [
          {
            text: '"초코바는 아껴두는 게 낫지 않아? 나중에 비상용으로 가방에 넣어두자."',
            effects: { affection: { hueningkai: -6 }, trust: { hueningkai: 5, taehyun: 4 }, materials: { food: 2 } },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'normal', text: '아… 그렇긴 하지. 나도 좀 참아야겠다. 다시 가방에 넣어둘게!' }
          },
          {
            text: '"아까 복도 모퉁이 좀 아찔했어. 다음엔 내가 앞장설 테니까 넌 뒤에서 따라와."',
            effects: { affection: { hueningkai: 8 }, trust: { hueningkai: -7 }, mental: 4 },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'normal', text: '에이, 나 하나도 안 무서웠는데… 그래도 걱정해 줘서 고마워. 나도 할 수 있으니까 너무 감싸진 마!' }
          },
          {
            text: '"네가 침착해서 잘 끝난 거야. 다음에도 보급 돌 때 같이 가자."',
            effects: { trust: { hueningkai: 11 }, affection: { hueningkai: 8 }, supplies: 1, materials: { food: 1 } },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'smile', text: '그치?! 다음에도 보급 돌 때 나 불러! 둘이 가면 무적일 듯!' }
          }
        ]
      },
      {
        location: 'infirmary',
        lines: [
          { speaker: null, text: '보건실 커튼 사이로 저녁 바람이 들어왔다. 휴닝카이가 구급상자 뚜껑을 닫으며 작게 웃었다.' },
          { speaker: '휴닝카이', char: 'hueningkai', expr: 'normal', text: '솔직히 처음엔 진짜 막막했거든. 우리가 진짜 여기서 나갈 수 있을까 싶고.' },
          { speaker: '휴닝카이', char: 'hueningkai', expr: 'smile', text: '근데 매일 이렇게 단서 모으고, 안 다쳤는지 확인하고, 같이 버티다 보니까… 이제는 꼭 나갈 수 있을 것 같아.' },
          { speaker: '휴닝카이', char: 'hueningkai', expr: 'blush', text: '있잖아 {name}. 나가면 나랑 제일 먼저 맛있는 거 먹으러 가자. 여기선 초코바만 먹어서 진짜 밥이 고프다.' }
        ],
        choices: [
          {
            text: '"아직 며칠 남았으니까 방심하진 말자. 나가고 나서 천천히 정해도 늦지 않아."',
            effects: { affection: { hueningkai: -6 }, trust: { hueningkai: 5 }, mental: -2 },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'normal', text: '…응, 맞지. 아직 끝난 게 아닌데 내가 너무 들떴나 보다.' }
          },
          {
            text: '"콜! 나가자마자 네가 먹고 싶은 거 다 먹으러 가자. 끝까지 같이 버티자."',
            effects: { affection: { hueningkai: 12 }, trust: { hueningkai: 9 }, mental: 10 },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'smile', text: '야호!! 진짜 약속했다? 나 메뉴 벌써 다섯 개나 정해놨어!' }
          },
          {
            text: '"좋아. 대신 마지막까지 무리하지 말고, 비상 약품은 네 가방에 꼭 챙겨둬."',
            effects: { affection: { hueningkai: 9 }, trust: { hueningkai: -6 }, materials: { med: 1 } },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'serious', text: '…응, 다들 다치면 바로 꺼낼 수 있게 안쪽 주머니에 꼭 챙겨둘게.' }
          }
        ]
      },
      {
        location: 'infirmary',
        lines: [
          { speaker: '휴닝카이', char: 'hueningkai', expr: 'normal', text: '{name}, 나 구급상자 정리하다가 비상용 포도당 사탕이랑 압박 붕대 여분 더 찾았어!' },
          { speaker: '휴닝카이', char: 'hueningkai', expr: 'smile', text: '아까 보니까 다들 긴장해서 입술 다 텄던데… 너부터 하나 먹어. 당 채워야 안 어지럽대!' }
        ],
        choices: [
          {
            text: '"고마워! 반은 내가 먹고, 나머진 수색 돌 애들 주머니에 하나씩 넣어주자."',
            effects: { trust: { hueningkai: 11, soobin: 4 }, affection: { hueningkai: 9 }, mental: 8, materials: { food: 1 } },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'smile', text: '오 역시 {name}! 내가 이따 다들한테 나눠줄게!' }
          },
          {
            text: '"포도당 사탕은 저혈당 비상용이니까 21일차 탈출 때 쓰게 아껴두자."',
            effects: { trust: { hueningkai: 6, taehyun: 4 }, affection: { hueningkai: -4 }, supplies: 1 },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'normal', text: '아… 하긴 마지막 날 체력이 중요하지! 가방에 잘 넣어둘게.' }
          },
          {
            text: '"카이 너도 얼굴 좀 피곤해 보여. 네 몫부터 챙겨 먹고 잠깐 쉬어."',
            effects: { affection: { hueningkai: 11 }, trust: { hueningkai: 7 }, mental: 8 },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'blush', text: '헤헤… 나 하나도 안 피곤한데! 그래도 {name}이 챙겨주니까 힘난다!' }
          }
        ]
      }
    ]
  },

  /* ===================== 7 SUB-ZONE EVENTS (생존 리스크/트레이드오프) ===================== */
  subZoneEvents: {
    cafeteria: {
      location: 'cafeteria',
      lines: [
        { speaker: null, text: '급식실 셔터 틈을 비집고 조심스럽게 안으로 들어갔다. 식판 떨어지는 소리만 나도 끝장이다.' },
        { speaker: null, text: '배식대 안쪽 창고에서 아직 뜯지 않은 통조림과 초코바 묶음을 발견했다. (어째선지 초코바 포장지에 "유통기한 확인 필수 -태현"이라고 누가 포스트잇을 붙여놓은 것 같은 기시감이 든다.)' }
      ],
      choices: [
        {
          text: '안쪽 냉장고까지 깊숙이 털어 최대한 많이 챙긴다',
          effects: { supplies: 2, materials: { food: 3 }, noise: 32, mental: -5 },
          reply: { speaker: null, text: '철제 선반이 흔들리며 요란한 쇳소리가 울렸다! 심장이 멎는 줄 알았지만 일단 가방을 가득 메고 뛰쳐나왔다.' }
        },
        {
          text: '욕심내지 말고 소리 안 나게 딱 필요한 만큼만 챙겨 나온다',
          effects: { supplies: 1, materials: { food: 2 }, noise: 14 },
          reply: { speaker: null, text: '발소리를 죽이고 무사히 급식실을 빠져나왔다. 당분간 식량 걱정은 덜었다.' }
        },
        {
          text: '발소리가 가까워지는 것 같다. 손에 잡히는 것만 쥐고 즉시 철수한다',
          effects: { materials: { food: 1 }, noise: -6, mental: 4 },
          reply: { speaker: null, text: '조금 아쉽지만 안전이 최우선이다. 들키지 않고 조용히 빠져나왔다.' }
        }
      ],
      onEnd: 'after_day_event'
    },
    boiler: {
      location: 'boiler',
      lines: [
        { speaker: null, text: '어둡고 습한 지하 보일러실. 비상 발전기 옆 벽면 열쇠함 안에서 [발전기·서쪽 비상계단 마스터키]를 발견했다.' },
        { speaker: null, text: '보조 차단기를 시험 삼아 올려보자 낡은 스피커에서 기계음이 울렸다. — [전원 공급 장치 수리 완료. 환풍구 덕트가 개방됩니다.] — 이 열쇠만 있으면 정전이나 계단 셔터 봉쇄도 뚫을 수 있다!' }
      ],
      choices: [
        {
          text: '마스터키와 예비 배터리, 전선까지 한 번에 챙겨 올라간다',
          effects: { materials: { battery: 2, wire: 1 }, clue: 'boiler_key', noise: 28, mental: -4 },
          reply: { speaker: null, text: '배관 너머에서 긁는 소리가 들리기 직전, 열쇠와 부품을 챙겨 계단을 뛰어올랐다.' }
        },
        {
          text: '소음을 줄이기 위해 마스터키와 배터리 하나만 조용히 회수한다',
          effects: { materials: { battery: 1 }, clue: 'boiler_key', noise: 12 },
          reply: { speaker: null, text: '최소한의 움직임으로 핵심 열쇠를 회수했다. 나중에 결정적 순간에 쓰일 거다.' }
        }
      ],
      onEnd: 'after_day_event'
    },
    principal: {
      location: 'principal',
      lines: [
        { speaker: null, text: '잠겨 있던 교장실 문이 반쯤 열려 있다. 책상 위 서류철에서 [긴급 격리 명령서]를 발견했다.' },
        { speaker: null, text: '"B-07 누출로 본교 전 구역 정문 원격 봉쇄. 21일차 05:00 옥상 항공 구조 예정." 그리고 서류 뒷면에 급히 휘갈겨 쓴 숫자가 보였다.' },
        { speaker: null, text: '— [옥상 착륙장 철문 해제 코드: 0304] — 방송실 녹음에서 끊겼던 바로 그 숫자다!' }
      ],
      choices: [
        {
          text: '서류와 코드 [0304]를 챙기고, 비상 캐비닛까지 뒤져 물자를 확보한다',
          effects: { clue: 'principal_memo', supplies: 2, materials: { battery: 1 }, noise: 24 },
          reply: { speaker: null, text: '캐비닛 문이 삐걱거렸지만 코드와 물자 모두 챙겨 빠져나왔다!' }
        },
        {
          text: '코드 [0304]만 메모하고 서류를 챙긴 뒤 최대한 조용히 빠져나온다',
          effects: { clue: 'principal_memo', supplies: 1, noise: 10 },
          reply: { speaker: null, text: '모든 퍼즐이 맞춰졌다! 들키지 않고 깔끔하게 교장실을 빠져나왔다.' }
        }
      ],
      onEnd: 'after_day_event'
    },
    science: {
      location: 'science',
      lines: [
        { speaker: null, text: '매캐한 약품 냄새가 남은 과학실. 깨진 비커 옆 실험대에 "B-07 노출체 청각 반응 기록" 파일이 펼쳐져 있다.' },
        { speaker: null, text: '"일반 소음에 강하게 유인되나, 19kHz 고주파 노출 시 5~8초간 운동 신경 일시 정지." 생존 돌파에 쓸 수 있는 결정적 약점이다!' }
      ],
      choices: [
        {
          text: '19kHz 기록과 선반 안쪽 응급 소독 약품까지 싹 챙긴다',
          effects: { materials: { med: 2 }, clue: 'virus_log', noise: 22 },
          reply: { speaker: null, text: '유리 조각이 발밑에서 바스락거렸지만 약품과 관찰 일지를 모두 챙겨 나왔다.' }
        },
        {
          text: '유리 조각을 피해 관찰 일지와 약품 하나만 조용히 집어 나온다',
          effects: { materials: { med: 1 }, clue: 'virus_log', noise: 10 },
          reply: { speaker: null, text: '소리를 거의 내지 않고 핵심 데이터를 확보했다.' }
        }
      ],
      onEnd: 'after_day_event'
    },
    greenhouse: {
      location: 'greenhouse',
      lines: [
        { speaker: null, text: '옥상 한쪽 유리 온실. 여기서 옥상 착륙장 철문 위치와 주변 감염자 동선을 미리 정찰하고, 빗물 집수통 식수를 확인했다.' },
        { speaker: null, text: '착륙장 진입로가 한눈에 들어온다. 잠시 햇빛을 쬐며 깊게 숨을 들이마셨다. (잠깐이지만 "나가면 떡볶이에 순대 찍어 먹어야지" 같은 평범한 생각이 스쳐 지나갔다.)' }
      ],
      choices: [
        {
          text: '옥상 착륙장 동선을 꼼꼼히 기록하고 숨을 고른 뒤 복귀한다',
          effects: { mental: 14, noise: -12, flag: 'scouted_rooftop', materials: { food: 1 } },
          reply: { speaker: null, text: '21일차 탈출 때 헤매지 않을 동선을 완벽히 익혔다. 머리도 한결 맑아졌다.' }
        },
        {
          text: '정찰은 대충 끝내고 햇볕 아래 10분만 더 앉아 마음을 진정시킨다',
          effects: { mental: 22, noise: -16, trust: { taehyun: -3 } },
          reply: { speaker: null, text: '긴장이 확 풀렸다. 다만 시간이 조금 지체돼서 상세 동선 기록은 놓쳤다.' }
        }
      ],
      onEnd: 'after_day_event'
    },
    music: {
      location: 'music',
      lines: [
        { speaker: null, text: '두꺼운 방음문이 닫힌 음악실. 바깥으로 소리가 새지 않아 음향 미끼의 고주파 출력을 안전하게 테스트할 수 있는 유일한 공간이다.' },
        { speaker: null, text: '앰프 케이블과 절연 테이프를 챙기다 우연히 구석의 어쿠스틱 기타 줄을 살짝 건드렸다. 팅— 맑은 음 하나가 울리자, 긴장했던 어깨가 딱 3초만큼 풀렸다.' }
      ],
      choices: [
        {
          text: '방음문을 꽉 닫고 19kHz 고주파 출력 테스트를 마친 뒤 케이블을 챙긴다',
          effects: { materials: { wire: 1, tape: 1 }, mental: 6, noise: 10, flag: 'tested_19khz' },
          reply: { speaker: null, text: '고주파 출력이 깔끔하게 잡혔다! 21일차 탈출 때 범규의 미끼 효율이 확실히 올라갈 거다.' }
        },
        {
          text: '혹시 방음이 새면 위험하니까 테스트는 생략하고 부품만 조용히 챙긴다',
          effects: { materials: { wire: 2, tape: 1 }, noise: -4 },
          reply: { speaker: null, text: '소음을 내지 않고 넉넉하게 부품을 챙겼다. 다만 실전 테스트는 해보지 못했다.' }
        }
      ],
      onEnd: 'after_day_event'
    },
    shed: {
      location: 'shed',
      lines: [
        { speaker: null, text: '운동장 구석 체육 창고. 정문 셔터로 이어지는 외부 배전함을 확인해 보니 역시 고장이 아니라 원격 차단기가 내려가 있었다.' },
        { speaker: null, text: '정문 탈출은 완전히 불가능하다는 확신을 얻었고, 대신 바리케이드 보강용 철제 파이프와 강력 테이프를 확보했다.' }
      ],
      choices: [
        {
          text: '셔터 차단 사실을 기록하고 철제 파이프와 테이프를 끝까지 챙겨 복귀한다',
          effects: { materials: { tape: 2 }, defense: 1, noise: 24, flag: 'checked_shutter' },
          reply: { speaker: null, text: '파이프가 살짝 부딪혔지만 방어용 자재를 확실히 챙겼다. 담벼락에 붙어 빠르게 복귀했다.' }
        },
        {
          text: '무거운 파이프는 두고 테이프만 챙겨 소리 없이 복귀한다',
          effects: { materials: { tape: 1 }, noise: 8, flag: 'checked_shutter' },
          reply: { speaker: null, text: '미련 없이 옥상 루트에 집중할 수 있게 됐다. 조용히 거점으로 돌아왔다.' }
        }
      ],
      onEnd: 'after_day_event'
    }
  },

  /* ===================== EVENING RADIO EVENTS (DAY 1~4) ===================== */
  radioEvents: {
    1: {
      location: 'base',
      timeOfDay: 'evening',
      radio: true,
      radioTag: 'CH.01 · 비상 무전',
      qteSeconds: 9,
      timeoutEffects: { mental: -12, defense: -1 },
      timeoutNext: 'radio_1_fail',
      lines: [
        { speaker: '수빈', char: 'soobin', expr: 'serious', text: '치지직— {name}, 들려? 방금 1층 비상구 쪽에서 셔터 두드리는 소리가 나. 2층으로 올라올 것 같은데 어떡할까?' }
      ],
      choices: [
        { text: '2-3반 문 앞 바리케이드부터 즉시 보강하자!', tag: '⏱ 긴급', qte: true, effects: { defense: 1, noise: 8, trust: { soobin: 6, taehyun: -3 } }, next: 'radio_1_ok' },
        { text: '불 다 끄고 소리 죽인 채 지나가길 기다리자!', tag: '⏱ 긴급', qte: true, effects: { noise: -15, trust: { taehyun: 6, yeonjun: -3 } }, next: 'radio_1_ok' },
        { text: '연준이랑 복도 끝 쪽에 빈 깡통 던져서 시선부터 돌릴까?', tag: '⏱ 긴급', qte: true, effects: { trust: { yeonjun: 5, soobin: -5 }, noise: 10, defense: 1 }, next: 'radio_1_ok' }
      ]
    },
    2: {
      location: 'base',
      timeOfDay: 'evening',
      radio: true,
      radioTag: 'CH.02 · 외부 신호 포착',
      qteSeconds: 9,
      timeoutEffects: { mental: -12 },
      timeoutNext: 'radio_2_fail',
      lines: [
        { speaker: '태현', char: 'taehyun', expr: 'serious', text: '치지직— 야, 방금 외부 구조대 주파수 잠깐 걸렸어! 잡음 너무 심한데 지금 당장 다이얼 맞춰서 고정해 줘!' }
      ],
      choices: [
        { text: '바로 주파수 튜닝 시작할게! 잡아봐!', tag: '📡 무전 튜닝', qte: true, effects: { trust: { taehyun: 6 } }, next: 'radio_2_ok' },
        { text: '잡음 소리 너무 커! 감염자 몰리기 전에 일단 줄이자!', tag: '⏱ 긴급', qte: true, effects: { noise: -10, trust: { taehyun: -8, soobin: -4 } }, next: 'radio_2_fail' }
      ]
    },
    3: {
      location: 'base',
      timeOfDay: 'evening',
      radio: true,
      radioTag: 'CH.03 · 복도 경보',
      qteSeconds: 8,
      timeoutEffects: { mental: -15, defense: -1 },
      timeoutNext: 'radio_3_fail',
      lines: [
        { speaker: '연준', char: 'yeonjun', expr: 'serious', text: '치지직— 야 큰일 났다! 서쪽 계단 쪽 방화문이 열렸어! 애들 몰려오기 전에 빨리 막아야 돼!' }
      ],
      choices: [
        { text: '비상 소화기로 시야 차단하고 방화문 다시 잠그자!', tag: '🎒 물자 -1', qte: true, requireSupplies: 1, effects: { supplies: -1, defense: 2, trust: { yeonjun: 8 } }, next: 'radio_3_ok' },
        { text: '범규 미끼로 반대쪽 복도로 유인하자!', tag: '⏱ 긴급', qte: true, effects: { trust: { beomgyu: 7, taehyun: -4 }, noise: 12 }, next: 'radio_3_ok' },
        { text: '방화문은 늦었어! 일단 2-3반으로 모여서 안쪽부터 막자!', tag: '⏱ 긴급', qte: true, effects: { defense: -1, mental: -5, trust: { yeonjun: -6, soobin: 4 } }, next: 'radio_3_fail' }
      ]
    },
    4: {
      location: 'base',
      timeOfDay: 'evening',
      radio: true,
      radioTag: 'CH.04 · 구조 일정 확정',
      qteSeconds: 8,
      timeoutEffects: { mental: -12 },
      timeoutNext: 'radio_4_fail',
      lines: [
        { speaker: '수빈', char: 'soobin', expr: 'shock', text: '치지직— 얘들아! 구조대 본부랑 연결됐어! 주파수만 한 번 더 고정하면 21일차 새벽 최종 착륙 신호를 확정할 수 있어!' }
      ],
      choices: [
        { text: '지금 바로 주파수 고정한다! 다들 조용히 해!', tag: '📡 무전 튜닝', qte: true, effects: { trust: { soobin: 8, hueningkai: 5 } }, next: 'radio_4_ok' },
        { text: '배터리가 간당간당해, 내일 낮에 다시 연결하는 게 안전하지 않을까?', tag: '⏱ 긴급', qte: true, effects: { materials: { battery: 1 }, trust: { soobin: -8, taehyun: -6 } }, next: 'radio_4_fail' }
      ]
    }
  },

  radioAfter: {
    radio_1_ok: {
      location: 'base', timeOfDay: 'evening',
      lines: [{ speaker: '수빈', char: 'soobin', expr: 'smile', text: '휴… 잘 막았어. 근데 밤이 되니까 복도 쪽이 심상치 않네. 다들 문 앞 방어 준비하자!' }],
      onEnd: 'start_night_defense'
    },
    radio_1_fail: {
      location: 'base', timeOfDay: 'evening', shake: true,
      lines: [{ speaker: '연준', char: 'yeonjun', expr: 'serious', text: '아 씨, 좀 늦었어! 복도 끝에서 뛰어온다! 다들 문 앞에 붙어!' }],
      onEnd: 'start_night_defense'
    },
    radio_2_ok: {
      location: 'broadcast', timeOfDay: 'evening',
      lines: [{ speaker: '태현', char: 'taehyun', expr: 'normal', text: '좋아, 내가 안테나 각도 잡을 테니까 네가 주파수 딱 맞춰.' }],
      triggerMinigame: 'radio', targetFreq: 94.5
    },
    radio_2_fail: {
      location: 'base', timeOfDay: 'evening',
      lines: [{ speaker: '태현', char: 'taehyun', expr: 'serious', text: '신호 놓쳤네… 어쩔 수 없어. 일단 오늘 밤 방어부터 버티자.' }],
      onEnd: 'start_night_defense'
    },
    radio_3_ok: {
      location: 'base', timeOfDay: 'evening',
      lines: [{ speaker: '연준', char: 'yeonjun', expr: 'smile', text: '나이스!! 타이밍 진짜 미쳤다. 근데 남은 놈들이 2-3반 쪽으로 몰린다, 방어전 준비해!' }],
      onEnd: 'start_night_defense'
    },
    radio_3_fail: {
      location: 'base', timeOfDay: 'evening', shake: true,
      lines: [{ speaker: '범규', char: 'beomgyu', expr: 'shock', text: '으악 방화문 뚫렸어!! 다들 바리케이드 꽉 잡아!!' }],
      onEnd: 'start_night_defense'
    },
    radio_4_ok: {
      location: 'broadcast', timeOfDay: 'evening',
      lines: [{ speaker: '수빈', char: 'soobin', expr: 'serious', text: '이번이 진짜 마지막 기회야. 집중해서 주파수 맞춰줘!' }],
      triggerMinigame: 'radio', targetFreq: 103.2
    },
    radio_4_fail: {
      location: 'base', timeOfDay: 'evening',
      lines: [{ speaker: '수빈', char: 'soobin', expr: 'serious', text: '잡음이 너무 심해서 끊겼어… 일단 오늘 밤부터 버티고 내일 다시 시도하자.' }],
      onEnd: 'start_night_defense'
    }
  },

  /* ===================== NIGHT WATCH EVENTS (5 MEMBERS x 2 — 자연스럽고 아리까리한 심야 대화) ===================== */
  nightWatchEvents: {
    soobin: [
      {
        location: 'rooftop', timeOfDay: 'night',
        lines: [
          { speaker: null, text: '방어전을 끝내고 올라온 옥상. 수빈이 난간에 기대어 어두운 학교 정문 쪽을 내려다보고 있었다.' },
          { speaker: '수빈', char: 'soobin', expr: 'normal', text: '야, 오늘 진짜 고생 많았다. 아까 바리케이드 밀릴 때 나 진짜 심장 멎는 줄 알았거든.' },
          { speaker: '수빈', char: 'soobin', expr: 'normal', text: '솔직히 내가 리더 역할 제대로 하고 있는 건지 모르겠어… 오늘 판단, 괜찮았던 거 맞지?' }
        ],
        choices: [
          {
            text: '"조금 망설인 순간도 있었지만 다들 무사하잖아. 다음엔 더 단호하게 밀어붙여."',
            effects: { affection: { soobin: -4 }, trust: { soobin: 6 }, mental: -2 },
            reply: { speaker: '수빈', char: 'soobin', expr: 'serious', text: '…맞아, 내 약점이긴 하지. 알았어, 내일은 더 확실하게 결정할게.' }
          },
          {
            text: '"모두 의견 맞추다 타이밍 놓칠 수도 있어. 네가 리더니까 결단 내려도 돼."',
            effects: { affection: { soobin: 9 }, trust: { soobin: -6 }, mental: -2 },
            reply: { speaker: '수빈', char: 'soobin', expr: 'serious', text: '…그렇지. 다 같이 맞추려다 늦어지는 것보단 빠르게 정하는 게 나을 때도 있겠네.' }
          },
          {
            text: '"네가 침착하게 중심 잡아줘서 버틴 거야. 내일도 같이 정리하자."',
            effects: { affection: { soobin: 9 }, trust: { soobin: 9 }, mental: 8 },
            reply: { speaker: '수빈', char: 'soobin', expr: 'smile', text: '휴… 너한테 그 말 들으니까 좀 놓인다. 내일도 잘 부탁해, {name}.' }
          }
        ],
        onEnd: 'advance_next_day'
      },
      {
        location: 'rooftop', timeOfDay: 'night',
        lines: [
          { speaker: '수빈', char: 'soobin', expr: 'normal', text: '어, 안 추워? 잠깐만, 나 겉옷 하나 더 있는데 덮고 있어.' },
          { speaker: '수빈', char: 'soobin', expr: 'blush', text: '원래 이런 상황에선 다들 예민해지기 쉬운데… 너랑 불침번 설 때가 하루 중에 제일 마음 편해.' }
        ],
        choices: [
          {
            text: '"겉옷은 네가 입어. 네가 감기 걸리면 무전 누가 쳐."',
            effects: { affection: { soobin: -4 }, trust: { soobin: 7 }, mental: 3 },
            reply: { speaker: '수빈', char: 'soobin', expr: 'normal', text: '에이 난 괜찮은데… 알았어, 그래도 추우면 바로 말해.' }
          },
          {
            text: '"고마워. 나도 수빈이랑 있으면 긴장이 좀 풀려. 조금만 더 같이 있자."',
            effects: { affection: { soobin: 11 }, trust: { soobin: 8 }, mental: 10 },
            reply: { speaker: '수빈', char: 'soobin', expr: 'blush', text: '응, 교대 시간까지 내가 옆에서 지켜볼게. 잠깐이라도 기대.' }
          },
          {
            text: '"밖은 바람 너무 차다… 잠깐 방송실에 내려가서 무전 상태만 보고 올까?"',
            effects: { affection: { soobin: 9 }, trust: { soobin: -7 }, mental: 4 },
            reply: { speaker: '수빈', char: 'soobin', expr: 'serious', text: '…그래, 방송실 무전기도 확인해 둘 겸 잠깐 내려갔다 오자.' }
          }
        ],
        onEnd: 'advance_next_day'
      },
      {
        location: 'rooftop', timeOfDay: 'night',
        lines: [
          { speaker: '수빈', char: 'soobin', expr: 'serious', text: '내일이면 진짜 탈출 전날이네. 헬기만 제시간에 오면 다 끝난다.' },
          { speaker: '수빈', char: 'soobin', expr: 'blush', text: '솔직히 네가 옆에서 안 흔들리고 버텨줘서 나도 끝까지 정신 붙잡고 있었어. 진짜 고마워.' }
        ],
        choices: [
          {
            text: '"나도 수빈이 믿고 버틴 거야. 내일 최종 점검까지 흔들리지 말고 가자."',
            effects: { affection: { soobin: 11 }, trust: { soobin: 10 }, mental: 10 },
            reply: { speaker: '수빈', char: 'soobin', expr: 'smile', text: '응! 절대 안 흔들릴게. 내일도 잘 부탁해.' }
          },
          {
            text: '"감사 인사는 헬기 안에서 하자. 지금은 밤공기 차니까 교대 시간만 체크하자."',
            effects: { affection: { soobin: -4 }, trust: { soobin: 7 }, mental: 3 },
            reply: { speaker: '수빈', char: 'soobin', expr: 'normal', text: 'ㅋㅋ 맞아, 아직 끝난 거 아니지. 교대 10분 남았다.' }
          }
        ],
        onEnd: 'advance_next_day'
      }
    ],
    yeonjun: [
      {
        location: 'rooftop', timeOfDay: 'night',
        lines: [
          { speaker: '연준', char: 'yeonjun', expr: 'smile', text: '후… 오늘 밤도 넘겼다. 야, 너 방금 방어할 때 진짜 멋있었어. 완전 베테랑 다 됐던데?' },
          { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '내일은 내가 좀 더 앞장서서 위험 구역 뚫어볼까 하는데, 어떻게 생각하냐?' }
        ],
        choices: [
          {
            text: '"내일은 위험 구역보다 태현이 계산대로 안전한 루트부터 정리하는 게 낫지 않아?"',
            effects: { affection: { yeonjun: -5 }, trust: { yeonjun: -4, taehyun: 4 }, mental: 4 },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '…뭐, 계산대로만 되면 좋지. 알았어, 내일은 좀 자제할게.' }
          },
          {
            text: '"좋아, 대신 혼자 가지 마. 네 등 뒤는 내가 딱 받쳐줄게."',
            effects: { affection: { yeonjun: 10 }, trust: { yeonjun: 9 }, mental: 8 },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'smile', text: '크… 역시 내 전우! 그 말 한마디면 백배 든든하지.' }
          },
          {
            text: '"네가 자꾸 앞장서다 다치면 어떡해. 내일은 내가 갈 테니까 넌 거점 지켜."',
            effects: { affection: { yeonjun: 9 }, trust: { yeonjun: -8 }, mental: -2 },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'serious', text: '…야, 걱정해 주는 건 알겠는데 날 뒤로 빼놓으려 하진 마.' }
          }
        ],
        onEnd: 'advance_next_day'
      },
      {
        location: 'rooftop', timeOfDay: 'night',
        lines: [
          { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '야, 너 졸리면 잠깐 기대서 눈 붙여. 내가 30분만 더 보고 깨워줄게.' },
          { speaker: '연준', char: 'yeonjun', expr: 'blush', text: '뭘 또 사양해. 네가 쓰러지면 나도 힘 빠져서 못 싸워.' }
        ],
        choices: [
          {
            text: '"아니야, 둘 다 깨어 있어야 안 뚫려. 나도 같이 망 볼게."',
            effects: { affection: { yeonjun: -5 }, trust: { yeonjun: 6 }, mental: -2 },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '…고집 진짜 세네. 알았어, 그럼 졸리면 바로 말해.' }
          },
          {
            text: '"그럼 딱 15분만 기댈게. 대신 다음엔 내가 불침번 더 서줄게."',
            effects: { affection: { yeonjun: 11 }, trust: { yeonjun: 9 }, mental: 10 },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'smile', text: '오케이 콜. 편하게 눈 감아, 내가 지켜줄게.' }
          },
          {
            text: '"알았어… 근데 혹시 이상한 소리 나면 혼자 나가지 말고 바로 깨워."',
            effects: { affection: { yeonjun: 10 }, trust: { yeonjun: 6 }, mental: 4 },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'serious', text: '…알았어, 절대 혼자 안 나갈게. 일단 눈 좀 붙여.' }
          }
        ],
        onEnd: 'advance_next_day'
      },
      {
        location: 'rooftop', timeOfDay: 'night',
        lines: [
          { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '야, 이제 진짜 얼마 안 남았다. 문 열면 바로 달릴 수 있게 신발 끈 다시 묶어뒀어?' },
          { speaker: '연준', char: 'yeonjun', expr: 'blush', text: '…나가면 나 제일 먼저 뭐 할지 정했어. 너랑 맛있는 거 먹으면서 푹 쉴 거야.' }
        ],
        choices: [
          {
            text: '"좋아! 대신 뛰다가 넘어지지 않게 내일 출발 전엔 스트레칭부터 같이 하자."',
            effects: { affection: { yeonjun: 11 }, trust: { yeonjun: 9 }, mental: 10 },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'smile', text: '오케이 콜! 완벽한 컨디션으로 나가자고.' }
          },
          {
            text: '"먹을 생각은 탈출하고 나서 해도 늦지 않아. 지금도 계단 쪽 경계 놓지 마."',
            effects: { affection: { yeonjun: -4 }, trust: { yeonjun: 7 }, defense: 1 },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '어우 무서워라ㅋㅋ 알았어, 딱 집중하고 있을게.' }
          }
        ],
        onEnd: 'advance_next_day'
      }
    ],
    beomgyu: [
      {
        location: 'rooftop', timeOfDay: 'night',
        lines: [
          { speaker: '범규', char: 'beomgyu', expr: 'smile', text: '와 밤하늘 별 진짜 많다! 학교 불 다 꺼지니까 오히려 별은 더 잘 보이네. 오히려 좋아!' },
          { speaker: '범규', char: 'beomgyu', expr: 'normal', text: '야, 근데 나 너무 실없는 소리만 하는 것 같지 않아? 애들 분위기 띄우려다 괜히 방해되는 건가 싶어서.' }
        ],
        choices: [
          {
            text: '"분위기 푸는 것도 좋은데, 수색할 때만 조금 더 조용히 가면 완벽할 거야."',
            effects: { affection: { beomgyu: -5 }, trust: { beomgyu: 4 }, noise: -6 },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'normal', text: '아… 그렇지, 내가 깜짝 놀라면 목소리가 좀 크긴 해. 내일은 조심할게!' }
          },
          {
            text: '"애들 눈치까지 다 보느라 힘 빼지 마. 그냥 나랑 있을 때만 편하게 있어."',
            effects: { affection: { beomgyu: 10 }, trust: { beomgyu: -8 }, mental: 4 },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'blush', text: '…야, 그렇게 말하면 나 진짜 너한테만 기대게 되잖아.' }
          },
          {
            text: '"무슨 소리야, 네가 웃겨줘서 애들 멘탈 안 무너진 거야. 작업할 땐 또 진지하잖아."',
            effects: { affection: { beomgyu: 10 }, trust: { beomgyu: 9 }, mental: 10 },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'smile', text: '진짜지?! 휴… 내일은 더 끝내주는 미끼 만들어 올게!' }
          }
        ],
        onEnd: 'advance_next_day'
      },
      {
        location: 'rooftop', timeOfDay: 'night',
        lines: [
          { speaker: '범규', char: 'beomgyu', expr: 'normal', text: '야 솔직히 아까 좀 무서웠지? 나도 다리 후들거렸어ㅋㅋ' },
          { speaker: '범규', char: 'beomgyu', expr: 'blush', text: '근데 이상하게 너랑 같이 옥상 올라오면 금방 괜찮아진다? 나중에 나가서도 밤 산책 같이 하자.' }
        ],
        choices: [
          {
            text: '"좋아, 나가면 무서운 거 하나도 없는 밤길 같이 걷자."',
            effects: { affection: { beomgyu: 11 }, trust: { beomgyu: 9 }, mental: 10 },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'smile', text: '약속했다! 그날만 기다리면서 끝까지 버틴다!' }
          },
          {
            text: '"산책 좋지. 그 전에 내일 1층 스피커 회로 한 번 더 체크해 둘까?"',
            effects: { affection: { beomgyu: -4 }, trust: { beomgyu: 7 }, defense: 1 },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'normal', text: 'ㅋㅋㅋ 너 진짜 태현이 다 됐네! 알았어, 내려가서 바로 볼게.' }
          },
          {
            text: '"근데 내일 진짜 1층으로 유인해야 하면… 혼자 가지 말고 안전선부터 맞춰서 움직이자."',
            effects: { affection: { beomgyu: 10 }, trust: { beomgyu: 7 }, mental: 4 },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'serious', text: '…응, 혼자 무리 안 할게. 꼭 다 같이 빠져나올 수 있게 맞춰볼게.' }
          }
        ],
        onEnd: 'advance_next_day'
      },
      {
        location: 'rooftop', timeOfDay: 'night',
        lines: [
          { speaker: '범규', char: 'beomgyu', expr: 'normal', text: '야, 21일차 탈출 때 쓸 19kHz 미끼 배터리는 따로 표시해 뒀어. 절대 방전 안 되게 품에 넣고 잘 거야.' },
          { speaker: '범규', char: 'beomgyu', expr: 'smile', text: '근데 진짜 내일 밤만 버티면 끝이네… 우리 진짜 잘 버텨냈다, 그치?' }
        ],
        choices: [
          {
            text: '"응, 범규 네가 장비랑 분위기 다 잡아준 덕분이야. 마지막까지 힘내자."',
            effects: { affection: { beomgyu: 11 }, trust: { beomgyu: 10 }, mental: 10 },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'blush', text: '헤헤… 그 말 들으니까 진짜 밤새 보초 서도 안 졸릴 듯!' }
          },
          {
            text: '"배터리 품에 넣고 자다 눌리지 않게 케이스에 넣어서 보관해."',
            effects: { affection: { beomgyu: -3 }, trust: { beomgyu: 7 }, defense: 1 },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'normal', text: '오 맞아, 눌리면 큰일 나지! 바로 케이스에 넣을게.' }
          }
        ],
        onEnd: 'advance_next_day'
      }
    ],
    taehyun: [
      {
        location: 'rooftop', timeOfDay: 'night',
        lines: [
          { speaker: '태현', char: 'taehyun', expr: 'normal', text: '오늘 방어전 데이터 보니까, 자정 넘어가면 감염자 활동량이 확 줄어들어. 내일 움직일 때 참고하자.' },
          { speaker: '태현', char: 'taehyun', expr: 'normal', text: '근데 아까 수색할 때 변수 좀 많았지? 내일 전략 어떻게 잡는 게 나을 것 같아?' }
        ],
        choices: [
          {
            text: '"계획도 중요하지만 내일은 현장 상황 보면서 유연하게 움직이는 게 낫지 않아?"',
            effects: { affection: { taehyun: -5 }, trust: { taehyun: -7 }, mental: 4 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'serious', text: '유연한 거랑 즉흥적인 건 달라. …일단 내일 아침에 상황 보고 다시 얘기하자.' }
          },
          {
            text: '"네 데이터대로 저소음 루트 위주로 좁히고, 핵심 단서부터 회수하자."',
            effects: { affection: { taehyun: 9 }, trust: { taehyun: 11 }, mental: 6 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'smile', text: '정확해. 너랑 얘기하면 진짜 군더더기가 없어서 좋다.' }
          },
          {
            text: '"혹시 작전 틀어질 때를 대비해서 우리 둘만 빠질 비상 루트도 하나 봐둘까?"',
            effects: { affection: { taehyun: 10 }, trust: { taehyun: -9 }, mental: -2 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'serious', text: '…솔직히 머릿속으로 이미 시뮬레이션 돌려봤어. 네가 원한다면 비상 플랜으로 빼둘게.' }
          }
        ],
        onEnd: 'advance_next_day'
      },
      {
        location: 'rooftop', timeOfDay: 'night',
        lines: [
          { speaker: '태현', char: 'taehyun', expr: 'normal', text: '손 차갑네. 핫팩 하나 남은 거 있는데 이거 들고 있어.' },
          { speaker: '태현', char: 'taehyun', expr: 'blush', text: '…난 안 추워. 네가 감기 걸리면 팀 전력 손실이잖아. 아, 그냥 솔직히 네가 아픈 거 싫어. 챙겨.' }
        ],
        choices: [
          {
            text: '"마지막 하나잖아. 지금은 버틸 만하니까 비상용으로 아껴두자."',
            effects: { affection: { taehyun: -6 }, trust: { taehyun: 5 }, supplies: 1 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'normal', text: '…그래, 합리적이네. 다시 주머니에 넣어둘게.' }
          },
          {
            text: '"고마워, 태현아. 반씩 나눠 쓰자, 너도 손 시려워 보여."',
            effects: { affection: { taehyun: 11 }, trust: { taehyun: 9 }, mental: 10 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'blush', text: '…고집 세네. 알았어, 잠깐만 같이 쥐고 있자.' }
          },
          {
            text: '"이렇게 챙겨줄 거면 내일은 무리한 수색 빼고 도서관 데이터부터 최종 정리할까?"',
            effects: { affection: { taehyun: 10 }, trust: { taehyun: -5 }, noise: -5 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'serious', text: '…그래, 무리해서 리스크 늘리는 것보단 데이터 정리하는 게 나을 수도 있겠네.' }
          }
        ],
        onEnd: 'advance_next_day'
      },
      {
        location: 'rooftop', timeOfDay: 'night',
        lines: [
          { speaker: '태현', char: 'taehyun', expr: 'normal', text: '지금까지 모은 단서랑 물자 소모율 계산해 보니까, 21일차 새벽까지 버틸 수 있는 최적치가 딱 나와.' },
          { speaker: '태현', char: 'taehyun', expr: 'blush', text: '근데 계산표에는 안 잡히는 변수가 하나 있긴 해… 네가 옆에 있으면 내가 평소보다 조금 더 욕심을 내게 되네.' }
        ],
        choices: [
          {
            text: '"좋은 쪽으로 작용하는 변수니까 걱정 마. 마지막 날까지 같이 계산 맞춰보자."',
            effects: { affection: { taehyun: 11 }, trust: { taehyun: 10 }, mental: 10 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'smile', text: '…그래, 너라는 변수는 언제든 환영이야.' }
          },
          {
            text: '"욕심내다 실수하면 안 되니까 내일도 원래 기준대로 냉정하게 체크해 줘."',
            effects: { affection: { taehyun: -4 }, trust: { taehyun: 8 }, mental: 2 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'normal', text: '알았어. 마지막까지 오차 없이 맞춰둘게.' }
          }
        ],
        onEnd: 'advance_next_day'
      }
    ],
    hueningkai: [
      {
        location: 'rooftop', timeOfDay: 'night',
        lines: [
          { speaker: '휴닝카이', char: 'hueningkai', expr: 'smile', text: '휴~ 오늘도 무사히 끝났다! 야 {name}, 아까 다친 데는 없지? 어디 봐봐.' },
          { speaker: '휴닝카이', char: 'hueningkai', expr: 'normal', text: '근데 내일은 좀 더 위험해질 것 같은데… 혹시 내가 놓친 보급품 있을까?' }
        ],
        choices: [
          {
            text: '"식량은 어느 정도 있으니까 내일은 방어용 테이프나 공구 위주로 챙겨볼까?"',
            effects: { affection: { hueningkai: -4 }, trust: { hueningkai: 6 }, defense: 1 },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'normal', text: '오, 맞네! 바리케이드가 제일 중요하니까 내일은 공구 쪽도 같이 볼게.' }
          },
          {
            text: '"약품 떨어지면 큰일이니까, 비상용 붕대랑 소독약은 네 가방에 따로 빼둬."',
            effects: { affection: { hueningkai: 9 }, trust: { hueningkai: -8 }, materials: { med: 1 } },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'serious', text: '…응, {name} 다치면 바로 쓸 수 있게 안쪽 주머니에 따로 챙겨둘게.' }
          },
          {
            text: '"너 덕분에 다들 버티고 있어. 내일은 나랑 같이 약품이랑 식수부터 챙기자."',
            effects: { affection: { hueningkai: 10 }, trust: { hueningkai: 9 }, mental: 10 },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'smile', text: '헤헤 다행이다! 내일도 같이 힘내자, {name}!' }
          }
        ],
        onEnd: 'advance_next_day'
      },
      {
        location: 'rooftop', timeOfDay: 'night',
        lines: [
          { speaker: '휴닝카이', char: 'hueningkai', expr: 'normal', text: '있잖아 {name}, 여기 종이별 하나 접어봤는데… 유치해도 받아줄래?' },
          { speaker: '휴닝카이', char: 'hueningkai', expr: 'blush', text: '좀비 사태 끝나고 다 같이 웃으면서 볼 수 있게 부적처럼 들고 있어 줘.' }
        ],
        choices: [
          {
            text: '"고마워. 근데 이런 건 네가 갖고 있어야 덜 무섭지 않아? 네가 챙겨."',
            effects: { affection: { hueningkai: -6 }, trust: { hueningkai: 3 }, mental: 2 },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'normal', text: '아… 난 진짜 안 무서운데. 그래도 네가 그렇게 말하면 일단 내가 들고 있을게.' }
          },
          {
            text: '"전혀 안 유치해. 꼭 주머니에 넣고 끝까지 같이 살아나가자."',
            effects: { affection: { hueningkai: 12 }, trust: { hueningkai: 9 }, mental: 12 },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'smile', text: '헤헤 고마워! 나도 끝까지 네 옆에 있을게!' }
          },
          {
            text: '"부적 고마워. 무슨 일 생겨도 우리 서로 놓치지 말고 꼭 같이 나가자."',
            effects: { affection: { hueningkai: 11 }, trust: { hueningkai: 8 }, mental: 8 },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'serious', text: '응!! 절대 안 놓칠 거야. 무조건 다 같이 살아나가자.' }
          }
        ],
        onEnd: 'advance_next_day'
      },
      {
        location: 'rooftop', timeOfDay: 'night',
        lines: [
          { speaker: '휴닝카이', char: 'hueningkai', expr: 'normal', text: '야, 이제 곧 21일차야… 솔직히 조금 떨리긴 하는데, 다 같이 있으니까 괜찮을 것 같아.' },
          { speaker: '휴닝카이', char: 'hueningkai', expr: 'smile', text: '혹시 내일 뛸 때 신발 끈 풀릴까 봐 이중 매듭으로 묶어뒀어. {name}도 지금 확인해 봐!' }
        ],
        choices: [
          {
            text: '"오 디테일 미쳤다! 나도 지금 바로 이중 매듭으로 묶어둘게."',
            effects: { affection: { hueningkai: 11 }, trust: { hueningkai: 9 }, mental: 10 },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'smile', text: '좋아! 이제 내일 무슨 일이 있어도 안 넘어지고 뛸 수 있겠네!' }
          },
          {
            text: '"잘했네. 구급약 가방 지퍼도 꽉 잠갔는지 한 번만 더 확인해 보자."',
            effects: { affection: { hueningkai: -3 }, trust: { hueningkai: 8 }, defense: 1 },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'normal', text: '어! 방금 확인했는데 딱 잠겨 있어. 준비 끝!' }
          }
        ],
        onEnd: 'advance_next_day'
      }
    ]
  },

  /* ===================== TXT-LINK INTERACTIVE MESSENGER (자연스러운 A vs B 생존 우선순위) ===================== */
  messengerChats: [
    {
      id: 'chat_day1_group',
      day: 1,
      title: '2-3반 생존 단톡방',
      messages: [
        { sender: 'soobin', text: '다들 각자 구역 무사히 도착했어? 생존 신고 한 번씩 해줘.' },
        { sender: 'beomgyu', text: '기술실 도착!! 아 근데 여기 드라이버 찾다가 거미 나와서 소리 지를 뻔함. 나 만약 쓰러지면 내 미끼 주워서 뒤를 이어줘…' },
        { sender: 'taehyun', text: '형 진짜 소리 지르면 다 끝장나요. 나 원래 무서운 거 제일 싫어해서 입구 컷 감인데 어쩌다 겁쟁이 5인방이 실전 생존을 하고 있냐;' },
        { sender: 'yeonjun', text: '체육관 이상 무. 야 우리 "투모로우바이투게더"잖아, 혼자 다니지 말고 뭉쳐 다니자. {name}도 소음 게이지 잘 보고 다녀!' }
      ],
      replies: [
        {
          text: '범규야 거미보다 소음이 더 무서워ㅋㅋ 다들 최대한 조용히만 움직이자.',
          effects: { affection: { beomgyu: -3 }, trust: { taehyun: 6, soobin: 4 }, noise: -4 },
          botReply: { sender: 'beomgyu', text: '야 알았다고!! 입 꾹 닫고 작업만 한다!!' }
        },
        {
          text: '나도 이상 무! 단서랑 부품 보이면 바로바로 단톡에 공유하자.',
          effects: { trust: { soobin: 5, yeonjun: 4, beomgyu: 4, taehyun: 4, hueningkai: 4 } },
          botReply: { sender: 'hueningkai', text: '오케이!! 파이팅!! 다들 몸 조심해~' }
        },
        {
          text: '다 같이 움직이면 소리 커질 수도 있어. 일단 각자 맡은 구역부터 깔끔하게 털자.',
          effects: { trust: { taehyun: 5, yeonjun: -5, hueningkai: -4 }, noise: -6 },
          botReply: { sender: 'yeonjun', text: '뭐 그게 빠르긴 하겠지. 그래도 위험하면 바로 무전 쳐라.' }
        }
      ]
    },
    {
      id: 'chat_day2_group',
      day: 5,
      title: '식량 & 단서 점검방',
      messages: [
        { sender: 'hueningkai', text: '얘들아 나 초코바만 3개째 먹으니까 이제 치킨이랑 떡볶이 환각 보여…' },
        { sender: 'yeonjun', text: '야 나도ㅋㅋ 나가자마자 다 같이 떡볶이 시켜 먹자. 근데 일단 급식실에 통조림 남아 있을까?' },
        { sender: 'taehyun', text: '급식실 갈 거면 소음 관리 확실히 해. 그리고 교장실·보일러실에 분명 탈출 단서 있을 거니까 거기도 꼭 확인해야 돼.' }
      ],
      replies: [
        {
          text: '급식실은 소음 리스크 크니까 일단 교장실·보일러실 단서부터 확인하는 게 어때?',
          effects: { affection: { hueningkai: -4, yeonjun: -4 }, trust: { taehyun: 7, soobin: 4 } },
          botReply: { sender: 'taehyun', text: '동의해. 탈출 루트 확보가 최우선이니까 거기부터 털자.' }
        },
        {
          text: '일단 기술실 크래프팅으로 방어 키트랑 미끼부터 만들고 움직이는 게 안전할 듯.',
          effects: { trust: { beomgyu: 7, soobin: 5, yeonjun: -3 } },
          botReply: { sender: 'beomgyu', text: '오 역시! 준비 제대로 하고 가야 안 뚫리지!' }
        },
        {
          text: '당 떨어지면 못 뛰어ㅋㅋ 급식실 식량부터 챙기고 단서도 같이 훑어볼게!',
          effects: { affection: { hueningkai: 6, yeonjun: 5 }, trust: { taehyun: -4 } },
          botReply: { sender: 'hueningkai', text: '우와 진짜?! 조심히 다녀와 {name}!! 다치면 안 돼!!' }
        }
      ]
    },
    {
      id: 'chat_day3_dm',
      day: 9,
      title: '심야 1:1 톡',
      dynamicTopMember: true,
      messages: [
        { sender: 'TOP', text: '{name}, 아직 안 자지? 아까 낮에 좀 위험해 보였는데 진짜 괜찮은 거 맞지?' },
        { sender: 'TOP', text: '단서 맞추고 돌아다니느라 제일 많이 고생하는 거 다 알아. 힘들면 나한테는 그냥 말해.' }
      ],
      replies: [
        {
          text: '괜찮아. 나보다 너도 오늘 엄청 뛰어다녔잖아, 오늘은 일찍 눈 붙여.',
          effects: { topAffection: -3, topTrust: 7, mental: 4 },
          botReply: { sender: 'TOP', text: '에이, 내 걱정 말고 너부터 좀 쉬어. 어쨌든 내일 보자!' }
        },
        {
          text: '솔직히 좀 무섭긴 한데, 네가 이렇게 챙겨주니까 버틸 만해. 고마워.',
          effects: { topAffection: 9, topTrust: 8, mental: 8 },
          botReply: { sender: 'TOP', text: '다행이다… 내일도 내가 옆에서 잘 봐줄게. 오늘은 푹 자, {name}.' }
        },
        {
          text: '사실 애들 의견 자꾸 갈려서 좀 불안해. 마지막엔 너랑 내 판단만 믿고 가도 될까?',
          effects: { topAffection: 10, topTrust: -9 },
          botReply: { sender: 'TOP', text: '…응, 네가 그렇게 말하면 나도 마음이 편해. 내가 끝까지 책임질게.' }
        }
      ]
    },
    {
      id: 'chat_day5_dm',
      day: 16,
      title: 'WEEK 3 · 최종 점검 톡',
      dynamicTopMember: true,
      messages: [
        { sender: 'TOP', text: '야, 이제 마지막 주야. 조금만 더 버티면 21일차 새벽 5시 옥상 구조야.' },
        { sender: 'TOP', text: '오늘 낮 탐색 끝나고 나랑 둘이서 최종 탈출 동선 점검하자. 절대 혼자 무리하지 말고.' }
      ],
      replies: [
        {
          text: '둘이 따로 움직이다가 타이밍 엇갈리면 어떡해? 단톡방에서 다 같이 맞춰보는 게 낫지 않아?',
          effects: { topAffection: -7, topTrust: 6 },
          botReply: { sender: 'TOP', text: '…그래, 그게 안전하긴 하지. 알았어, 이따 거점에서 같이 보자.' }
        },
        {
          text: '좋아! 남은 단서 챙겨서 이따 바로 갈게. 같이 최종 점검하자.',
          effects: { topAffection: 9, topTrust: 10 },
          botReply: { sender: 'TOP', text: '오케이, 기다리고 있을게. 조심히 와!' }
        },
        {
          text: '솔직히 21일차에 옥상 문 앞이 제일 위험할 것 같아… 안전 확보될 때까지 잠시 대기하는 건 어떨까?',
          effects: { topAffection: 9, topTrust: -8, mental: -4 },
          botReply: { sender: 'TOP', text: '…너무 위험해 보이면 타이밍을 좀 더 재볼게. 일단 이따 만나서 얘기하자.' }
        }
      ]
    }
  ],

  /* ===================== SURVIVAL PRIORITY CLASH EVENTS (A vs B 딜레마) ===================== */
  triangleEvents: [
    {
      id: 'tri_soobin_yeonjun',
      pair: ['soobin', 'yeonjun'],
      minAffection: 22,
      location: 'base',
      lines: [
        { speaker: null, text: '2-3반 거점 앞. 내일 수색 우선순위를 두고 수빈과 연준의 의견이 정면으로 부딪혔다.' },
        { speaker: '연준', char: 'yeonjun', expr: 'serious', text: '야 수빈아, 보일러실 마스터키가 있어야 계단 뚫잖아. 내가 {name} 데리고 빠르게 갔다 올게.' },
        { speaker: '수빈', char: 'soobin', expr: 'serious', text: '형, 보일러실 소음 터지면 바로 갇혀. {name}을 왜 위험한 데로 데려가? 방송실에서 구조 주파수부터 확실히 잡는 게 먼저야.' },
        { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '주파수 잡아도 옥상 가는 문 못 열면 끝장이야. {name}, 넌 어떻게 생각하냐?' }
      ],
      choices: [
        {
          text: '"연준이 말대로 탈출 열쇠가 급해. 내가 연준이랑 빠르게 다녀올게."',
          effects: { affection: { yeonjun: 10, soobin: -7 }, trust: { yeonjun: 8, soobin: -6 }, noise: 6 },
          reply: { speaker: '연준', char: 'yeonjun', expr: 'smile', text: '오케이! 수빈아 걱정 마, 내가 털끝 하나 안 다치게 데려올게.' }
        },
        {
          text: '"수빈이 말이 맞아. 일단 구조 시간과 정보부터 확실히 잡는 게 먼저야."',
          effects: { affection: { soobin: 10, yeonjun: -7 }, trust: { soobin: 8, yeonjun: -6 } },
          reply: { speaker: '수빈', char: 'soobin', expr: 'smile', text: '고마워, {name}. 형도 너무 화내지 마, 다 같이 살자고 하는 거잖아.' }
        },
        {
          text: '"둘 다 필수니까 시간 쪼개서 반씩 나눠 가자. 체력 좀 들겠지만 그게 맞아."',
          effects: { trust: { soobin: 4, yeonjun: 4 }, affection: { soobin: -3, yeonjun: -3 }, mental: -6 },
          reply: { speaker: '수빈', char: 'soobin', expr: 'normal', text: '…그래, {name} 말대로 반씩 나눠서 움직이자.' }
        }
      ]
    },
    {
      id: 'tri_beomgyu_taehyun',
      pair: ['beomgyu', 'taehyun'],
      minAffection: 22,
      location: 'base',
      lines: [
        { speaker: null, text: '남은 배터리를 어디에 쓸지 두고 범규와 태현이 팽팽하게 맞섰다.' },
        { speaker: '태현', char: 'taehyun', expr: 'serious', text: '형, 배터리 지금 딱 두 개 남았는데 그걸 미끼에 다 쓰면 무전기는 뭘로 돌려요? 우선순위를 따져야죠.' },
        { speaker: '범규', char: 'beomgyu', expr: 'serious', text: '야 태현아! 당장 21일차에 3층 복도 뚫을 19kHz 미끼가 안 터지면 옥상까지 가지도 못해! {name}도 어제 얼마나 위험했는지 봤잖아!' },
        { speaker: '태현', char: 'taehyun', expr: 'normal', text: '나도 {name} 안 다치게 하려고 하는 소리예요. {name}, 네가 결정해. 어느 쪽에 쓸래?' }
      ],
      choices: [
        {
          text: '"구조대랑 교신이 끊기면 헬기가 안 와. 태현이 말대로 무전기에 아껴두자."',
          effects: { affection: { taehyun: 10, beomgyu: -7 }, trust: { taehyun: 8, beomgyu: -6 } },
          reply: { speaker: '태현', char: 'taehyun', expr: 'smile', text: '현명한 선택이야. 대신 바리케이드는 내가 수동으로 더 보강해 둘게.' }
        },
        {
          text: '"복도 돌파가 제일 위험해. 범규 미끼 출력에 우선 배정하자."',
          effects: { affection: { beomgyu: 10, taehyun: -7 }, trust: { beomgyu: 8, taehyun: -7 }, defense: 1 },
          reply: { speaker: '범규', char: 'beomgyu', expr: 'smile', text: '그치!! 역시 {name}은 내 편이네. 21일차 때 내가 길 완벽하게 열어줄게!' }
        },
        {
          text: '"배터리 하나씩 나눠 써. 모자라면 내가 보일러실 한 번 더 털어올게."',
          effects: { trust: { beomgyu: 4, taehyun: 4 }, mental: -8, noise: 8 },
          reply: { speaker: '태현', char: 'taehyun', expr: 'normal', text: '…리스크가 크지만 절충안은 되네. 무리하지 말고 다녀와.' }
        }
      ]
    },
    {
      id: 'tri_yeonjun_hueningkai',
      pair: ['yeonjun', 'hueningkai'],
      minAffection: 22,
      location: 'infirmary',
      lines: [
        { speaker: '휴닝카이', char: 'hueningkai', expr: 'serious', text: '연준이 형, {name} 아까 살짝 어지럽다고 했단 말이에요. 오늘은 보건실에서 좀 쉬게 해줘야 돼요!' },
        { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '야 나도 쉬게 해주고 싶지! 근데 지금 밖에서 정찰 돌 사람이 모자라는데… 어, {name} 너 진짜 컨디션 안 좋아?' }
      ],
      choices: [
        {
          text: '"솔직히 좀 피곤하긴 해… 카이 말대로 잠깐만 쉬었다 갈게."',
          effects: { affection: { hueningkai: 10, yeonjun: -6 }, trust: { hueningkai: 8, yeonjun: -5 }, mental: 12 },
          reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'smile', text: '거봐요 형! {name}, 여기 누워 있어. 내가 시원한 물 떠다 줄게!' }
        },
        {
          text: '"괜찮아, 물 한 잔 마시면 돼. 연준이랑 정찰 갔다 올게."',
          effects: { affection: { yeonjun: 10, hueningkai: -6 }, trust: { yeonjun: 8, hueningkai: -6 }, mental: -6, supplies: 1 },
          reply: { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '알았어, 대신 조금이라도 힘들면 바로 돌아오는 거다? 카이야 미안, 금방 데려올게.' }
        },
        {
          text: '"잠깐 물만 마시고 정찰은 내가 근처만 짧게 돌고 올게. 둘 다 걱정 마."',
          effects: { affection: { yeonjun: -3, hueningkai: -3 }, trust: { yeonjun: 4, hueningkai: 4 }, mental: -3 },
          reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'normal', text: '…알았어, 대신 조금이라도 어지러우면 바로 돌아와야 해!' }
        }
      ]
    }
  ],

  /* ===================== ACT 2: PERSONAL ROUTES (DAY 5 & DAY 6 — 1차 복선 회수 + 최종 분기) ===================== */
  routeTransitions: {},

  personalRoutes: {
    soobin: {
      day5: {
        location: 'broadcast', timeOfDay: 'evening',
        lines: [
          { speaker: null, text: 'WEEK 2 · DAY 9 저녁. 학교 전체에 정전이 찾아왔다. 비상등만 켜진 방송실에 수빈과 단둘이 남았다.' },
          { speaker: '수빈', char: 'soobin', expr: 'serious', text: '큰일이다… 예비 발전기가 완전히 멈췄어. 이러면 21일차 새벽 구조대랑 최종 교신을 못 해.' },
          { speaker: '수빈', char: 'soobin', expr: 'shock', ifClue: 'boiler_key', text: '잠깐, {name}! 너 아까 보일러실 발전기 마스터키 챙겨뒀었지?! 그거 있으면 지하 차단기 바로 복구할 수 있어!' },
          { speaker: '수빈', char: 'soobin', expr: 'normal', ifNotClue: 'boiler_key', text: '보일러실 열쇠가 없으니까 내가 내려가서 보조 배터리라도 뜯어올게. 넌 여기 문 잠그고 기다려.' }
        ],
        choices: [
          {
            text: '"보일러실 마스터키 여기 있어! 둘이 같이 내려가서 3분 안에 발전기 복구하자."',
            tag: '🔍 복선 회수 (마스터키)',
            requireClue: 'boiler_key',
            payoffToast: '지하 발전기 마스터키로 정전 완벽 복구!',
            effects: { trust: { soobin: 15 }, affection: { soobin: 10 }, defense: 1 },
            reply: { speaker: '수빈', char: 'soobin', expr: 'smile', text: '와… 진짜 너 미리 챙겨둔 거 신의 한 수다! 가자, 내 옆에 딱 붙어 있어!' }
          },
          {
            text: '"어두운 지하 내려갔다 다치면 끝이야. 무리하지 말고 방송실 안에서 밤 넘기자."',
            effects: { affection: { soobin: 12 }, trust: { soobin: -14 }, mental: -4 },
            reply: { speaker: '수빈', char: 'soobin', expr: 'serious', text: '…그래, 어차피 밖은 아무도 못 믿어. 문 걸어 잠글게, 아무 데도 가지 마.' }
          },
          {
            text: '"혼자 보내면 내가 불안해서 못 기다려. 같이 내려가서 처리하자."',
            effects: { trust: { soobin: 11 }, affection: { soobin: 9 }, noise: 8 },
            reply: { speaker: '수빈', char: 'soobin', expr: 'blush', text: '…진짜 고집 세네. 알았어, 대신 내 옆에서 한 발짝도 떨어지지 마. 같이 가자.' }
          }
        ],
        onEnd: 'start_night_defense'
      },
      day6: {
        location: 'rooftop', timeOfDay: 'evening',
        lines: [
          { speaker: null, text: 'WEEK 3 · DAY 20 탈출 전야. 옥상 철문 상태를 미리 확인하고 내려오는 길, 수빈이 걸음을 멈췄다.' },
          { speaker: '수빈', char: 'soobin', expr: 'normal', text: '야 {name}. 내일 새벽이면 진짜 끝이야. 우리 지금까지 진짜 잘 버텼다, 그치?' },
          { speaker: '수빈', char: 'soobin', expr: 'blush', text: '솔직히 처음엔 다 같이 살아나가는 것만 생각했는데… 어느 순간부터 네가 무사한지부터 제일 먼저 확인하게 되더라.' }
        ],
        choices: [
          {
            text: '"구조대가 진짜 올지 아직 반신반의해… 솔직히 네 옆에 있는 게 더 안심돼."',
            effects: { affection: { soobin: 12 }, trust: { soobin: -12 }, mental: -3 },
            reply: { speaker: '수빈', char: 'soobin', expr: 'serious', text: '…그렇게 말하지 마. 진짜 무전기 꺼버리고 싶어진단 말이야.' }
          },
          {
            text: '"아직 하루 남았으니까 긴장 풀지 말자. 그런 얘긴 살아나간 다음에 해."',
            effects: { affection: { soobin: -7 }, trust: { soobin: 7 }, mental: 2 },
            reply: { speaker: '수빈', char: 'soobin', expr: 'normal', text: '…맞지, 아직 하루 남았으니까. 내려가서 마지막 점검 하자.' }
          },
          {
            text: '"나도 그래. 내일 전원 무사히 헬기 타면, 그때 제대로 얘기하자."',
            effects: { affection: { soobin: 12 }, trust: { soobin: 10 }, mental: 10 },
            reply: { speaker: '수빈', char: 'soobin', expr: 'smile', text: '응, 약속했다. 오늘은 마지막 밤이니까 끝까지 버티자.' }
          }
        ],
        onEnd: 'start_night_defense'
      }
    },

    yeonjun: {
      day5: {
        location: 'gym', timeOfDay: 'evening',
        lines: [
          { speaker: null, text: 'WEEK 2 · DAY 9 저녁. 옥상으로 이어지는 체육관 연결 통로에 감염자 서너 마리가 길을 막고 있다.' },
          { speaker: '연준', char: 'yeonjun', expr: 'smile', ifFlag: 'secured_gym_door', text: '다행히 전에 뒷문 묶어놔서 뒤쪽은 안전해. 이제 앞쪽 연결 통로만 뚫어놓으면 21일차 탈출 때 10분은 아껴.' },
          { speaker: '연준', char: 'yeonjun', expr: 'serious', text: '내가 배트로 시선 끌고 빗장 열 테니까, 넌 뒤에서 문 닫고 잠가줄 수 있어?' }
        ],
        choices: [
          {
            text: '"너무 위험해 보여. 네가 다치면 어떡하려고 그래, 오늘은 그냥 돌아가자."',
            effects: { affection: { yeonjun: 12 }, trust: { yeonjun: -12 }, mental: -3 },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'serious', text: '야, 누가 안 하면 결국 다 같이 갇혀. 넌 그냥 뒤에 빠져 있어, 내가 혼자 처리할게.' }
          },
          {
            text: '"네가 빗장 여는 동안 나는 먼저 계단 쪽 상황 보고 있을게."',
            effects: { affection: { yeonjun: -7 }, trust: { yeonjun: -9 } },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'serious', text: '…어, 그래. 안전하게 빠져 있어. 뒷정리는 내가 알아서 할게.' }
          },
          {
            text: '"좋아, 네 등 뒤는 내가 맡을게. 신호 주면 바로 움직인다!"',
            effects: { trust: { yeonjun: 13 }, affection: { yeonjun: 10 }, defense: 1 },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'smile', text: '크… 진짜 든든하다! 오케이, 셋 하면 간다! 하나, 둘, 셋!' }
          }
        ],
        onEnd: 'start_night_defense'
      },
      day6: {
        location: 'rooftop', timeOfDay: 'evening',
        lines: [
          { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '후… 통로 다 확보했고, 붕대도 새로 감았어. 이제 내일 새벽만 넘기면 진짜 끝이네.' },
          { speaker: '연준', char: 'yeonjun', expr: 'blush', text: '야 {name}. 나 원래 누구한테 의지하는 타입 아닌데, 이번 3주는 진짜 너한테 많이 기대고 버텼어.' }
        ],
        choices: [
          {
            text: '"서로 필요해서 도운 거지 뭘. 내일 실수 없이 빠져나가는 데만 집중하자."',
            effects: { affection: { yeonjun: -8 }, trust: { yeonjun: 6 } },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'normal', text: '…하, 진짜 쿨하시네. 알았다, 내일 새벽에 보자.' }
          },
          {
            text: '"나도 마찬가지야. 내일 무사히 나가면 네가 사주는 밥 꼭 먹을게."',
            effects: { affection: { yeonjun: 12 }, trust: { yeonjun: 10 }, mental: 10 },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'smile', text: '콜! 제일 비싼 걸로 쏜다. 무조건 같이 나가자.' }
          },
          {
            text: '"내일 문 앞 막히면… 넌 날 먼저 안으로 밀어 넣고 버틸 생각이지?"',
            effects: { affection: { yeonjun: 11 }, trust: { yeonjun: -12 }, mental: -4 },
            reply: { speaker: '연준', char: 'yeonjun', expr: 'serious', text: '…눈치 빠르네. 만약 둘 중 하나만 나갈 수 있으면, 당연히 너부터 보내야지.' }
          }
        ],
        onEnd: 'start_night_defense'
      }
    },

    beomgyu: {
      day5: {
        location: 'workshop', timeOfDay: 'evening',
        lines: [
          { speaker: null, text: 'WEEK 2 · DAY 9 저녁. 최종 탈출 때 감염자들을 1층으로 유인할 대형 음향 장치를 마무리하는 중이다.' },
          { speaker: '범규', char: 'beomgyu', expr: 'smile', ifFlag: 'tested_19khz', text: '아까 음악실에서 19kHz 테스트해 둔 덕분에 출력은 완벽해! 근데 원격 스위치가 고장 났어… 누군가 1층에서 직접 눌러야 돼.' },
          { speaker: '범규', char: 'beomgyu', expr: 'serious', ifNotFlag: 'tested_19khz', text: '야 큰일 났다, 원격 스위치가 고장 났어. 이러면 누군가 1층 스피커 옆에서 직접 타이머를 눌러야 되는데… 내가 뛰어갔다 올게.' }
        ],
        choices: [
          {
            text: '"1층은 너무 위험해. 장치 포기하고 그냥 조용히 옥상으로 가자."',
            effects: { affection: { beomgyu: 11 }, trust: { beomgyu: -12 } },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'serious', text: '…알았어. 근데 만약 내일 길 막히면, 그땐 나 말리지 마.' }
          },
          {
            text: '"잠깐, 기술실 와이어로 지연선 연장해 보자! 혼자 1층에 안 보내."',
            effects: { trust: { beomgyu: 14 }, affection: { beomgyu: 10 } },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'smile', text: '헐!! 야 그거 진짜 천재 아이디어네?! 맞다, 그렇게 하면 둘 다 안전하게 빠져나올 수 있어!' }
          },
          {
            text: '"시간 없으니까 네가 빠르게 눌러주고 와. 내가 2층 계단에서 문 열고 대기할게."',
            effects: { affection: { beomgyu: -7 }, trust: { beomgyu: -9 }, mental: -4 },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'serious', text: '…알았어. 최대한 빨리 뛰어올라올 테니까 문 꼭 잡고 있어.' }
          }
        ],
        onEnd: 'start_night_defense'
      },
      day6: {
        location: 'rooftop', timeOfDay: 'evening',
        lines: [
          { speaker: '범규', char: 'beomgyu', expr: 'normal', text: '드디어 내일이네… 솔직히 지금 심장 터질 것 같거든? 근데 너 옆에 있으니까 좀 웃음이 나온다.' },
          { speaker: '범규', char: 'beomgyu', expr: 'blush', text: '야, 나 아까 카세트 B면에 아무도 모르게 녹음 하나 해뒀어. 내일 살아나가면 제일 먼저 너한테 들려줄게.' }
        ],
        choices: [
          {
            text: '"그럴 시간에 미끼 배터리나 한 번 더 체크해 두지 그랬어ㅋㅋ"',
            effects: { affection: { beomgyu: -6 }, trust: { beomgyu: 5 } },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'normal', text: '…이미 다 체크했어. 괜히 말했다, 들어가자.' }
          },
          {
            text: '"혹시 혼자 남을 생각 같은 거 하는 거 아니지? 내일 절대 무리하지 마."',
            effects: { affection: { beomgyu: 10 }, trust: { beomgyu: -11 }, mental: -3 },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'serious', text: '…에이 설마! 근데 만약 1층 스피커 켜야 하면… 일단 내일 봐.' }
          },
          {
            text: '"기대할게. 내일 헬기 안에서 같이 이어폰 나눠 끼고 듣자."',
            effects: { affection: { beomgyu: 12 }, trust: { beomgyu: 10 }, mental: 10 },
            reply: { speaker: '범규', char: 'beomgyu', expr: 'smile', text: '약속했다! 진짜 무조건 둘 다 살아서 듣는 거다!' }
          }
        ],
        onEnd: 'start_night_defense'
      }
    },

    taehyun: {
      day5: {
        location: 'library', timeOfDay: 'evening',
        lines: [
          { speaker: null, text: 'WEEK 2 · DAY 9 저녁. 태현이 최종 탈출 동선을 검산하던 중 갑자기 얼굴이 굳어졌다.' },
          { speaker: '태현', char: 'taehyun', expr: 'serious', text: '변수가 생겼어… 서쪽 비상계단 4층 셔터가 잠겨 있대. 옥상으로 가려면 3층 중앙 복도를 정면으로 돌파해야 돼.' },
          { speaker: '태현', char: 'taehyun', expr: 'smile', ifClue: 'boiler_key', text: '…잠깐. 우리 보일러실 마스터키 있잖아! 그럼 4층 셔터 따고 바로 올라갈 수 있어. 계산 끝났네!' }
        ],
        choices: [
          {
            text: '"보일러실 마스터키로 4층 셔터 열고 최단 루트로 돌파하자!"',
            tag: '🔍 복선 회수 (마스터키)',
            requireClue: 'boiler_key',
            payoffToast: '마스터키로 서쪽 비상계단 최단 루트 확보!',
            effects: { trust: { taehyun: 15 }, affection: { taehyun: 11 }, defense: 1 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'smile', text: '완벽해. 네가 미리 보일러실 털어둔 덕분에 생존 확률이 90% 넘게 뛰었어.' }
          },
          {
            text: '"3층 정면 돌파는 확률 너무 낮지 않아? 구조대가 내려올 때까지 도서관에서 버티는 게 나을 수도 있어."',
            effects: { affection: { taehyun: 12 }, trust: { taehyun: -14 }, mental: -3 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'serious', text: '…그래, 네가 위험해지는 것보단 차라리 여기 안전한 곳에 묶어두는 게 나을지도 모르겠네.' }
          },
          {
            text: '"괜찮아, 우리 그동안 모은 장비랑 팀워크 믿고 3층 돌파 작전 다시 짜자."',
            effects: { trust: { taehyun: 12 }, affection: { taehyun: 9 } },
            reply: { speaker: '태현', char: 'taehyun', expr: 'smile', text: '…맞아. 너랑 같이 움직이면 확률이 확 올라가네. 다시 짜보자.' }
          }
        ],
        onEnd: 'start_night_defense'
      },
      day6: {
        location: 'rooftop', timeOfDay: 'evening',
        lines: [
          { speaker: '태현', char: 'taehyun', expr: 'normal', text: '최종 동선 정리 끝났어. 내일 새벽 4시 30분에 출발하면 5시 정각에 옥상 도착이야.' },
          { speaker: '태현', char: 'taehyun', expr: 'blush', text: '있잖아 {name}. 내가 원래 확률 100% 아니면 확신 안 하는데… 너랑 같이 있으면 왠지 무조건 살아서 나갈 것 같아.' }
        ],
        choices: [
          {
            text: '"확률은 감정으로 올라가는 게 아니잖아. 방심하지 말고 장비나 한 번 더 보자."',
            effects: { affection: { taehyun: -7 }, trust: { taehyun: 6 } },
            reply: { speaker: '태현', char: 'taehyun', expr: 'normal', text: '…맞는 말이네. 나답지 않게 감상적이었어. 내려가자.' }
          },
          {
            text: '"네 계산이랑 우리 팀워크면 100%지. 내일 끝까지 나란히 뛰자."',
            effects: { affection: { taehyun: 12 }, trust: { taehyun: 10 }, mental: 10 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'smile', text: '오케이, 변수 제로로 만든다. 내일 꼭 붙어 있어.' }
          },
          {
            text: '"솔직히 조금 떨려… 내일 내가 멈칫하면 네가 내 손 꼭 잡고 끌어줘."',
            effects: { affection: { taehyun: 11 }, trust: { taehyun: -12 }, mental: -3 },
            reply: { speaker: '태현', char: 'taehyun', expr: 'serious', text: '…알았어. 네가 어디로도 못 벗어나게 내 시야 안에 딱 붙잡아둘게.' }
          }
        ],
        onEnd: 'start_night_defense'
      }
    },

    hueningkai: {
      day5: {
        location: 'infirmary', timeOfDay: 'evening',
        lines: [
          { speaker: null, text: 'WEEK 2 · DAY 9 저녁. 마지막 보급을 정리하던 중, 복도 쪽에서 유리창이 깨지는 소리가 울렸다.' },
          { speaker: '휴닝카이', char: 'hueningkai', expr: 'serious', text: '{name}, 잠깐 내 뒤에 있어! 내가 저쪽 문 잠그고 올게. B-07 앰플이랑 약품 가방만 꼭 챙기고 있어!' }
        ],
        choices: [
          {
            text: '"문 잠그다 물릴 수도 있어! 일단 가방 두고 캐비닛 뒤에 숨어서 지나가길 기다리자!"',
            effects: { affection: { hueningkai: 12 }, trust: { hueningkai: -13 }, supplies: -1 },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'serious', text: '…응, 네가 제일 중요하니까. 일단 안 들키게 내 손 꼭 잡고 있어.' }
          },
          {
            text: '"같이 막아야 빨리 잠겨! 내가 반대쪽 문고리 잡을게!"',
            effects: { trust: { hueningkai: 13 }, affection: { hueningkai: 10 }, mental: 6 },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'smile', text: '후… 진짜 고마워! 역시 혼자보다 둘이 훨씬 빨라. 안 다쳤지, {name}?' }
          },
          {
            text: '"알았어! 내가 약품 가방 챙겨서 반대쪽 문으로 먼저 나가 있을게!"',
            effects: { affection: { hueningkai: -7 }, trust: { hueningkai: -9 } },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'serious', text: '…어, 그래! 넌 먼저 가, 내가 어떻게든 막아볼게…' }
          }
        ],
        onEnd: 'start_night_defense'
      },
      day6: {
        location: 'rooftop', timeOfDay: 'evening',
        lines: [
          { speaker: '휴닝카이', char: 'hueningkai', expr: 'smile', text: '드디어 마지막 밤이다! 야 {name}, 우리 진짜 대단하지 않아? 3주나 버텼어!' },
          { speaker: '휴닝카이', char: 'hueningkai', expr: 'blush', text: '내일 헬기 타면 제일 먼저 뭐 하고 싶어? 난… 아무 걱정 없이 너랑 같이 길거리 걸어보고 싶어.' }
        ],
        choices: [
          {
            text: '"아직 탈출한 거 아니야. 들떠 있다가 내일 실수하면 큰일 나니까 집중하자."',
            effects: { affection: { hueningkai: -7 }, trust: { hueningkai: 6 } },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'normal', text: '…알았어, 긴장 안 풀고 마지막까지 집중할게.' }
          },
          {
            text: '"나도! 내일 다 같이 무사히 나가서 맛있는 거 먹으러 가자."',
            effects: { affection: { hueningkai: 12 }, trust: { hueningkai: 10 }, mental: 10 },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'smile', text: '응!! 꼭 살아서 나가자, {name}!' }
          },
          {
            text: '"내일 무슨 일 생기면… 넌 절대 무리하지 마. 나랑 둘이 끝까지 붙어 있자."',
            effects: { affection: { hueningkai: 11 }, trust: { hueningkai: -12 }, mental: -3 },
            reply: { speaker: '휴닝카이', char: 'hueningkai', expr: 'serious', text: '…당연하지. {name}만 무사하면 난 진짜 괜찮아.' }
          }
        ],
        onEnd: 'start_night_defense'
      }
    }
  },

  /* ===================== ACT 3: DAY 7 FINALE — 5대 떡밥·복선 완벽 회수 시퀀스 ===================== */
  finale_start: {
    location: 'hallway',
    timeOfDay: 'morning',
    shake: true,
    lines: [
      { speaker: null, text: 'ACT 3 · DAY 21 새벽 04시 40분. 드디어 마지막 탈출 작전이 시작됐다. 3층 복도 끝에 감염자 무리가 벽처럼 늘어서 있다.' },
      { speaker: '연준', char: 'yeonjun', expr: 'serious', text: '다들 등 맞대고 90도씩 사주경계! 아무도 혼자 안 두고 투모로우바이투게더 전원 같이 나간다!' },
      { speaker: '태현', char: 'taehyun', expr: 'serious', ifClue: 'virus_log', text: '지금이야! 과학실 기록대로 19kHz 고주파 쏘면 쟤네 5초 이상 경직돼. 그 틈에 전원 통과한다!' },
      { speaker: '범규', char: 'beomgyu', expr: 'smile', ifFlag: 'tested_19khz', text: '음악실 방음문에서 출력 딱 맞춰놨지! 자, 19kHz 발사!!' },
      { speaker: '연준', char: 'yeonjun', expr: 'serious', ifNotClue: 'virus_log', text: '야, 약점 단서가 없어서 정면 돌파밖에 없어! 내가 앞에서 밀 테니까 무조건 내 뒤만 보고 뛰어!' }
    ],
    choices: [
      {
        text: '[19kHz 고주파 미끼 가동] 경직된 틈을 타 무피해로 3층 복도를 돌파한다!',
        tag: '🔍 복선 회수 (19kHz)',
        requireClue: 'virus_log',
        payoffToast: '19kHz 청각 경직 패턴 완벽 회수!',
        effects: { mental: 8, trust: { taehyun: 6, beomgyu: 6 } },
        next: 'finale_corridor'
      },
      {
        text: '[정면 돌파] 배트와 바리케이드로 밀어붙이며 계단으로 달린다!',
        effects: { mental: -10, defense: -1 },
        next: 'finale_corridor'
      }
    ]
  },

  finaleScenes: {
    finale_corridor: {
      location: 'hallway',
      timeOfDay: 'morning',
      shake: true,
      lines: [
        { speaker: null, text: '계단 모퉁이를 도는 순간, 쓰러져 있던 감염자 하나가 갑자기 팔을 뻗었다! 피할 틈도 없이 내 팔뚝 끝이 스쳐 빨간 줄이 그였다.' },
        { speaker: '연준', char: 'yeonjun', expr: 'shock', text: '야 {name}!! 방금 스쳤어?! 잠깐 멈춰 봐!!' },
        { speaker: '휴닝카이', char: 'hueningkai', expr: 'serious', ifClue: 'vaccine_ampoule', text: '비켜 봐요!! 나 보건실 냉장고에서 찾은 B-07 초기 억제 앰플 챙겨왔어요! 3분 안에 맞으면 감염 막을 수 있대요!' },
        { speaker: '휴닝카이', char: 'hueningkai', expr: 'shock', ifNotClue: 'vaccine_ampoule', text: '어떡해… 보건실 억제 앰플이 없는데… 일단 소독약으로 최대한 씻어내야 돼! 깊게 물린 건 아니니까 제발 버텨줘!' }
      ],
      choices: [
        {
          text: '[B-07 억제 앰플 투여] 휴닝카이가 보관해 둔 앰플을 즉시 주사한다!',
          tag: '🔍 복선 회수 (억제 앰플)',
          requireClue: 'vaccine_ampoule',
          payoffToast: 'B-07 초기 억제 앰플로 감염 위기 완벽 차단!',
          effects: { mental: 10, trust: { hueningkai: 8 } },
          next: 'finale_roof_door'
        },
        {
          text: '[응급 소독] 소독약으로 닦아내고 이를 악물며 옥상 계단으로 뛴다!',
          effects: { mental: -12 },
          next: 'finale_roof_door'
        }
      ]
    },

    finale_roof_door: {
      location: 'rooftop',
      timeOfDay: 'morning',
      lines: [
        { speaker: null, text: '새벽 04시 55분. 드디어 옥상 착륙장 철문 앞! 하지만 전자 잠금장치에 빨간 불이 들어와 있다. 뒤쪽 계단에서는 감염자 발소리가 쏟아져 올라온다.' },
        { speaker: '수빈', char: 'soobin', expr: 'serious', ifClue: 'principal_memo', text: '교장실 명령서 뒷면에 있던 숫자!! [0304]!! {name}, 빨리 눌러!!' },
        { speaker: '수빈', char: 'soobin', expr: 'shock', ifNotClue: 'principal_memo', text: '코드가 잠겨 있어! 방송실 녹음에서 끊겼던 그 비밀번호를 못 찾았잖아… 연준이 형, 배트로 경첩 뜯어야 돼!!' },
        { speaker: '태현', char: 'taehyun', expr: 'smile', ifFlag: 'scouted_rooftop', text: '온실에서 미리 봐둔 착륙장 위치 바로 왼쪽이야! 문 열리자마자 왼쪽으로 뛰어!' }
      ],
      choices: [
        {
          text: '[해제 코드 0304 입력] 전자 잠금을 즉시 풀고 옥상 착륙장으로 진입한다!',
          tag: '🔍 복선 회수 (코드 0304)',
          requireClue: 'principal_memo',
          payoffToast: '교장실 코드 0304로 옥상 철문 즉시 개방!',
          effects: { mental: 10, trust: { soobin: 6, yeonjun: 6 } },
          next: 'finale_truth'
        },
        {
          text: '[강제 개방] 연준·범규와 함께 철문 경첩을 억지로 뜯어내고 돌파한다!',
          effects: { mental: -10, defense: -1 },
          next: 'finale_truth'
        }
      ]
    },

    finale_truth: {
      location: 'rooftop',
      timeOfDay: 'morning',
      shake: true,
      lines: [
        { speaker: null, text: '쾅—! 옥상 문이 열리자마자 새벽 바람과 함께 강렬한 헬기 서치라이트가 여섯 명을 비췄다.' },
        { speaker: '수빈', char: 'soobin', expr: 'serious', ifClue: 'tape_recording', text: '방송실 B-07 녹음 테이프, 교장실 명령서 다 내 주머니에 있어. 나가자마자 우리가 겪은 일 전부 세상에 까발릴 거야.' },
        { speaker: '범규', char: 'beomgyu', expr: 'smile', text: '야 헬기 내려온다!! 우리 진짜 한 명도 안 놓치고 여기까지 올라왔어!!' },
        { speaker: '연준', char: 'yeonjun', expr: 'smile', text: '뒤돌아보지 마! 다들 고생했다 진짜!' },
        { speaker: '태현', char: 'taehyun', expr: 'smile', text: '생존 확률 100% 달성. 계산 끝났네.' },
        { speaker: '휴닝카이', char: 'hueningkai', expr: 'smile', text: '얘들아, 이제 진짜 나가는 거야!! {name}, 빨리 타!!' },
        { speaker: null, text: '거센 프로펠러 바람이 옥상을 휘감았다. 모든 의문과 위기를 정면으로 뚫고 나온 21일의 끝에서, 우리의 진짜 내일이 시작된다.' }
      ],
      onEnd: 'trigger_ending'
    }
  }
};
