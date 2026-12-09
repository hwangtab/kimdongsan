export type Release = {
  year: string;
  date: string;
  title: string;
  titleEn: string;
  titleJa: string;
  type: string;
  typeEn: string;
  typeJa: string;
  role: string;
  roleEn: string;
  roleJa: string;
  note: string;
  noteEn: string;
  noteJa: string;
  art?: string;
  current?: boolean;
};

export const DISCOGRAPHY: Release[] = [
  {
    year: "2026",
    date: "2026.11.17",
    title: "김동산과 블루이웃",
    titleEn: "Kim Dongsan & Blueeewoot",
    titleJa: "キム・ドンサンとブルーイーウット",
    type: "정규 1집",
    typeEn: "Studio album",
    typeJa: "1stアルバム",
    role: "김동산과 블루이웃",
    roleEn: "Kim Dongsan & Blueeewoot",
    roleJa: "キム・ドンサンとブルーイーウット",
    note: "8트랙, 45:05. 애프터눈. 첫 정규앨범.",
    noteEn: "8 tracks, 45:05. Afternoon. The band's first full-length album.",
    noteJa:
      "8トラック、45:05。アフタヌーン。初のフルアルバム。",
    art: "/images/album/cover-1000.jpg",
    current: true,
  },
  {
    year: "2024",
    date: "2024.12.20",
    title: "물결",
    titleEn: "Ripples",
    titleJa: "波紋",
    type: "싱글",
    typeEn: "Single",
    typeJa: "シングル",
    role: "김동산과 블루이웃",
    roleEn: "Kim Dongsan & Blueeewoot",
    roleJa: "キム・ドンサンとブルーイーウット",
    note: "2010년의 반핵 노래를 밴드 편곡으로 다시 녹음했다. 2026년 정규앨범에도 실렸다.",
    noteEn:
      "The 2010 anti-nuclear song, rearranged by the band. It returns on the 2026 album.",
    noteJa:
      "2010年の反核の歌をバンド編曲で録り直した。2026年のフルアルバムにも収録。",
  },
  {
    year: "2025",
    date: "2025.02.07",
    title: "이름을 모르는 먼 곳의 그대에게",
    titleEn: "To You in a Distant Place Whose Name I Don't Know",
    titleJa: "名前も知らない遠くのあなたへ",
    type: "컴필레이션",
    typeEn: "Compilation",
    typeJa: "コンピレーション",
    role: "참여 — 〈물결〉",
    roleEn: "Featured — 'Ripples'",
    roleJa: "参加 — 〈波紋〉",
    note: "강정피스앤뮤직캠프. 12팀이 전쟁과 폭력에 반대하며 만든 음반. 2024년 10월 CD로 먼저 완판되고 2025년 2월 7일 음원으로 발매됐다.",
    noteEn:
      "Gangjeong Peace Music Camp. Twelve acts against war and violence. The CD sold out in October 2024; the digital release followed on 7 February 2025.",
    noteJa:
      "カンジョン・ピース・アンド・ミュージック・キャンプ。12組が戦争と暴力に反対してつくった音盤。2024年10月にCDで先に完売し、2025年2月7日に音源で発売された。",
  },
  {
    year: "2018",
    date: "2018.01.22",
    title: "서울·수원 이야기",
    titleEn: "Seoul · Suwon Stories",
    titleJa: "ソウル・水原の物語",
    type: "정규 1집",
    typeEn: "Studio album",
    typeJa: "1stアルバム",
    role: "출장작곡가 김동산",
    roleEn: "Kim Dongsan",
    roleJa: "出張作曲家キム・ドンサン",
    note: "원 마이크, 원 테이크. 제16회 한국대중음악상 최우수 포크 음반 후보.",
    noteEn:
      "One microphone, one take. Nominated for Best Folk Album at the 16th Korean Music Awards.",
    noteJa:
      "ワンマイク、ワンテイク。第16回韓国大衆音楽賞 最優秀フォークアルバム候補。",
  },
  {
    year: "2017",
    date: "2017.12.11",
    title: "새 민중음악 선곡집 Vol.2 — 연대의 노래",
    titleEn: "New Folk Music Selection Vol.2 — Songs of Solidarity",
    titleJa: "新しい民衆音楽選曲集 Vol.2 — 連帯の歌",
    type: "컴필레이션",
    typeEn: "Compilation",
    typeJa: "コンピレーション",
    role: "참여 — 〈연대의 노래〉",
    roleEn: "Featured — 'A Song of Solidarity'",
    roleJa: "参加 — 〈連帯の歌〉",
    note: "성주 소성리 사드 배치 반대 투쟁 현장에서 정진석을 인터뷰해 만든 곡이 실렸다.",
    noteEn:
      "Includes 'A Song of Solidarity', made from an interview with Jeong Jin-seok at the Seongju Soseong-ri struggle against THAAD.",
    noteJa:
      "ソンジュ・ソソンリのTHAAD配備反対闘争の現場でチョン・ジンソクをインタビューしてつくった曲が収録された。",

  },
  {
    year: "2016",
    date: "2016.10.05",
    title: "젠트리피케이션",
    titleEn: "Gentrification",
    titleJa: "ジェントリフィケーション",
    type: "컴필레이션",
    typeEn: "Compilation",
    typeJa: "コンピレーション",
    role: "참여 — 〈수원 지동 29길〉, 〈통영생선구이 블루스〉",
    roleEn: "Featured — 'Suwon Jidong 29-gil', 'Tongyeong Grilled Fish Blues'",
    roleJa: "参加 — 〈水原チドン29キル〉、〈統営の焼き魚ブルース〉",
    note: "자립음악생산조합. 제14회 한국대중음악상 선정위원회 특별상 공동 수상.",
    noteEn:
      "Independent Music Producers' Cooperative. Shared special jury award at the 14th Korean Music Awards.",
    noteJa:
      "自立音楽生産組合。第14回韓国大衆音楽賞 選定委員特別賞 共同受賞。",
  },
  {
    year: "2016",
    date: "2016.02.18",
    title: "테이크아웃드로잉 컴필레이션",
    titleEn: "Takeout Drawing Compilation",
    titleJa: "テイクアウト・ドローイング・コンピレーション",
    type: "컴필레이션",
    typeEn: "Compilation",
    typeJa: "コンピレーション",
    role: "참여 — 〈Game, Invisible Enemy〉",
    roleEn: "Featured — 'Game, Invisible Enemy'",
    roleJa: "参加 — 〈Game, Invisible Enemy〉",
    note: "한남동 카페 ‘테이크아웃드로잉’이 건물주와 겪은 갈등을 기록한 음반. 카페 안에서 녹음했고, 김동산은 운영진의 사연을 듣고 30분 만에 〈Game, Invisible Enemy〉를 만들었다.",
    noteEn:
      "A record of the Hannam-dong cafe Takeout Drawing's conflict with its landlord, recorded inside the cafe. Kim Dongsan made 'Game, Invisible Enemy' in thirty minutes after hearing the staff's story.",
    noteJa:
      "ハンナム洞のカフェ「テイクアウト・ドローイング」が建物の持ち主と経験した葛藤を記録した音盤。カフェの中で録音し、キム・ドンサンは運営陣の話を聞いて30分で〈Game, Invisible Enemy〉をつくった。",
  },
];
