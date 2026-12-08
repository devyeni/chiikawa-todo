(() => {
  const STORAGE_KEY = "study_hub_v8";
  const THEME_KEY = "study_hub_theme";

  const DATES = {
    p1Start: "2026-12-08",
    p1End: "2026-12-31",
    p2Start: "2027-01-01",
    p2End: "2027-01-10",
    fireStart: "2027-01-11",
    fireEnd: "2027-01-22",
    elecExam: "2027-01-23",
  };

  const TRACK_LABELS = {
    fire_mgr: "소방안전관리자",
    elec_craft: "전기기능사",
    elec_eng: "전기기사",
    fire_eng: "소방설비기사(전기)",
    beauty: "예뻐지기",
  };

  const CHARACTER_CONFIG = {
    fire_mgr: {
      name: "치이카와",
      title: "치이카와와 함께하는 소방안전관리자",
      cheers: [
        "으, 응…! 오늘도 조금씩 해보자…! ✨",
        "와아…! 하나씩 차곡차곡…! 🩷",
        "포기하지 말고 합격까지…! 으아~! 💪",
        "제초 5급처럼 열심히 할 수 있어…! 🌸",
      ],
      bottlePath:
        "M 84 26 L 116 26 L 116 42 C 124 28 148 30 148 48 C 148 58 140 65 134 68 C 160 82 174 108 174 140 C 174 184 144 206 100 206 C 56 206 26 184 26 140 C 26 108 40 82 66 68 C 60 65 52 58 52 48 C 52 30 76 28 84 42 Z",
      stepQuotes: [
        "으, 응…! 아직 0%지만 같이 시작해보자…! ✨",
        "우와… 10% 넘었어…! 첫 발걸음 성공! 🌱",
        "20% 채웠다…! 조금씩 익숙해지는 중… 🩷",
        "30%야…! 무섭지 않아, 할 수 있어…! 💪",
        "40%…! 반짝이 물약이 꽤 찼어… ✨",
        "50% 돌파!! 절반이나 해냈어…! 와아~! 🎉",
        "60%…! 포기 안 하길 정말 잘했어… 🌷",
        "70%야! 이제 합격이 조금씩 보여…! 👀",
        "80%!! 조금만 더 힘내자… 으아~! 🔥",
        "90%!! 거의 다 찼어! 마지막 스퍼트…! ✨",
        "100% 완성!! 와아아!! 합격 축하해!! 👑🩷",
      ],
    },
    elec_craft: {
      name: "하치와레",
      title: "하치와레와 함께하는 전기기능사",
      cheers: [
        "어떡하지~ 벌써 시작했어! 같이 힘내자 ♪",
        "오오! 공식이 쏙쏙 이해된다~ 그치?! 💙",
        "합격하고 맛있는 라멘 먹으러 가자! 🍜",
        "하나씩 정리하면 분명 합격할 수 있어! ✨",
      ],
      bottlePath:
        "M 84 26 L 116 26 L 116 44 L 148 22 L 154 68 C 168 86 174 112 174 140 C 174 184 144 206 100 206 C 56 206 26 184 26 140 C 26 112 32 86 46 68 L 52 22 L 84 44 Z",
      stepQuotes: [
        "좋아! 지금부터 전기기능사 같이 시작해 볼까? 💙",
        "10% 달성! 시작이 반이래~ 잘하고 있어! ♪",
        "20%야! 기초가 탄탄해지는 느낌인데?! ✨",
        "30% 돌파! 이 페이스 엄청 좋은걸?! ⚡",
        "40%까지 왔어! 물약 색깔 너무 예쁘다~ 🩵",
        "50%!! 벌써 절반이야! 잠깐 물 마시고 갈까? 💧",
        "60% 달성! 기출문제도 슬슬 자신감 붙겠는걸! 📖",
        "70%야! 어떡하지~ 진짜 합격할 것 같아!! ✨",
        "80% 돌파! 5급 우등생의 기운을 나눠줄게! 💙",
        "90%!! 진짜 코앞이야! 마지막까지 파이팅!! 🔥",
        "100% 완성!! 해냈어!! 진짜 너무 대단해!! 🎉💙",
      ],
    },
    elec_eng: {
      name: "우사기",
      title: "우사기와 함께하는 전기기사",
      cheers: [
        "야하!! 우라라라~!! ⚡",
        "하아? 이 정도쯤이야! 푸루야하~ 💛",
        "우라!! 제초 3급 실력 보여줘!! 🔥",
        "이야하하!! 기출문제 다 씹어먹어!! ✨",
      ],
      bottlePath:
        "M 84 26 L 116 26 L 116 48 C 122 14 142 12 144 36 C 146 54 138 68 132 74 C 158 86 174 112 174 142 C 174 184 144 206 100 206 C 56 206 26 184 26 142 C 26 112 42 86 68 74 C 62 68 54 54 56 36 C 58 12 78 14 84 48 Z",
      stepQuotes: [
        "하아? 아직 0%?! 야하! 얼른 시작해!! ⚡",
        "야하!! 10%!! 워밍업 완료!! 💛",
        "우라!! 20%!! 속도 더 올려!! 🚀",
        "푸루야하~ 30%!! 거침없이 간다!! ✨",
        "40%!! 하아? 벌써 여기까지?! ⚡",
        "50%!! 야하하!! 절반 찢었다!! 🔥",
        "60%!! 우라라라~ 멈추지 마!! 💛",
        "70%!! 3급 에이스의 감각이 온다!! ✨",
        "80%!! 이야하!! 거의 다 부쉈어!! ⚡",
        "90%!! 우라!! 마지막 한 방!! 💥",
        "100% 완성!! 야하하하!! 완벽 제패!! 👑💛",
      ],
    },
    fire_eng: {
      name: "랏코",
      title: "랏코와 함께하는 소방설비기사",
      cheers: [
        "강해지려면 매일의 수련이 중요하다. ⚔️",
        "좋아, 오늘 목표를 끝내고 파르페를 먹자! 🍓",
        "흔들리지 말고 차분히 정진해라. 💚",
        "기본기를 다진 자가 결국 승리한다. ✨",
      ],
      bottlePath:
        "M 84 26 L 116 26 L 116 48 C 154 56 174 92 174 136 C 174 184 144 206 100 206 C 56 206 26 184 26 136 C 26 92 46 56 84 48 Z",
      stepQuotes: [
        "수련의 시작이다. 첫 번째 목표부터 정복해라. ⚔️",
        "10% 달성. 좋은 시작이다. 흐름을 유지해라. 💚",
        "20% 돌파. 흔들리지 않는 집중력이 돋보인다. ✨",
        "30%다. 꾸준히 쌓이는 실력은 배신하지 않는다. 🛡️",
        "40%까지 왔군. 호흡을 가다듬고 계속 나아가라. 🌿",
        "50% 돌파! 절반의 고비를 넘었다. 훌륭하다! ⚔️",
        "60% 달성. 이제 고수의 반열에 다가가고 있다. 💚",
        "70%다. 끝까지 방심하지 말고 정진해라! 🔥",
        "80% 돌파! 정상까지 얼마 남지 않았다. ✨",
        "90%다! 마지막 관문만 넘으면 파르페가 기다린다! 🍓",
        "100% 완성! 완벽한 수련이었다. 합격을 확신한다! 👑💚",
      ],
    },
    beauty: {
      name: "모몽가",
      title: "모몽가와 함께하는 예뻐지기",
      cheers: [
        "나 귀엽지?! 오늘도 더 예뻐질 거야! 칭찬해 줘! 💜",
        "물 마시고 스트레칭해! 귀여운 척~ ✨",
        "봐봐, 내가 제일 예쁘지?! 얼른 루틴 채워! 💅",
        "예뻐지는 건 멈출 수 없어~ 빨리 칭찬해!! 🌸",
      ],
      bottlePath:
        "M 84 26 L 116 26 L 116 42 C 124 20 158 22 158 48 C 158 62 150 72 142 74 C 164 88 174 114 174 142 C 174 184 144 206 100 206 C 56 206 26 184 26 142 C 26 114 36 88 58 74 C 50 72 42 62 42 48 C 42 22 76 20 84 42 Z",
      stepQuotes: [
        "뭐야 아직 0%?! 빨리 예뻐지기 시작해!! 💜",
        "10%! 오~ 좀 귀여워지려고 하는데?! ✨",
        "20% 채웠어! 나처럼 귀엽게 관리 중이네~ 💅",
        "30%! 어때, 벌써 가벼워진 느낌이지?! 칭찬해 줘! 🌸",
        "40%야! 반짝반짝 연보라 물약 너무 예쁘다~! 💜",
        "50% 돌파!! 절반이나 했어! 나 대단하지?! ✨",
        "60%! 야식 참은 거 진짜 칭찬해 줘야 해!! 🥗",
        "70%! 거울 봐봐~ 점점 더 예뻐지고 있어!! 💖",
        "80% 돌파! 이대로만 하면 미모 폭발이야~ 🌟",
        "90%!! 거의 다 왔어! 마지막 루틴까지 완벽하게! 💜",
        "100% 완성!! 내가 세상에서 제일 예쁘지?! 축하해!! 👑💜",
      ],
    },
  };

  const RING_CIRCUMFERENCE = 2 * Math.PI * 94;

  function isSharedJanuaryDash(track) {
    return track === "elec_craft" || track === "fire_mgr";
  }

  function toLocalDateStr(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function getMondayOfWeek(offsetWeeks = 0) {
    const now = new Date();
    const day = now.getDay();
    const diffToMon = day === 0 ? -6 : 1 - day;
    return new Date(now.getFullYear(), now.getMonth(), now.getDate() + diffToMon + offsetWeeks * 7);
  }

  function getWeekInfo(offsetWeeks = 0) {
    const mon = getMondayOfWeek(offsetWeeks);
    const sun = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + 6);
    const key = toLocalDateStr(mon);
    const fmt = (d) => `${d.getMonth() + 1}.${String(d.getDate()).padStart(2, "0")}`;
    return { key, label: `${mon.getFullYear()}.${fmt(mon)} (월) ~ ${fmt(sun)} (일)` };
  }

  const THIS_WEEK_KEY = getWeekInfo(0).key;

  const DEFAULT_DATA = {
    firePassed: false,
    targets: {
      elec_eng: "",
      fire_eng: "",
    },
    beauty: {
      currentKg: "56.8",
      targetKg: "52.0",
      targetDate: "",
      waterCount: 0,
      waterDate: "",
      workoutGoal: 4,
      weightLogs: [
        { date: "2026-12-06", kg: 57.2 },
        { date: "2026-12-07", kg: 57.0 },
        { date: "2026-12-08", kg: 56.8 },
      ],
      meals: [
        {
          date: "2026-12-07",
          breakfast: { menu: "", kcal: 0 },
          lunch: { menu: "닭가슴살 샐러드 + 고구마 1개", kcal: 460 },
          dinner: { menu: "현미밥 반공기 + 두부구이", kcal: 420 },
          totalKcal: 880,
        },
        {
          date: "2026-12-08",
          breakfast: { menu: "", kcal: 0 },
          lunch: { menu: "연어 포케 (소스 반만)", kcal: 540 },
          dinner: { menu: "삶은 계란 2개 + 방울토마토", kcal: 210 },
          totalKcal: 750,
        },
      ],
      workouts: [
        { id: "wo1", date: "2026-12-07", weekKey: THIS_WEEK_KEY, type: "유산소", memo: "러닝머신 경사 걷기 35분" },
        { id: "wo2", date: "2026-12-08", weekKey: THIS_WEEK_KEY, type: "근력", memo: "하체 스쿼트 · 플랭크 25분" },
      ],
    },
    stages: [
      { id: "s_ec1", track: "elec_craft", title: "1단계 · 기초수학과 전기용어집" },
      { id: "s_ec2", track: "elec_craft", title: "2단계 · 속전속결 기본서 (1회독)" },
      { id: "s_ec3", track: "elec_craft", title: "3단계 · 필기 퍼펙트 기출문제집 (2회독)" },
      { id: "s_ec4", track: "elec_craft", title: "4단계 · 포켓요약집 & CBT 최종 마무리" },
      { id: "s_fm1", track: "fire_mgr", title: "1과목 · 소방관계법령 및 안전관리 제도" },
      { id: "s_fm2", track: "fire_mgr", title: "1과목 · 화기·위험물 및 소방시설 이론" },
      { id: "s_fm3", track: "fire_mgr", title: "2과목 · 소방시설 점검·실무 & 응급처치" },
      { id: "s_fm4", track: "fire_mgr", title: "최종 · 숫자 암기 및 기출 마무리" },
      { id: "s_e1", track: "elec_eng", title: "1단계 · 1회독 (이론 정리)" },
      { id: "s_e2", track: "elec_eng", title: "2단계 · 2회독 (기출문제 풀이)" },
      { id: "s_e3", track: "elec_eng", title: "3단계 · CBT 실전 모의고사" },
      { id: "s_f1", track: "fire_eng", title: "1단계 · 1회독 (이론 정리)" },
      { id: "s_f2", track: "fire_eng", title: "2단계 · 2회독 (기출문제 풀이)" },
      { id: "s_f3", track: "fire_eng", title: "3단계 · CBT 실전 모의고사" },
      { id: "s_bt1", track: "beauty", title: "🥗 식단 관리" },
      { id: "s_bt2", track: "beauty", title: "🏃 운동 루틴" },
      { id: "s_bt3", track: "beauty", title: "✨ 수분 · 수면 · 뷰티 케어" },
    ],
    tasks: [
      { id: "t1", track: "elec_craft", stageId: "s_ec1", text: "[기초수학] 분수·지수·삼각함수(sin/cos) 계산 감각 익히기", thisWeek: true, done: false },
      { id: "t2", track: "elec_craft", stageId: "s_ec1", text: "[전기용어집] 전압·전류·저항·전력·역률 핵심 용어 훑기", thisWeek: true, done: false },
      { id: "t3", track: "elec_craft", stageId: "s_ec2", text: "[속전속결-전기이론] 직류회로(옴·키르히호프) & 정전계·콘덴서", thisWeek: true, done: false },
      { id: "t4", track: "elec_craft", stageId: "s_ec2", text: "[속전속결-전기이론] 자기회로·전자유도 & 단상/3상 교류(Y·Δ)", thisWeek: false, done: false },
      { id: "t5", track: "elec_craft", stageId: "s_ec2", text: "[속전속결-전기기기] 직류기·변압기·유도전동기·동기기 원리", thisWeek: false, done: false },
      { id: "t6", track: "elec_craft", stageId: "s_ec2", text: "[속전속결-전기설비] 배선공사·접지·피뢰·KEC 규정 암기", thisWeek: false, done: false },
      { id: "t7", track: "elec_craft", stageId: "s_ec3", text: "[퍼펙트 기출] 과년도 기출 5개년 1회독 (오답 체크)", thisWeek: false, done: false },
      { id: "t8", track: "elec_craft", stageId: "s_ec3", text: "[퍼펙트 기출] 틀린 문제 2회독 & 계산 문제 반복 풀이", thisWeek: false, done: false },
      { id: "t9", track: "elec_craft", stageId: "s_ec4", text: "[포켓요약집] 필수 공식·KEC 수치 암기 및 CBT 60분 실전 연습", thisWeek: false, done: false },
      { id: "t10", track: "fire_mgr", stageId: "s_fm1", text: "소방안전관리대상물 급수(특급·1급·2급) 및 선임 신고 기한(14일) 암기", thisWeek: true, done: false },
      { id: "t11", track: "fire_mgr", stageId: "s_fm1", text: "소방시설 5대 분류(소화·경보·피난·소화용수·소화활동) 구분", thisWeek: true, done: false },
      { id: "t12", track: "fire_mgr", stageId: "s_fm2", text: "연소의 3요소, A·B·C·D급 화재 적응 소화기 & 위험물 지정수량", thisWeek: false, done: false },
      { id: "t13", track: "fire_mgr", stageId: "s_fm2", text: "옥내소화전·스프링클러(습식/건식/준비작동식)·자탐설비 구조", thisWeek: false, done: false },
      { id: "t14", track: "fire_mgr", stageId: "s_fm3", text: "작동기능점검·종합정밀점검 기준 및 자위소방대 반별 임무", thisWeek: false, done: false },
      { id: "t15", track: "fire_mgr", stageId: "s_fm3", text: "응급처치 CPR(분당 100~120회, 깊이 5cm) 및 AED 사용 절차", thisWeek: false, done: false },
      { id: "t16", track: "fire_mgr", stageId: "s_fm4", text: "기한·층수·면적·거리 숫자 총정리 및 모의고사 70점 이상 확인", thisWeek: false, done: false },
      { id: "t17", track: "elec_eng", stageId: "s_e1", text: "전기기기 · 전력공학 기본서 1회독", thisWeek: true, done: false },
      { id: "t18", track: "fire_eng", stageId: "s_f1", text: "소방원론 · 소방전기일반 1회독", thisWeek: true, done: false },
      { id: "t19", track: "beauty", stageId: "s_bt1", text: "야식 · 액상과당 끊기 & 단백질 챙겨 먹기", thisWeek: true, done: false },
      { id: "t20", track: "beauty", stageId: "s_bt1", text: "저녁 식사 후 14시간 공복 유지하기", thisWeek: true, done: false },
      { id: "t21", track: "beauty", stageId: "s_bt2", text: "유산소 / 홈트 30분 이상 하기", thisWeek: true, done: false },
      { id: "t22", track: "beauty", stageId: "s_bt2", text: "자기 전 10분 스트레칭 & 자세 교정", thisWeek: true, done: false },
      { id: "t23", track: "beauty", stageId: "s_bt3", text: "하루 물 1.5L (8잔) 이상 마시기", thisWeek: true, done: false },
      { id: "t24", track: "beauty", stageId: "s_bt3", text: "스킨케어 꼼꼼히 & 7시간 이상 숙면", thisWeek: false, done: false },
    ],
    notes: [
      {
        id: "n1",
        subject: "elec_craft",
        type: "암기공식",
        title: "3상 Y결선 vs Δ결선 핵심 관계식",
        content:
          "• Y결선: 선간전압 V_L = √3 × V_p, 선전류 I_L = I_p\n• Δ결선: 선간전압 V_L = V_p, 선전류 I_L = √3 × I_p\n• 3상 유효전력 P = √3 × V_L × I_L × cosθ [W]",
        updatedAt: "2026-12-08",
      },
      {
        id: "n2",
        subject: "fire_mgr",
        type: "요약노트",
        title: "소방시설 점검 핵심 체크 포인트",
        content:
          "• 소화기: 보행거리(소형 20m, 대형 30m), 압력게이지 녹색 범위 확인\n• 옥내소화전: 노즐 선단 방수압력 0.17MPa 이상 ~ 0.7MPa 이하\n• 자탐설비: 수신기 도통시험, 예비전원 시험, 감지기 작동 확인",
        updatedAt: "2026-12-08",
      },
    ],
    logs: [],
  };

  let state = loadState();
  let activeTrack = "fire_mgr";
  let checklistView = "week"; // "week" | "all"
  let editingLogId = null;
  let dashCalOffset = 0;
  let beautyWeightOffset = 0;
  let beautyMealOffset = 0;

  let timerDurationSec = 25 * 60;
  let timerRemainingSec = 25 * 60;
  let timerInterval = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_DATA);
      const parsed = JSON.parse(raw);
      const parsedBeauty = parsed.beauty || {};
      return {
        firePassed: Boolean(parsed.firePassed),
        targets: parsed.targets || { elec_eng: "", fire_eng: "" },
        beauty: {
          currentKg: parsedBeauty.currentKg ?? DEFAULT_DATA.beauty.currentKg,
          targetKg: parsedBeauty.targetKg ?? DEFAULT_DATA.beauty.targetKg,
          targetDate: parsedBeauty.targetDate ?? "",
          waterCount: Number(parsedBeauty.waterCount || 0),
          waterDate: parsedBeauty.waterDate || "",
          workoutGoal: Number(parsedBeauty.workoutGoal || 4),
          weightLogs: Array.isArray(parsedBeauty.weightLogs) ? parsedBeauty.weightLogs : structuredClone(DEFAULT_DATA.beauty.weightLogs),
          meals: Array.isArray(parsedBeauty.meals) ? parsedBeauty.meals : structuredClone(DEFAULT_DATA.beauty.meals),
          workouts: Array.isArray(parsedBeauty.workouts) ? parsedBeauty.workouts : structuredClone(DEFAULT_DATA.beauty.workouts),
        },
        stages: Array.isArray(parsed.stages) ? parsed.stages : structuredClone(DEFAULT_DATA.stages),
        tasks: Array.isArray(parsed.tasks) ? parsed.tasks : structuredClone(DEFAULT_DATA.tasks),
        notes: Array.isArray(parsed.notes) ? parsed.notes : structuredClone(DEFAULT_DATA.notes),
        logs: Array.isArray(parsed.logs) ? parsed.logs : [],
      };
    } catch {
      return structuredClone(DEFAULT_DATA);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function parseYMD(ymd) {
    const [y, m, d] = ymd.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function diffDays(fromDate, toYmd) {
    const start = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
    const target = parseYMD(toYmd);
    return Math.round((target - start) / (1000 * 60 * 60 * 24));
  }

  function formatMinutes(totalMin) {
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    return h > 0 ? `${h}시간 ${m}분` : `${m}분`;
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  const TRACK_PROFILES = {
    fire_mgr: "assets/profile-fire-mgr.png",
    elec_craft: "assets/profile-elec-craft.png",
    elec_eng: "assets/profile-elec-eng.png",
    fire_eng: "assets/profile-fire-eng.png",
    beauty: "assets/profile-beauty.png",
  };

  let cheerIdx = 0;

  function initCheer() {
    const avatar = document.querySelector(".mascot-avatar");
    const msgEl = document.getElementById("cheerMessage");
    if (!avatar || !msgEl) return;
    avatar.addEventListener("click", () => {
      const cfg = CHARACTER_CONFIG[activeTrack] || CHARACTER_CONFIG.fire_mgr;
      cheerIdx = (cheerIdx + 1) % cfg.cheers.length;
      msgEl.textContent = cfg.cheers[cheerIdx];
    });
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "light";
    document.documentElement.setAttribute("data-theme", saved);
    updateThemeIcon(saved);

    document.getElementById("themeToggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
      updateThemeIcon(next);
    });
  }

  function updateThemeIcon(theme) {
    document.getElementById("themeToggle").textContent = theme === "dark" ? "☀️" : "🌙";
  }

  // --- Top Tabs & Left Sidebar Track Switcher ---
  function initTabs() {
    const tabs = document.querySelectorAll(".nav-tab");
    const panels = document.querySelectorAll(".tab-panel");
    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        panels.forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
      });
    });
  }

  function applyTrackTheme(track) {
    document.documentElement.setAttribute("data-track", track);
    const cfg = CHARACTER_CONFIG[track] || CHARACTER_CONFIG.fire_mgr;

    const avatarImg = document.getElementById("profileAvatarImg");
    if (avatarImg && TRACK_PROFILES[track]) {
      avatarImg.src = TRACK_PROFILES[track];
      avatarImg.alt = `${cfg.name} 프로필`;
    }
    const brandTitleEl = document.getElementById("brandTitle");
    if (brandTitleEl) {
      brandTitleEl.innerHTML = `${escapeHtml(cfg.title)} <span class="sparkle">✨</span>`;
    }
    const cheerEl = document.getElementById("cheerMessage");
    if (cheerEl) {
      cheerIdx = 0;
      cheerEl.textContent = cfg.cheers[0];
    }
    const labelEl = document.getElementById("sidebarActiveLabel");
    if (labelEl) labelEl.textContent = TRACK_LABELS[track];

    const isBeauty = track === "beauty";
    document.getElementById("navTabDash").textContent = isBeauty ? "🏠 다이어트" : "🏠 대시보드";
    document.getElementById("navTabCheck").textContent = isBeauty ? "⚖️ 체중" : "📝 학습 체크";
    const notesTabBtn = document.getElementById("navTabNotes");
    notesTabBtn.textContent = "🥗 식단";
    notesTabBtn.classList.toggle("hidden", !isBeauty);
    document.getElementById("navTabTimer").textContent = isBeauty ? "🏃 운동" : "⏰ 타이머";

    if (!isBeauty && document.getElementById("tab-notes").classList.contains("active")) {
      document.querySelectorAll(".nav-tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      document.getElementById("navTabDash").classList.add("active");
      document.getElementById("tab-dashboard").classList.add("active");
    }

    document.getElementById("checklist-study-view").classList.toggle("hidden", isBeauty);
    document.getElementById("checklist-beauty-view").classList.toggle("hidden", !isBeauty);
    document.getElementById("timer-study-view").classList.toggle("hidden", isBeauty);
    document.getElementById("timer-beauty-view").classList.toggle("hidden", !isBeauty);

    document.getElementById("statLabel1").textContent = isBeauty ? "⚖️ 최근 공복 체중" : "📊 전체 계획 달성률";
    document.getElementById("statLabel2").textContent = isBeauty ? "🏃 이번 주 운동" : "✅ 이번 주 달성";
    document.getElementById("statLabel3").textContent = isBeauty ? "🥗 오늘 섭취 칼로리" : "⏱️ 오늘 공부 시간";
    document.getElementById("statLabel4").textContent = isBeauty ? "💧 오늘 물 마시기" : "📚 누적 공부 시간";
    document.getElementById("roadmapHeading").textContent = isBeauty ? "✨ 예뻐지기 목표 가이드" : "🗺️ 단계별 합격 로드맵";
  }

  function initSidebarTracks() {
    const container = document.getElementById("sidebarTrackTabs");
    container.addEventListener("click", (e) => {
      const btn = e.target.closest(".sidebar-tab");
      if (!btn) return;
      document.querySelectorAll(".sidebar-tab").forEach((t) => t.classList.remove("active"));
      btn.classList.add("active");
      activeTrack = btn.dataset.track;
      applyTrackTheme(activeTrack);

      renderDashboard();
      renderWeeklyChecklist();
      renderLogs();
      if (activeTrack === "beauty") {
        renderBeautyWeight();
        renderBeautyMeals();
        renderBeautyWorkouts();
      }
    });
  }

  // --- Dashboard, Calendar & Roadmap ---
  function renderDashboard() {
    const today = new Date();

    const sharedDash = isSharedJanuaryDash(activeTrack);
    document.getElementById("dash-track-basic").classList.toggle("hidden", !sharedDash);
    document.getElementById("dash-track-elec_eng").classList.toggle("hidden", activeTrack !== "elec_eng");
    document.getElementById("dash-track-fire_eng").classList.toggle("hidden", activeTrack !== "fire_eng");
    document.getElementById("dash-track-beauty").classList.toggle("hidden", activeTrack !== "beauty");

    if (sharedDash) {
      const fireStartDiff = diffDays(today, DATES.fireStart);
      const fireEndDiff = diffDays(today, DATES.fireEnd);
      const elecDiff = diffDays(today, DATES.elecExam);

      const ddayFireEl = document.getElementById("dday-fire");
      const statusFireEl = document.getElementById("status-fire");
      if (fireStartDiff > 0) {
        ddayFireEl.textContent = `D-${fireStartDiff}`;
        statusFireEl.textContent = "교육 시작까지";
      } else if (fireEndDiff >= 0) {
        ddayFireEl.textContent = `진행 ${Math.abs(fireStartDiff) + 1}일차`;
        statusFireEl.textContent = `교육 종료까지 ${fireEndDiff}일 남음`;
      } else if (activeTrack === "beauty") {
      listEl.innerHTML = `
        <li class="roadmap-item">
          <span class="roadmap-badge">🥗 식단 · 공복</span>
          <div>
            <strong>건강하게 가벼워지기</strong>
            <p>야식 줄이기, 단백질 챙기기, 하루 물 8잔 마시기</p>
          </div>
        </li>
        <li class="roadmap-item">
          <span class="roadmap-badge">🏃 운동 · 스트레칭</span>
          <div>
            <strong>매일 20~30분 몸 움직이기</strong>
            <p>운동 타이머로 유산소·홈트·스트레칭 시간을 꾸준히 기록해 보세요!</p>
          </div>
        </li>
      `;
    } else {
        ddayFireEl.textContent = "수료 완료";
        statusFireEl.textContent = "교육 일정이 종료되었습니다.";
      }

      const ddayElecEl = document.getElementById("dday-elec");
      const statusElecEl = document.getElementById("status-elec");
      if (elecDiff > 0) {
        ddayElecEl.textContent = `D-${elecDiff}`;
        statusElecEl.textContent = "필기 시험일까지";
      } else if (elecDiff === 0) {
        ddayElecEl.textContent = "D-DAY";
        statusElecEl.textContent = "오늘이 시험일입니다! 합격을 응원합니다.";
      } else if (activeTrack === "beauty") {
      listEl.innerHTML = `
        <li class="roadmap-item">
          <span class="roadmap-badge">🥗 식단 · 공복</span>
          <div>
            <strong>건강하게 가벼워지기</strong>
            <p>야식 줄이기, 단백질 챙기기, 하루 물 8잔 마시기</p>
          </div>
        </li>
        <li class="roadmap-item">
          <span class="roadmap-badge">🏃 운동 · 스트레칭</span>
          <div>
            <strong>매일 20~30분 몸 움직이기</strong>
            <p>운동 타이머로 유산소·홈트·스트레칭 시간을 꾸준히 기록해 보세요!</p>
          </div>
        </li>
      `;
    } else {
        ddayElecEl.textContent = `D+${Math.abs(elecDiff)}`;
        statusElecEl.textContent = "시험이 종료되었습니다.";
      }
    } else if (activeTrack === "elec_eng") {
      updateEngTarget("elec_eng", "targetDateElecEng", "dday-elec-eng", "status-elec-eng", today);
    } else if (activeTrack === "fire_eng") {
      updateEngTarget("fire_eng", "targetDateFireEng", "dday-fire-eng", "status-fire-eng", today);
    } else if (activeTrack === "beauty") {
      renderBeautyDash(today);
    }

    const todayStr = toLocalDateStr(today);
    if (activeTrack === "beauty") {
      const b = state.beauty;
      const sortedW = [...b.weightLogs].sort((a, z) => z.date.localeCompare(a.date));
      const latestKg = sortedW[0] ? `${sortedW[0].kg}kg` : b.currentKg ? `${b.currentKg}kg` : "-";
      const weekWorkouts = b.workouts.filter((w) => w.weekKey === THIS_WEEK_KEY).length;
      const todayMeal = b.meals.find((m) => m.date === todayStr);
      const todayKcal = todayMeal ? `${todayMeal.totalKcal.toLocaleString()} kcal` : "0 kcal";

      document.getElementById("stat-overall-pct").textContent = latestKg;
      document.getElementById("stat-total-progress").textContent = `${weekWorkouts} / ${b.workoutGoal}회`;
      document.getElementById("stat-today-time").textContent = todayKcal;
      document.getElementById("stat-total-time").textContent = `${b.waterCount} / 8잔`;
    } else {
      // Stats scoped to activeTrack
      const trackTasks = state.tasks.filter((t) => t.track === activeTrack);
      const trackDone = trackTasks.filter((t) => t.done).length;
      const overallPct = trackTasks.length === 0 ? 0 : Math.round((trackDone / trackTasks.length) * 100);

      const weekTasks = trackTasks.filter((t) => t.thisWeek);
      const weekDone = weekTasks.filter((t) => t.done).length;
      document.getElementById("stat-overall-pct").textContent = `${overallPct}%`;
      document.getElementById("stat-total-progress").textContent = `${weekDone} / ${weekTasks.length}`;

      const todayMin = state.logs
        .filter((l) => l.date === todayStr && l.subject === activeTrack)
        .reduce((sum, l) => sum + Number(l.minutes || 0), 0);
      const totalMin = state.logs
        .filter((l) => l.subject === activeTrack)
        .reduce((sum, l) => sum + Number(l.minutes || 0), 0);

      document.getElementById("stat-today-time").textContent = formatMinutes(todayMin);
      document.getElementById("stat-total-time").textContent = formatMinutes(totalMin);
    }

    renderCalendars(todayStr);
    renderRoadmap();
  }

  function updateEngTarget(key, inputId, ddayId, statusId, today) {
    const val = state.targets[key];
    const inputEl = document.getElementById(inputId);
    if (inputEl && inputEl.value !== val) inputEl.value = val || "";

    const ddayEl = document.getElementById(ddayId);
    const statusEl = document.getElementById(statusId);
    if (!val) {
      ddayEl.textContent = "목표일 미정";
      statusEl.textContent = "우측 상단에서 목표 시험일을 설정할 수 있어요.";
      return;
    }
    const diff = diffDays(today, val);
    if (diff > 0) {
      ddayEl.textContent = `D-${diff}`;
      statusEl.textContent = `${val} 목표`;
    } else if (diff === 0) {
      ddayEl.textContent = "D-DAY";
      statusEl.textContent = "목표일입니다!";
    } else if (activeTrack === "beauty") {
      listEl.innerHTML = `
        <li class="roadmap-item">
          <span class="roadmap-badge">🥗 식단 · 공복</span>
          <div>
            <strong>건강하게 가벼워지기</strong>
            <p>야식 줄이기, 단백질 챙기기, 하루 물 8잔 마시기</p>
          </div>
        </li>
        <li class="roadmap-item">
          <span class="roadmap-badge">🏃 운동 · 스트레칭</span>
          <div>
            <strong>매일 20~30분 몸 움직이기</strong>
            <p>운동 타이머로 유산소·홈트·스트레칭 시간을 꾸준히 기록해 보세요!</p>
          </div>
        </li>
      `;
    } else {
      ddayEl.textContent = `D+${Math.abs(diff)}`;
      statusEl.textContent = `${val} 경과`;
    }
  }

  function renderBeautyDash(today) {
    const b = state.beauty;
    const todayStr = toLocalDateStr(today);
    if (b.waterDate !== todayStr) {
      b.waterDate = todayStr;
      b.waterCount = 0;
      saveState();
    }

    const curInput = document.getElementById("beautyCurrentKg");
    const tgtInput = document.getElementById("beautyTargetKg");
    const dateInput = document.getElementById("beautyTargetDate");
    if (curInput.value !== String(b.currentKg || "")) curInput.value = b.currentKg || "";
    if (tgtInput.value !== String(b.targetKg || "")) tgtInput.value = b.targetKg || "";
    if (dateInput.value !== (b.targetDate || "")) dateInput.value = b.targetDate || "";

    const remainEl = document.getElementById("beautyRemainText");
    const ddayEl = document.getElementById("beautyDdayText");
    if (b.currentKg && b.targetKg) {
      const diff = (Number(b.currentKg) - Number(b.targetKg)).toFixed(1);
      remainEl.textContent = Number(diff) > 0 ? `-${diff} kg 남음` : "🎉 목표 체중 달성!";
    } else {
      remainEl.textContent = "목표 설정하기";
    }

    if (b.targetDate) {
      const d = diffDays(today, b.targetDate);
      ddayEl.textContent = d > 0 ? `목표일까지 D-${d} (${b.targetDate})` : d === 0 ? "오늘이 목표일이에요! 💜" : `${b.targetDate} 경과`;
    } else {
      ddayEl.textContent = "현재·목표 체중과 목표일을 입력해 보세요 ✨";
    }

    document.getElementById("waterCountLabel").textContent = `${b.waterCount} / 8잔`;
    const cupsEl = document.getElementById("waterCups");
    cupsEl.innerHTML = Array.from({ length: 8 }, (_, idx) => {
      const filled = idx < b.waterCount;
      return `<button class="water-cup ${filled ? "filled" : ""}" data-cup="${idx + 1}" title="${idx + 1}잔">${
        filled ? "💧" : "🫧"
      }</button>`;
    }).join("");
  }

  function initTargetDates() {
    document.getElementById("targetDateElecEng").addEventListener("change", (e) => {
      state.targets.elec_eng = e.target.value;
      saveState();
      renderDashboard();
    });
    document.getElementById("targetDateFireEng").addEventListener("change", (e) => {
      state.targets.fire_eng = e.target.value;
      saveState();
      renderDashboard();
    });
    ["beautyCurrentKg", "beautyTargetKg", "beautyTargetDate"].forEach((id) => {
      document.getElementById(id).addEventListener("change", () => {
        state.beauty.currentKg = document.getElementById("beautyCurrentKg").value;
        state.beauty.targetKg = document.getElementById("beautyTargetKg").value;
        state.beauty.targetDate = document.getElementById("beautyTargetDate").value;
        saveState();
        renderDashboard();
      });
    });
    document.getElementById("waterCups").addEventListener("click", (e) => {
      const btn = e.target.closest(".water-cup");
      if (!btn) return;
      const cupNum = Number(btn.dataset.cup);
      state.beauty.waterCount = state.beauty.waterCount === cupNum ? cupNum - 1 : cupNum;
      state.beauty.waterDate = toLocalDateStr();
      saveState();
      renderDashboard();
    });
  }

  function renderCalendars(todayStr) {
    const legendEl = document.getElementById("calendarLegend");
    const showSchedule = isSharedJanuaryDash(activeTrack);
    const customTarget =
      activeTrack === "elec_eng"
        ? state.targets.elec_eng
        : activeTrack === "fire_eng"
          ? state.targets.fire_eng
          : activeTrack === "beauty"
            ? state.beauty.targetDate
            : "";

    legendEl.innerHTML = showSchedule
      ? `
        <span class="legend-item"><i class="dot dot-today"></i>오늘</span>
        <span class="legend-item"><i class="dot dot-p1"></i>1단계(이론)</span>
        <span class="legend-item"><i class="dot dot-p2"></i>2단계(기출)</span>
        <span class="legend-item"><i class="dot dot-fire"></i>3단계(소방교육)</span>
        <span class="legend-item"><i class="dot dot-elec"></i>D-Day(전기시험)</span>
      `
      : customTarget
        ? `<span class="legend-item"><i class="dot dot-today"></i>오늘</span><span class="legend-item"><i class="dot dot-elec"></i>목표일 (${customTarget})</span>`
        : `<span class="legend-item"><i class="dot dot-today"></i>오늘 (아직 등록된 일정 없음)</span>`;

    const wrap = document.getElementById("calendarsWrap");
    const baseDate = new Date(2026, 11 + dashCalOffset, 1);
    const months = [{ year: baseDate.getFullYear(), month: baseDate.getMonth(), label: `${baseDate.getFullYear()}년 ${baseDate.getMonth() + 1}월` }];

    const isMobile = window.innerWidth <= 768;
    if (!isMobile) {
      const nextDate = new Date(baseDate.getFullYear(), baseDate.getMonth() + 1, 1);
      months.push({ year: nextDate.getFullYear(), month: nextDate.getMonth(), label: `${nextDate.getFullYear()}년 ${nextDate.getMonth() + 1}월` });
    }
    const labelEl = document.getElementById("dashCalMonthLabel");
    if (labelEl) {
      labelEl.textContent = isMobile ? months[0].label : `${months[0].label} ~ ${months[1].label}`;
    }
    const dows = ["일", "월", "화", "수", "목", "금", "토"];

    wrap.innerHTML = months
      .map(({ year, month, label }) => {
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        let cells = dows.map((d) => `<div class="cal-dow">${d}</div>`).join("");

        for (let i = 0; i < firstDay; i++) {
          cells += `<div class="cal-day empty"></div>`;
        }

        for (let day = 1; day <= daysInMonth; day++) {
          const ymd = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const classes = ["cal-day"];
          let title = ymd;

          if (showSchedule) {
            if (ymd >= DATES.p1Start && ymd <= DATES.p1End) {
              classes.push("is-p1");
              title += " (1단계: 핵심 이론 1회독)";
            } else if (ymd >= DATES.p2Start && ymd <= DATES.p2End) {
              classes.push("is-p2");
              title += " (2단계: 기출 집중 풀이)";
            } else if (ymd >= DATES.fireStart && ymd <= DATES.fireEnd) {
              classes.push("is-fire");
              title += " (3단계: 소방안전관리자 교육)";
            } else if (ymd === DATES.elecExam) {
              classes.push("is-elec");
              title += " (D-Day: 전기기능사 필기 시험)";
            }
          } else if (customTarget && ymd === customTarget) {
            classes.push("is-elec");
            title += " (목표일)";
          }

          if (ymd === todayStr) {
            classes.push("is-today");
            title += " [오늘]";
          }

          cells += `<div class="${classes.join(" ")}" title="${title}">${day}</div>`;
        }

        return `
          <div class="cal-month">
            <div class="cal-title">${label}</div>
            <div class="cal-grid">${cells}</div>
          </div>
        `;
      })
      .join("");
  }

  function renderRoadmap() {
    const listEl = document.getElementById("roadmapList");
    if (isSharedJanuaryDash(activeTrack)) {
      listEl.innerHTML = `
        <li class="roadmap-item highlight-p1">
          <span class="roadmap-badge badge-p1">1단계 · 12/08 ~ 12/31</span>
          <div>
            <strong>전기기능사 핵심 이론 1회독</strong>
            <p>전기이론 · 전기기기 · 설비기준 개념 정리 및 공식 암기</p>
          </div>
        </li>
        <li class="roadmap-item highlight-p2">
          <span class="roadmap-badge badge-p2">2단계 · 01/01 ~ 01/10</span>
          <div>
            <strong>전기기능사 기출문제 집중 풀이</strong>
            <p>최소 5개년 기출 2회독 및 오답노트 정리 완료</p>
          </div>
        </li>
        <li class="roadmap-item highlight-fire">
          <span class="roadmap-badge badge-fire">3단계 · 01/11 ~ 01/22</span>
          <div>
            <strong>소방안전관리자 교육 + 야간 전기 복습</strong>
            <p>주간: 교육 집중 및 당일 복습 / 야간: 전기 오답노트·공식 30~60분 회독</p>
          </div>
        </li>
        <li class="roadmap-item highlight-elec">
          <span class="roadmap-badge badge-elec">D-Day · 01/23</span>
          <div>
            <strong>전기기능사 필기 시험 응시</strong>
            <p>수험표·신분증 지참, 시험 직전 핵심 공식 및 오답만 최종 확인</p>
          </div>
        </li>
      `;
    } else if (activeTrack === "beauty") {
      listEl.innerHTML = `
        <li class="roadmap-item">
          <span class="roadmap-badge">🥗 식단 · 공복</span>
          <div>
            <strong>건강하게 가벼워지기</strong>
            <p>야식 줄이기, 단백질 챙기기, 하루 물 8잔 마시기</p>
          </div>
        </li>
        <li class="roadmap-item">
          <span class="roadmap-badge">🏃 운동 · 스트레칭</span>
          <div>
            <strong>매일 20~30분 몸 움직이기</strong>
            <p>운동 타이머로 유산소·홈트·스트레칭 시간을 꾸준히 기록해 보세요!</p>
          </div>
        </li>
      `;
    } else {
      const name = TRACK_LABELS[activeTrack];
      listEl.innerHTML = `
        <li class="roadmap-item">
          <span class="roadmap-badge">준비 중 · ${escapeHtml(name)}</span>
          <div>
            <strong>아직 캘린더에 등록된 일정이 없어요</strong>
            <p>상단에서 목표 시험일을 설정하고, [이번 주 체크리스트]와 [요약·오답노트]를 먼저 채워보세요!</p>
          </div>
        </li>
      `;
    }
  }

  // --- Master + Weekly Checklist & Faithful 50x66 Pixel-Art Cream-Soda ---
  function renderPixelSoda(pct, track, isComplete) {
    const svg = document.getElementById("pixelSodaSvg");
    if (!svg) return;

    const THEME_SODA = {
      fire_mgr: { dark: "#ff4d88", mid: "#ff80ab", light: "#ffc2d6", ear: "#ffffff", bang: "#ffffff", face: "#ffffff", nose: "#2c3e55" },
      elec_craft: { dark: "#0284c7", mid: "#38bdf8", light: "#a5f3fc", ear: "#60a5c8", bang: "#60a5c8", face: "#ffffff", nose: "#2c3e55" },
      elec_eng: { dark: "#ca8a04", mid: "#facc15", light: "#fef08a", ear: "#fef08a", bang: "#fef08a", face: "#fef9c3", nose: "#2c3e55" },
      fire_eng: { dark: "#4d7c0f", mid: "#84cc16", light: "#d9f99d", ear: "#d6b89c", bang: "#e8d5c4", face: "#f5ebe0", nose: "#2c3e55" },
      beauty: { dark: "#7c3aed", mid: "#a78bfa", light: "#ddd6fe", ear: "#ffffff", bang: "#ffffff", face: "#ffffff", nose: "#7dd3fc" },
    };
    const pal = THEME_SODA[track] || THEME_SODA.fire_mgr;
    const O = "#2c3e55";
    const W = "#ffffff";
    const P = "#f9a8d4";
    const R = "#ef4444";
    const C = "#fef3c7";
    const Y = "#fde047";
    const B = "#cbd5e1";

    const rects = [];
    const px = (x, y, fill, w = 1, h = 1) =>
      rects.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" />`);

    // 1. Pixel Cream-Soda Parfait Glass (50x66 grid, glass rows y: 27..63)
    // Rim (y: 27..29)
    px(11, 27, O, 28, 1);
    px(10, 28, O); px(11, 28, W, 28, 1); px(39, 28, O);
    px(11, 29, O, 28, 1);

    // Glass body interior (y: 30..53)
    const bodyRows = [
      [11, 38], [11, 38], [11, 38], [11, 38], [11, 38], [12, 37],
      [12, 37], [12, 37], [12, 37], [12, 37], [13, 36], [13, 36],
      [13, 36], [14, 35], [14, 35], [15, 34], [15, 34], [16, 33],
      [16, 33], [17, 32], [18, 31], [19, 30], [20, 29], [21, 28]
    ];
    const fillStartY = Math.round(54 - (pct / 100) * 24);

    bodyRows.forEach(([lx, rx], idx) => {
      const y = 30 + idx;
      px(lx - 1, y, O);
      px(rx + 1, y, O);
      for (let x = lx; x <= rx; x++) {
        if (y >= fillStartY) {
          let col = pal.mid;
          // Left diagonal shimmer & bright highlight like reference
          if (x <= lx + 2) col = pal.light;
          else if (x >= rx - 2 || y >= 48) col = pal.dark;
          else if (x + y >= 62 && x + y <= 67) col = pal.light;
          px(x, y, col);
        } else {
          px(x, y, "rgba(255,255,255,0.78)");
        }
      }
      // Left glass highlight stripe
      if (y >= fillStartY && y < 48) {
        px(lx + 1, y, W);
      }
    });

    // Cross '+' sparkles inside soda
    const plusSparkles = [[31, 37], [21, 43], [30, 46], [23, 50]];
    plusSparkles.forEach(([sx, sy]) => {
      if (sy >= fillStartY + 2) {
        px(sx, sy, W);
        px(sx - 1, sy, pal.light); px(sx + 1, sy, pal.light);
        px(sx, sy - 1, pal.light); px(sx, sy + 1, pal.light);
      }
    });

    // Stem & Base (y: 54..63)
    px(21, 54, O, 8, 1);
    px(23, 55, O); px(24, 55, B, 2, 1); px(26, 55, O);
    px(23, 56, O); px(24, 56, W, 2, 1); px(26, 56, O);
    px(23, 57, O); px(24, 57, pal.light, 2, 1); px(26, 57, O);
    px(23, 58, O); px(24, 58, W, 2, 1); px(26, 58, O);
    px(21, 59, O, 8, 1);
    px(17, 60, O, 4, 1); px(21, 60, W, 8, 1); px(29, 60, O, 4, 1);
    px(16, 61, O); px(17, 61, W, 16, 1); px(33, 61, O);
    px(16, 62, O, 18, 1);

    // 2. 100% Complete Topper: Wafers + Straw + Cherry + Crisp Character (y: 1..27)
    if (isComplete) {
      // 2 Crispy Wafers on left (x: 3..11, y: 12..25)
      for (let i = 0; i < 10; i++) {
        const wy = 14 + i;
        const wx = 4 + Math.floor(i / 2);
        px(wx, wy, O);
        px(wx + 1, wy, (i + wx) % 2 === 0 ? Y : C, 3, 1);
        px(wx + 4, wy, O);
      }
      px(4, 13, O, 4, 1);

      // Candy Striped Straw on right (x: 37..46, y: 7..17)
      px(40, 7, O, 5, 1);
      px(39, 8, O); px(40, 8, P, 2, 1); px(42, 8, W, 2, 1); px(44, 8, P); px(45, 8, O);
      px(38, 9, O); px(39, 9, W, 2, 1); px(41, 9, P, 2, 1); px(45, 9, O);
      px(37, 10, O); px(38, 10, P, 2, 1); px(40, 10, O); px(44, 10, W); px(45, 10, P); px(46, 10, O);
      px(37, 11, O); px(38, 11, W, 2, 1); px(40, 11, O);
      px(37, 12, O); px(38, 12, P, 2, 1); px(40, 12, O);

      // Cherry & Cream Hat (x: 21..28, y: 1..9)
      px(24, 1, O, 2, 1);
      px(23, 2, O); px(24, 2, R, 2, 1); px(26, 2, O);
      px(22, 3, O); px(23, 3, R, 4, 1); px(27, 3, O);
      px(22, 4, O); px(23, 4, R, 4, 1); px(27, 4, O);
      px(21, 5, O); px(22, 5, W, 6, 1); px(28, 5, O);
      px(20, 6, O); px(21, 6, C, 8, 1); px(29, 6, O);
      px(20, 7, O, 10, 1);

      // Character Ears (y: 2..11)
      if (track === "elec_eng") {
        // Usagi: close-together tall bunny ears with pink inner stripe
        for (let y = 3; y <= 10; y++) {
          px(20, y, O); px(21, y, pal.ear); px(22, y, P); px(23, y, pal.ear); px(24, y, O);
          px(26, y, O); px(27, y, pal.ear); px(28, y, P); px(29, y, pal.ear); px(30, y, O);
        }
        px(21, 2, O, 3, 1); px(27, 2, O, 3, 1);
      } else if (track === "fire_mgr") {
        // Chiikawa: two tiny round bear ears
        px(16, 8, O, 3, 1); px(15, 9, O); px(16, 9, W, 3, 1); px(19, 9, O); px(15, 10, O); px(16, 10, W, 3, 1);
        px(31, 8, O, 3, 1); px(30, 9, O); px(31, 9, W, 3, 1); px(34, 9, O); px(31, 10, W, 3, 1); px(34, 10, O);
      } else if (track === "fire_eng") {
        // Rakko: small dark-brown side ears
        px(10, 14, O, 3, 2); px(37, 14, O, 3, 2);
      } else if (track === "beauty") {
        // Momonga: big round ears with sky-blue inner
        px(12, 7, O, 5, 1); px(11, 8, O); px(12, 8, W); px(13, 8, "#bae6fd", 3, 2); px(16, 8, W); px(17, 8, O);
        px(11, 9, O); px(12, 9, W); px(16, 9, W); px(17, 9, O);
        px(33, 7, O, 5, 1); px(32, 8, O); px(33, 8, W); px(34, 8, "#bae6fd", 3, 2); px(37, 8, W); px(38, 8, O);
        px(32, 9, O); px(33, 9, W); px(37, 9, W); px(38, 9, O);
      } else {
        // Hachiware: pointed sky-blue cat ears
        px(14, 7, O, 2, 1); px(13, 8, O); px(14, 8, pal.ear, 3, 1); px(17, 8, O);
        px(12, 9, O); px(13, 9, pal.ear, 5, 1); px(18, 9, O);
        px(11, 10, O); px(12, 10, pal.ear, 7, 1);
        px(34, 7, O, 2, 1); px(33, 8, O); px(34, 8, pal.ear, 3, 1); px(37, 8, O);
        px(32, 9, O); px(33, 9, pal.ear, 5, 1); px(38, 9, O);
        px(31, 10, pal.ear, 7, 1); px(38, 10, O);
      }

      // Character Head (y: 10..26, x: 11..38)
      if (track === "fire_eng") {
        // Rakko dotted spiky outline
        for (let x = 18; x <= 32; x += 3) px(x, 10, O);
      } else {
        px(17, 10, O, 16, 1);
      }
      for (let y = 11; y <= 26; y++) {
        let lx = 11, rx = 38;
        if (y === 11 || y === 26) { lx = 13; rx = 36; }
        else if (y === 12 || y === 25) { lx = 12; rx = 37; }
        if (track !== "fire_eng" || y % 2 === 1) {
          px(lx - 1, y, O);
          px(rx + 1, y, O);
        }
        for (let x = lx; x <= rx; x++) {
          let fc = pal.face;
          if (track === "elec_craft") {
            if (y <= 14) fc = pal.bang;
            if (y === 15 && (x <= 18 || x >= 31)) fc = pal.bang;
            if (y === 14 && (x >= 23 && x <= 26)) fc = pal.face;
          }
          px(x, y, fc);
        }
      }

      // Track-specific face details
      if (track === "elec_eng") {
        // Usagi arched eyebrows
        px(16, 15, O, 3, 1); px(15, 16, O); px(19, 16, O);
        px(31, 15, O, 3, 1); px(30, 16, O); px(34, 16, O);
      } else if (track === "fire_mgr") {
        // Chiikawa horizontal brows
        px(18, 16, O, 3, 1); px(29, 16, O, 3, 1);
      } else if (track === "fire_eng") {
        // Rakko X scar + brows
        const S = "#a68b6b";
        px(14, 13, S); px(16, 13, S); px(15, 14, S); px(14, 15, S); px(16, 15, S);
        px(19, 16, O, 2, 1); px(29, 16, O, 2, 1);
      } else {
        px(19, 16, O); px(30, 16, O);
      }

      // Big 3x3 shiny pixel eyes
      px(17, 18, O, 3, 3); px(17, 18, W);
      px(30, 18, O, 3, 3); px(30, 18, W);
      // Pink blush (4x2)
      px(13, 21, P, 4, 2);
      px(33, 21, P, 4, 2);
      // Nose & cute pixel mouth
      if (track === "beauty") {
        px(23, 19, "#bae6fd", 4, 2); // Momonga sky-blue nose
      } else {
        px(24, 20, pal.nose, 2, 1);
      }
      px(23, 21, O); px(26, 21, O);
      px(24, 22, P, 2, 1);
      px(23, 22, O); px(26, 22, O);
      px(24, 23, O, 2, 1);
    }

    svg.innerHTML = rects.join("");
  }

  function renderProgressJar() {
    const cfg = CHARACTER_CONFIG[activeTrack] || CHARACTER_CONFIG.fire_mgr;
    const stages = state.stages.filter((s) => s.track === activeTrack);
    const tasks = state.tasks.filter((t) => t.track === activeTrack);
    const doneCount = tasks.filter((t) => t.done).length;
    const totalCount = tasks.length;
    const pct = totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100);
    const isComplete = totalCount > 0 && pct === 100;

    renderPixelSoda(pct, activeTrack, isComplete);

    const wrapEl = document.getElementById("charJarWrap");
    const completeBadge = document.getElementById("jarCompleteBadge");
    wrapEl?.classList.toggle("is-complete", isComplete);
    completeBadge?.classList.toggle("hidden", !isComplete);

    document.getElementById("jarTrackBadge").textContent = `${cfg.name} 소다 게이지`;
    document.getElementById("jarPercentText").textContent = `${pct}%`;
    document.getElementById("jarCountText").textContent = `${doneCount} / ${totalCount} 완료`;

    const weekTasks = tasks.filter((t) => t.thisWeek);
    const weekDone = weekTasks.filter((t) => t.done).length;
    document.getElementById("jarWeekCount").textContent = `이번 주 ${weekDone} / ${weekTasks.length}`;

    // 10%-step character-specific quote (0..10)
    const stepIdx = Math.min(10, Math.floor(pct / 10));
    document.getElementById("jarMessage").textContent = cfg.stepQuotes[stepIdx];

    const phasesEl = document.getElementById("jarPhasesList");
    if (stages.length === 0) {
      phasesEl.innerHTML = `<li class="jar-phase-item"><span>큰 틀을 추가해 보세요!</span></li>`;
      return;
    }

    phasesEl.innerHTML = stages
      .map((s) => {
        const stTasks = tasks.filter((t) => t.stageId === s.id);
        const stDone = stTasks.filter((t) => t.done).length;
        const stPct = stTasks.length === 0 ? 0 : Math.round((stDone / stTasks.length) * 100);
        const stCleared = stTasks.length > 0 && stDone === stTasks.length;
        return `
          <li class="jar-phase-item ${stCleared ? "done" : ""}">
            <div class="jar-phase-row">
              <span>${stCleared ? "✅ " : ""}${escapeHtml(s.title)}</span>
              <span>${stDone}/${stTasks.length} (${stPct}%)</span>
            </div>
            <div class="progress-track jar-phase-bar">
              <div class="progress-fill fill-pink" style="width: ${stPct}%"></div>
            </div>
          </li>
        `;
      })
      .join("");
  }

  function renderWeeklyChecklist() {
    const stages = state.stages.filter((s) => s.track === activeTrack);
    const stageSelect = document.getElementById("newCheckStage");
    stageSelect.innerHTML = stages
      .map((s) => `<option value="${s.id}">${escapeHtml(s.title)}</option>`)
      .join("");

    const trackTasks = state.tasks.filter((t) => t.track === activeTrack);
    const visibleTasks = checklistView === "week" ? trackTasks.filter((t) => t.thisWeek) : trackTasks;

    renderProgressJar();

    const container = document.getElementById("checklistContainer");
    if (stages.length === 0) {
      container.innerHTML = `<p class="empty-state">먼저 위에서 큰 틀(예: 1회독, 기출문제 풀이)을 추가해 주세요!</p>`;
      return;
    }

    const groupsHtml = stages
      .map((stage) => {
        const items = visibleTasks.filter((t) => t.stageId === stage.id);
        if (checklistView === "week" && items.length === 0) return "";

        const allStageItems = trackTasks.filter((t) => t.stageId === stage.id);
        const stageDone = allStageItems.filter((t) => t.done).length;

        const itemsHtml = items
          .map(
            (item) => `
            <li class="check-item ${item.done ? "done" : ""}">
              <label>
                <input type="checkbox" data-check-id="${item.id}" ${item.done ? "checked" : ""} />
                <span>${escapeHtml(item.text)}</span>
              </label>
              <button class="week-pin-btn ${item.thisWeek ? "pinned" : ""}" data-pin-week="${item.id}" title="이번 주 할 일에 포함/해제">
                ${item.thisWeek ? "📅 이번 주" : "+ 이번 주"}
              </button>
              <button class="btn-danger-text" data-del-check="${item.id}" title="삭제">삭제</button>
            </li>
          `
          )
          .join("");

        return `
          <div class="stage-group">
            <div class="stage-group-head">
              <h3>${escapeHtml(stage.title)}</h3>
              <div class="stage-group-meta">
                <span>${stageDone}/${allStageItems.length}</span>
                <button class="btn-danger-text" data-del-stage="${stage.id}" title="큰 틀 삭제">삭제</button>
              </div>
            </div>
            <ul class="check-items">${itemsHtml || `<li class="empty-state" style="padding:10px;">세부 목표가 없습니다.</li>`}</ul>
          </div>
        `;
      })
      .filter(Boolean)
      .join("");

    container.innerHTML =
      groupsHtml ||
      `<p class="empty-state">이번 주 할 일로 지정된 목표가 없어요! [📋 전체 마스터 리스트]에서 '이번 주'를 눌러 골라보세요.</p>`;
  }

  function initWeeklyChecklist() {
    document.getElementById("checklistViewToggle").addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      document.querySelectorAll("#checklistViewToggle .chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      checklistView = btn.dataset.view;
      renderWeeklyChecklist();
    });

    document.getElementById("addStageForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("newStageTitle");
      const title = input.value.trim();
      if (!title) return;
      state.stages.push({
        id: "s_" + Date.now(),
        track: activeTrack,
        title,
      });
      saveState();
      input.value = "";
      renderWeeklyChecklist();
    });

    document.getElementById("addCheckForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const stageId = document.getElementById("newCheckStage").value;
      const textInput = document.getElementById("newCheckText");
      const thisWeek = document.getElementById("newCheckThisWeek").checked;
      const text = textInput.value.trim();
      if (!stageId || !text) return;

      state.tasks.push({
        id: "t_" + Date.now(),
        track: activeTrack,
        stageId,
        text,
        thisWeek,
        done: false,
      });
      saveState();
      textInput.value = "";
      renderWeeklyChecklist();
      renderDashboard();
    });

    document.getElementById("checklistContainer").addEventListener("change", (e) => {
      const id = e.target.dataset.checkId;
      if (!id) return;
      const item = state.tasks.find((i) => i.id === id);
      if (item) {
        item.done = e.target.checked;
        saveState();
        renderWeeklyChecklist();
        renderDashboard();
      }
    });

    document.getElementById("checklistContainer").addEventListener("click", (e) => {
      const pinId = e.target.dataset.pinWeek;
      const delTaskId = e.target.dataset.delCheck;
      const delStageId = e.target.dataset.delStage;

      if (pinId) {
        const item = state.tasks.find((i) => i.id === pinId);
        if (item) {
          item.thisWeek = !item.thisWeek;
          saveState();
          renderWeeklyChecklist();
          renderDashboard();
        }
      } else if (delTaskId) {
        state.tasks = state.tasks.filter((i) => i.id !== delTaskId);
        saveState();
        renderWeeklyChecklist();
        renderDashboard();
      } else if (delStageId) {
        state.stages = state.stages.filter((s) => s.id !== delStageId);
        state.tasks = state.tasks.filter((t) => t.stageId !== delStageId);
        saveState();
        renderWeeklyChecklist();
        renderDashboard();
      }
    });
  }

  // --- Notes ---
  function renderNotes() {
    const search = document.getElementById("noteSearch").value.trim().toLowerCase();
    const typeFilter = document.getElementById("noteTypeFilter").value;

    const filtered = state.notes.filter((n) => {
      if (n.subject !== activeTrack) return false;
      if (typeFilter !== "all" && n.type !== typeFilter) return false;
      if (search) {
        const hay = `${n.title} ${n.content}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    const listEl = document.getElementById("notesList");
    if (filtered.length === 0) {
      listEl.innerHTML = `<p class="empty-state">${escapeHtml(TRACK_LABELS[activeTrack])} 노트가 아직 없습니다.</p>`;
      return;
    }

    listEl.innerHTML = filtered
      .map(
        (n) => `
        <article class="note-card">
          <div class="note-meta">
            <span class="roadmap-badge">${escapeHtml(n.type)}</span>
            <span class="date-label">${escapeHtml(n.updatedAt || "")}</span>
          </div>
          <h3 class="note-title">${escapeHtml(n.title)}</h3>
          <div class="note-body">${escapeHtml(n.content)}</div>
          <div class="note-actions">
            <button class="btn btn-ghost btn-sm" data-edit-note="${n.id}">수정</button>
            <button class="btn-danger-text" data-del-note="${n.id}">삭제</button>
          </div>
        </article>
      `
      )
      .join("");
  }

  function resetNoteForm() {
    document.getElementById("noteEditId").value = "";
    document.getElementById("noteTitle").value = "";
    document.getElementById("noteContent").value = "";
    document.getElementById("noteFormTitle").textContent = "📒 새 요약 · 오답노트 작성";
    document.getElementById("noteSubmitBtn").textContent = "노트 저장";
    document.getElementById("noteCancelBtn").classList.add("hidden");
  }

  function initNotes() {
    document.getElementById("noteForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const editId = document.getElementById("noteEditId").value;
      const type = document.getElementById("noteType").value;
      const title = document.getElementById("noteTitle").value.trim();
      const content = document.getElementById("noteContent").value.trim();
      if (!title || !content) return;

      const todayStr = toLocalDateStr();
      if (editId) {
        const target = state.notes.find((n) => n.id === editId);
        if (target) {
          target.type = type;
          target.title = title;
          target.content = content;
          target.updatedAt = todayStr;
        }
      } else if (activeTrack === "beauty") {
      listEl.innerHTML = `
        <li class="roadmap-item">
          <span class="roadmap-badge">🥗 식단 · 공복</span>
          <div>
            <strong>건강하게 가벼워지기</strong>
            <p>야식 줄이기, 단백질 챙기기, 하루 물 8잔 마시기</p>
          </div>
        </li>
        <li class="roadmap-item">
          <span class="roadmap-badge">🏃 운동 · 스트레칭</span>
          <div>
            <strong>매일 20~30분 몸 움직이기</strong>
            <p>운동 타이머로 유산소·홈트·스트레칭 시간을 꾸준히 기록해 보세요!</p>
          </div>
        </li>
      `;
    } else {
        state.notes.unshift({
          id: "n_" + Date.now(),
          subject: activeTrack,
          type,
          title,
          content,
          updatedAt: todayStr,
        });
      }

      saveState();
      resetNoteForm();
      renderNotes();
      renderDashboard();
    });

    document.getElementById("noteCancelBtn").addEventListener("click", resetNoteForm);

    ["noteSearch", "noteTypeFilter"].forEach((id) => {
      document.getElementById(id).addEventListener("input", renderNotes);
    });

    document.getElementById("notesList").addEventListener("click", (e) => {
      const editId = e.target.dataset.editNote;
      const delId = e.target.dataset.delNote;

      if (editId) {
        const note = state.notes.find((n) => n.id === editId);
        if (!note) return;
        document.getElementById("noteEditId").value = note.id;
        document.getElementById("noteType").value = note.type;
        document.getElementById("noteTitle").value = note.title;
        document.getElementById("noteContent").value = note.content;
        document.getElementById("noteFormTitle").textContent = "노트 수정";
        document.getElementById("noteSubmitBtn").textContent = "수정 완료";
        document.getElementById("noteCancelBtn").classList.remove("hidden");
      } else if (delId) {
        state.notes = state.notes.filter((n) => n.id !== delId);
        saveState();
        renderNotes();
        renderDashboard();
      }
    });
  }

  // --- Timer & Study Logs ---
  function updateTimerDisplay() {
    const mins = String(Math.floor(timerRemainingSec / 60)).padStart(2, "0");
    const secs = String(timerRemainingSec % 60).padStart(2, "0");
    document.getElementById("timerDisplay").textContent = `${mins}:${secs}`;

    const elapsed = Math.max(0, timerDurationSec - timerRemainingSec);
    const ratio = timerDurationSec > 0 ? elapsed / timerDurationSec : 0;
    const ring = document.getElementById("timerRingProgress");
    if (ring) {
      ring.style.strokeDasharray = `${RING_CIRCUMFERENCE}`;
      ring.style.strokeDashoffset = `${RING_CIRCUMFERENCE * (1 - ratio)}`;
    }
    const pctEl = document.getElementById("timerPctLabel");
    if (pctEl) pctEl.textContent = `${Math.round(ratio * 100)}% 진행`;
  }

  function addStudyLog(date, subject, minutes, memo) {
    state.logs.unshift({
      id: "l_" + Date.now(),
      date,
      subject,
      minutes: Number(minutes),
      memo,
    });
    saveState();
    renderLogs();
    renderDashboard();
  }

  function renderLogs() {
    const listEl = document.getElementById("studyLogsList");
    const filtered = state.logs.filter((l) => l.subject === activeTrack);
    const totalMin = filtered.reduce((s, l) => s + Number(l.minutes || 0), 0);
    document.getElementById("logSummaryText").textContent = `${TRACK_LABELS[activeTrack]} · 총 ${filtered.length}건 · 누적 ${formatMinutes(totalMin)}`;

    if (filtered.length === 0) {
      listEl.innerHTML = `<p class="empty-state">아직 기록된 학습 로그가 없습니다. 타이머를 돌리거나 직접 추가해 보세요!</p>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((l) => {
        if (editingLogId === l.id) {
          return `
            <div class="log-item">
              <div class="log-edit-inline">
                <span class="log-date">${escapeHtml(l.date)}</span>
                <input type="number" id="editLogMin_${l.id}" min="1" max="720" value="${l.minutes}" />
                <input type="text" id="editLogMemo_${l.id}" value="${escapeHtml(l.memo)}" />
                <button class="btn btn-primary btn-sm" data-save-log="${l.id}">저장</button>
                <button class="btn btn-ghost btn-sm" data-cancel-log="${l.id}">취소</button>
              </div>
            </div>
          `;
        }
        return `
          <div class="log-item">
            <div class="log-main">
              <span class="log-date">${escapeHtml(l.date)}</span>
              <span class="log-duration">${l.minutes}분</span>
              <span class="log-memo">${escapeHtml(l.memo)}</span>
            </div>
            <div class="log-actions">
              <button class="btn btn-ghost btn-sm" data-edit-log="${l.id}">편집</button>
              <button class="btn-danger-text" data-del-log="${l.id}">삭제</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function initTimerAndLogs() {
    document.getElementById("logDate").value = toLocalDateStr();

    const startBtn = document.getElementById("timerStartBtn");
    const pauseBtn = document.getElementById("timerPauseBtn");
    const resetBtn = document.getElementById("timerResetBtn");
    const saveBtn = document.getElementById("timerSaveBtn");

    document.querySelectorAll(".timer-presets .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        if (timerInterval) return;
        document.querySelectorAll(".timer-presets .chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        timerDurationSec = Number(chip.dataset.minutes) * 60;
        timerRemainingSec = timerDurationSec;
        updateTimerDisplay();
      });
    });

    startBtn.addEventListener("click", () => {
      if (timerInterval) return;
      startBtn.disabled = true;
      pauseBtn.disabled = false;
      timerInterval = setInterval(() => {
        if (timerRemainingSec > 0) {
          timerRemainingSec -= 1;
          updateTimerDisplay();
        } else if (activeTrack === "beauty") {
      listEl.innerHTML = `
        <li class="roadmap-item">
          <span class="roadmap-badge">🥗 식단 · 공복</span>
          <div>
            <strong>건강하게 가벼워지기</strong>
            <p>야식 줄이기, 단백질 챙기기, 하루 물 8잔 마시기</p>
          </div>
        </li>
        <li class="roadmap-item">
          <span class="roadmap-badge">🏃 운동 · 스트레칭</span>
          <div>
            <strong>매일 20~30분 몸 움직이기</strong>
            <p>운동 타이머로 유산소·홈트·스트레칭 시간을 꾸준히 기록해 보세요!</p>
          </div>
        </li>
      `;
    } else {
          clearInterval(timerInterval);
          timerInterval = null;
          startBtn.disabled = false;
          pauseBtn.disabled = true;
          const mins = Math.round(timerDurationSec / 60);
          addStudyLog(toLocalDateStr(), activeTrack, mins, `집중 타이머 완료 (${mins}분)`);
          timerRemainingSec = timerDurationSec;
          updateTimerDisplay();
          alert(`${mins}분 집중 타이머 완료! 학습 로그에 저장되었습니다 ✨`);
        }
      }, 1000);
    });

    pauseBtn.addEventListener("click", () => {
      if (!timerInterval) return;
      clearInterval(timerInterval);
      timerInterval = null;
      startBtn.disabled = false;
      pauseBtn.disabled = true;
    });

    resetBtn.addEventListener("click", () => {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
      startBtn.disabled = false;
      pauseBtn.disabled = true;
      timerRemainingSec = timerDurationSec;
      updateTimerDisplay();
    });

    saveBtn.addEventListener("click", () => {
      const elapsedSec = timerDurationSec - timerRemainingSec;
      const mins = Math.max(1, Math.round(elapsedSec / 60));
      addStudyLog(toLocalDateStr(), activeTrack, mins, `타이머 학습 기록 (${mins}분)`);
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
      startBtn.disabled = false;
      pauseBtn.disabled = true;
      timerRemainingSec = timerDurationSec;
      updateTimerDisplay();
    });

    document.getElementById("manualLogForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const date = document.getElementById("logDate").value;
      const minutes = document.getElementById("logMinutes").value;
      const memo = document.getElementById("logMemo").value.trim();
      if (!date || !minutes || !memo) return;

      addStudyLog(date, activeTrack, minutes, memo);
      document.getElementById("logMinutes").value = "";
      document.getElementById("logMemo").value = "";
    });

    document.getElementById("studyLogsList").addEventListener("click", (e) => {
      const editId = e.target.dataset.editLog;
      const saveId = e.target.dataset.saveLog;
      const cancelId = e.target.dataset.cancelLog;
      const delId = e.target.dataset.delLog;

      if (editId) {
        editingLogId = editId;
        renderLogs();
      } else if (cancelId) {
        editingLogId = null;
        renderLogs();
      } else if (saveId) {
        const minEl = document.getElementById(`editLogMin_${saveId}`);
        const memoEl = document.getElementById(`editLogMemo_${saveId}`);
        const target = state.logs.find((l) => l.id === saveId);
        if (target && minEl && memoEl && memoEl.value.trim()) {
          target.minutes = Math.max(1, Number(minEl.value) || target.minutes);
          target.memo = memoEl.value.trim();
          saveState();
        }
        editingLogId = null;
        renderLogs();
        renderDashboard();
      } else if (delId) {
        state.logs = state.logs.filter((l) => l.id !== delId);
        if (editingLogId === delId) editingLogId = null;
        saveState();
        renderLogs();
        renderDashboard();
      }
    });
  }

  // --- Beauty: Weight Tracking, Diet Calories, Weekly Workouts ---
  let selectedWorkoutType = "유산소";

  function renderMonthDataCalendar(containerId, valueMap, suffix = "", monthOffset = 0) {
    const now = new Date();
    const targetMonth = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
    const year = targetMonth.getFullYear();
    const month = targetMonth.getMonth();
    const todayStr = toLocalDateStr(now);
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const dows = ["일", "월", "화", "수", "목", "금", "토"];

    let html = dows.map((d) => `<div class="data-cal-dow">${d}</div>`).join("");
    for (let i = 0; i < firstDay; i++) html += `<div class="data-cal-cell empty"></div>`;

    for (let day = 1; day <= daysInMonth; day++) {
      const ymd = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const val = valueMap.get(ymd);
      const cls = ["data-cal-cell"];
      if (ymd === todayStr) cls.push("is-today");
      if (val !== undefined) cls.push("has-val");
      html += `
        <div class="${cls.join(" ")}" title="${ymd}${val !== undefined ? `: ${val}${suffix}` : ""}">
          <span class="data-cal-day">${day}</span>
          <span class="data-cal-val">${val !== undefined ? val : ""}</span>
        </div>
      `;
    }
    document.getElementById(containerId).innerHTML = html;
  }

  function renderLineChart(svgId, points, unit) {
    const svg = document.getElementById(svgId);
    if (!svg) return;
    if (points.length === 0) {
      svg.innerHTML = `<text x="230" y="68" text-anchor="middle" fill="#8c7575" font-size="13">기록을 추가하면 그래프가 표시됩니다</text>`;
      return;
    }
    const vals = points.map((p) => p.val);
    const minV = Math.min(...vals) - 0.5;
    const maxV = Math.max(...vals) + 0.5;
    const span = maxV - minV || 1;
    const padX = 28;
    const padY = 20;
    const w = 460 - padX * 2;
    const h = 130 - padY * 2;

    const coords = points.map((p, i) => {
      const x = points.length === 1 ? 230 : padX + (i / (points.length - 1)) * w;
      const y = padY + h - ((p.val - minV) / span) * h;
      return { x, y, ...p };
    });

    const poly = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
    const dots = coords
      .map(
        (c) => `
        <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4.5" fill="var(--primary)" stroke="#fff" stroke-width="2" />
        <text x="${c.x.toFixed(1)}" y="${(c.y - 9).toFixed(1)}" text-anchor="middle" fill="var(--text)" font-size="10" font-weight="700">${c.val}${unit}</text>
        <text x="${c.x.toFixed(1)}" y="124" text-anchor="middle" fill="var(--text-muted)" font-size="9">${c.label}</text>
      `
      )
      .join("");

    svg.innerHTML = `
      <polyline points="${poly}" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      ${dots}
    `;
  }

  function renderBarChart(svgId, points) {
    const svg = document.getElementById(svgId);
    if (!svg) return;
    if (points.length === 0) {
      svg.innerHTML = `<text x="230" y="68" text-anchor="middle" fill="#8c7575" font-size="13">식단을 기록하면 칼로리 그래프가 표시됩니다</text>`;
      return;
    }
    const maxV = Math.max(...points.map((p) => p.val), 500);
    const padX = 24;
    const usableW = 460 - padX * 2;
    const barSlot = usableW / points.length;
    const barW = Math.min(34, barSlot * 0.58);

    svg.innerHTML = points
      .map((p, i) => {
        const bh = Math.max(6, Math.round((p.val / maxV) * 82));
        const x = padX + i * barSlot + (barSlot - barW) / 2;
        const y = 104 - bh;
        return `
          <rect x="${x.toFixed(1)}" y="${y}" width="${barW.toFixed(1)}" height="${bh}" rx="6" fill="var(--primary)" opacity="0.88" />
          <text x="${(x + barW / 2).toFixed(1)}" y="${y - 5}" text-anchor="middle" fill="var(--text)" font-size="10" font-weight="700">${p.val}</text>
          <text x="${(x + barW / 2).toFixed(1)}" y="122" text-anchor="middle" fill="var(--text-muted)" font-size="9">${p.label}</text>
        `;
      })
      .join("");
  }

  function renderBeautyWeight() {
    const logs = [...state.beauty.weightLogs].sort((a, b) => a.date.localeCompare(b.date));
    const map = new Map(logs.map((l) => [l.date, Number(l.kg).toFixed(1)]));
    const now = new Date();
    const viewDate = new Date(now.getFullYear(), now.getMonth() + beautyWeightOffset, 1);
    document.getElementById("weightCalTitle").textContent = `📅 ${viewDate.getFullYear()}년 ${viewDate.getMonth() + 1}월 체중`;
    renderMonthDataCalendar("weightCalendarGrid", map, "kg", beautyWeightOffset);

    const avg = logs.length ? (logs.reduce((s, l) => s + Number(l.kg), 0) / logs.length).toFixed(1) : "-";
    document.getElementById("weightAvgLabel").textContent = `평균 ${avg} kg`;
    document.getElementById("weightCountLabel").textContent = `${logs.length}건`;

    const recent10 = logs.slice(-10).map((l) => ({ label: l.date.slice(5), val: Number(l.kg) }));
    renderLineChart("weightChartSvg", recent10, "");

    const listEl = document.getElementById("weightLogList");
    if (logs.length === 0) {
      listEl.innerHTML = `<p class="empty-state">아직 공복 체중 기록이 없어요.</p>`;
      return;
    }
    listEl.innerHTML = [...logs]
      .reverse()
      .map(
        (l) => `
        <div class="log-item">
          <div class="log-main">
            <span class="log-date">${escapeHtml(l.date)}</span>
            <span class="log-duration">${Number(l.kg).toFixed(1)} kg</span>
          </div>
          <button class="btn-danger-text" data-del-weight="${l.date}">삭제</button>
        </div>
      `
      )
      .join("");
  }

  function renderBeautyMeals() {
    const meals = [...state.beauty.meals].sort((a, b) => a.date.localeCompare(b.date));
    const map = new Map(meals.map((m) => [m.date, `${m.totalKcal}`]));
    const now = new Date();
    const viewDate = new Date(now.getFullYear(), now.getMonth() + beautyMealOffset, 1);
    document.getElementById("mealCalTitle").textContent = `📅 ${viewDate.getFullYear()}년 ${viewDate.getMonth() + 1}월 칼로리`;
    renderMonthDataCalendar("mealCalendarGrid", map, " kcal", beautyMealOffset);

    const avg = meals.length ? Math.round(meals.reduce((s, m) => s + Number(m.totalKcal || 0), 0) / meals.length) : "-";
    document.getElementById("mealAvgLabel").textContent = `일평균 ${avg === "-" ? "-" : avg.toLocaleString()} kcal`;
    document.getElementById("mealCountLabel").textContent = `${meals.length}일`;

    const recent10 = meals.slice(-10).map((m) => ({ label: m.date.slice(5), val: Number(m.totalKcal || 0) }));
    renderBarChart("mealChartSvg", recent10);

    const listEl = document.getElementById("mealLogList");
    if (meals.length === 0) {
      listEl.innerHTML = `<p class="empty-state">아직 기록된 식단이 없어요.</p>`;
      return;
    }
    listEl.innerHTML = [...meals]
      .reverse()
      .map((m) => {
        const parts = [];
        if (m.breakfast?.menu || m.breakfast?.kcal) parts.push(`아침: ${m.breakfast.menu || "-"} (${m.breakfast.kcal || 0})`);
        if (m.lunch?.menu || m.lunch?.kcal) parts.push(`점심: ${m.lunch.menu || "-"} (${m.lunch.kcal || 0})`);
        if (m.dinner?.menu || m.dinner?.kcal) parts.push(`저녁: ${m.dinner.menu || "-"} (${m.dinner.kcal || 0})`);
        return `
          <div class="log-item">
            <div class="log-main">
              <span class="log-date">${escapeHtml(m.date)}</span>
              <span class="log-duration">${m.totalKcal.toLocaleString()} kcal</span>
              <span class="log-memo">${escapeHtml(parts.join(" / "))}</span>
            </div>
            <button class="btn-danger-text" data-del-meal="${m.date}">삭제</button>
          </div>
        `;
      })
      .join("");
  }

  function renderBeautyWorkouts() {
    const goal = Number(state.beauty.workoutGoal || 4);
    const goalSelect = document.getElementById("workoutWeeklyGoal");
    if (goalSelect) goalSelect.value = String(goal);

    const weekItems = state.beauty.workouts.filter((w) => w.weekKey === THIS_WEEK_KEY);
    const cardioCnt = weekItems.filter((w) => w.type === "유산소").length;
    const strengthCnt = weekItems.filter((w) => w.type === "근력").length;

    document.getElementById("workoutGoalStatus").textContent = `${weekItems.length} / ${goal}회`;
    document.getElementById("workoutSummaryText").textContent = `이번 주 유산소 ${cardioCnt}회 · 근력 ${strengthCnt}회`;

    const slotsEl = document.getElementById("workoutSlots");
    slotsEl.innerHTML = Array.from({ length: goal }, (_, i) => {
      const done = weekItems[i];
      return `
        <div class="workout-slot ${done ? "done" : ""}">
          <span>${done ? (done.type === "유산소" ? "🏃" : "💪") : `${i + 1}회`}</span>
          <span>${done ? done.type : "미완료"}</span>
        </div>
      `;
    }).join("");

    const listEl = document.getElementById("workoutLogList");
    if (weekItems.length === 0) {
      listEl.innerHTML = `<p class="empty-state">이번 주 운동을 기록해서 목표 횟수를 채워보세요! 💪</p>`;
      return;
    }
    listEl.innerHTML = [...weekItems]
      .reverse()
      .map(
        (w) => `
        <div class="log-item">
          <div class="log-main">
            <span class="log-date">${escapeHtml(w.date)}</span>
            <span class="pill pill-pink">${w.type === "유산소" ? "🏃 유산소" : "💪 근력"}</span>
            <span class="log-memo">${escapeHtml(w.memo)}</span>
          </div>
          <button class="btn-danger-text" data-del-workout="${w.id}">삭제</button>
        </div>
      `
      )
      .join("");
  }

  function initBeautyFeatures() {
    const todayStr = toLocalDateStr();
    document.getElementById("weightDateInput").value = todayStr;
    document.getElementById("mealDateInput").value = todayStr;
    document.getElementById("workoutDateInput").value = todayStr;

    // Weight form
    document.getElementById("weightLogForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const date = document.getElementById("weightDateInput").value;
      const kg = Number(document.getElementById("weightKgInput").value);
      if (!date || !kg) return;
      const existing = state.beauty.weightLogs.find((l) => l.date === date);
      if (existing) existing.kg = kg;
      else state.beauty.weightLogs.push({ date, kg });
      state.beauty.currentKg = String(kg);
      saveState();
      document.getElementById("weightKgInput").value = "";
      renderBeautyWeight();
      renderDashboard();
    });

    document.getElementById("weightLogList").addEventListener("click", (e) => {
      const date = e.target.dataset.delWeight;
      if (!date) return;
      state.beauty.weightLogs = state.beauty.weightLogs.filter((l) => l.date !== date);
      saveState();
      renderBeautyWeight();
      renderDashboard();
    });

    // Breakfast toggle + Meal form
    const toggleBfBtn = document.getElementById("toggleBreakfastBtn");
    const bfFields = document.getElementById("breakfastFields");
    toggleBfBtn.addEventListener("click", () => {
      const isHidden = bfFields.classList.toggle("hidden");
      toggleBfBtn.textContent = isHidden ? "+ 아침 추가" : "- 아침 안 먹음";
      if (isHidden) {
        document.getElementById("mealBreakfastMenu").value = "";
        document.getElementById("mealBreakfastKcal").value = "";
      }
    });

    document.getElementById("dietMealForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const date = document.getElementById("mealDateInput").value;
      if (!date) return;
      const bfMenu = document.getElementById("mealBreakfastMenu").value.trim();
      const bfKcal = Number(document.getElementById("mealBreakfastKcal").value || 0);
      const lnMenu = document.getElementById("mealLunchMenu").value.trim();
      const lnKcal = Number(document.getElementById("mealLunchKcal").value || 0);
      const dnMenu = document.getElementById("mealDinnerMenu").value.trim();
      const dnKcal = Number(document.getElementById("mealDinnerKcal").value || 0);
      const totalKcal = bfKcal + lnKcal + dnKcal;

      const entry = {
        date,
        breakfast: { menu: bfMenu, kcal: bfKcal },
        lunch: { menu: lnMenu, kcal: lnKcal },
        dinner: { menu: dnMenu, kcal: dnKcal },
        totalKcal,
      };
      const idx = state.beauty.meals.findIndex((m) => m.date === date);
      if (idx >= 0) state.beauty.meals[idx] = entry;
      else state.beauty.meals.push(entry);
      saveState();

      ["mealBreakfastMenu", "mealBreakfastKcal", "mealLunchMenu", "mealLunchKcal", "mealDinnerMenu", "mealDinnerKcal"].forEach(
        (id) => (document.getElementById(id).value = "")
      );
      renderBeautyMeals();
      renderDashboard();
    });

    document.getElementById("mealLogList").addEventListener("click", (e) => {
      const date = e.target.dataset.delMeal;
      if (!date) return;
      state.beauty.meals = state.beauty.meals.filter((m) => m.date !== date);
      saveState();
      renderBeautyMeals();
      renderDashboard();
    });

    // Weekly workouts
    document.getElementById("workoutWeeklyGoal").addEventListener("change", (e) => {
      state.beauty.workoutGoal = Number(e.target.value);
      saveState();
      renderBeautyWorkouts();
      renderDashboard();
    });

    document.getElementById("workoutTypeToggle").addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      document.querySelectorAll("#workoutTypeToggle .chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      selectedWorkoutType = btn.dataset.wtype;
    });

    document.getElementById("workoutForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const date = document.getElementById("workoutDateInput").value;
      const memo = document.getElementById("workoutMemoInput").value.trim();
      if (!date || !memo) return;
      state.beauty.workouts.push({
        id: "wo_" + Date.now(),
        date,
        weekKey: THIS_WEEK_KEY,
        type: selectedWorkoutType,
        memo,
      });
      saveState();
      document.getElementById("workoutMemoInput").value = "";
      renderBeautyWorkouts();
      renderDashboard();
    });

    document.getElementById("workoutLogList").addEventListener("click", (e) => {
      const id = e.target.dataset.delWorkout;
      if (!id) return;
      state.beauty.workouts = state.beauty.workouts.filter((w) => w.id !== id);
      saveState();
      renderBeautyWorkouts();
      renderDashboard();
    });
  }

  // --- Backup & Restore ---
  function initBackup() {
    document.getElementById("exportBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `study-backup-${toLocalDateStr()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById("importInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!Array.isArray(parsed.stages) || !Array.isArray(parsed.tasks) || !Array.isArray(parsed.notes) || !Array.isArray(parsed.logs)) {
            alert("올바른 백업 파일 형식이 아닙니다.");
            return;
          }
          state = parsed;
          saveState();
          renderDashboard();
          renderWeeklyChecklist();
          renderLogs();
          alert("학습 데이터를 성공적으로 복원했습니다.");
        } catch {
          alert("파일을 읽는 중 오류가 발생했습니다.");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });
  }

  function initCalendarNav() {
    document.getElementById("dashCalPrev").addEventListener("click", () => {
      dashCalOffset -= 1;
      renderCalendars(toLocalDateStr());
    });
    document.getElementById("dashCalNext").addEventListener("click", () => {
      dashCalOffset += 1;
      renderCalendars(toLocalDateStr());
    });
    document.getElementById("dashCalToday").addEventListener("click", () => {
      dashCalOffset = 0;
      renderCalendars(toLocalDateStr());
    });
    document.getElementById("weightCalPrev").addEventListener("click", () => {
      beautyWeightOffset -= 1;
      renderBeautyWeight();
    });
    document.getElementById("weightCalNext").addEventListener("click", () => {
      beautyWeightOffset += 1;
      renderBeautyWeight();
    });
    document.getElementById("mealCalPrev").addEventListener("click", () => {
      beautyMealOffset -= 1;
      renderBeautyMeals();
    });
    document.getElementById("mealCalNext").addEventListener("click", () => {
      beautyMealOffset += 1;
      renderBeautyMeals();
    });
    window.addEventListener("resize", () => renderCalendars(toLocalDateStr()));
  }

  // --- Init ---
  initTheme();
  applyTrackTheme(activeTrack);
  initCheer();
  initTabs();
  initSidebarTracks();
  initTargetDates();
  initCalendarNav();
  initWeeklyChecklist();
  initTimerAndLogs();
  initBeautyFeatures();
  initBackup();

  renderDashboard();
  renderWeeklyChecklist();
  renderLogs();
  renderBeautyWeight();
  renderBeautyMeals();
  renderBeautyWorkouts();
  updateTimerDisplay();
})();
