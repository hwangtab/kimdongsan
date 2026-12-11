export type Video = {
  id: string;
  title: string;
  titleEn: string;
  titleJa: string;
  venue: string;
  venueEn: string;
  venueJa: string;
  date: string;
  note: string;
  noteEn: string;
  noteJa: string;
};

export const VIDEOS: Video[] = [
  {
    id: "ejTPpS71nX8",
    title: "이름을 모르는 먼 곳의 그대에게 — 서울 쇼케이스",
    titleEn: "To You in a Distant Place… Seoul showcase",
    titleJa: "《名前も知らない遠くのあなたへ》— ソウル・ショーケース",
    venue: "스페이스 한강",
    venueEn: "Space Hangang",
    venueJa: "スペース・ハンガン",
    date: "2024.11.02",
    note: "강정피스앤뮤직캠프 컴필레이션 발매 기념 무대.",
    noteEn: "The Seoul showcase for the Gangjeong Peace Music Camp compilation.",
    noteJa: "カンジョン・ピース・アンド・ミュージック・キャンプのコンピレーション発売記念ステージ。",
  },
  {
    id: "kMT7Fjzjlpo",
    title: "풍천리 잣나무골 음악회",
    titleEn: "Pungcheon-ri Pine Nut Valley Concert",
    titleJa: "プンチョン里 ジャッナムゴルの音楽会",
    venue: "풍천리 잣나무골",
    venueEn: "Pungcheon-ri",
    venueJa: "プンチョン里 ジャッナムゴル",
    date: "2025.07.12",
    note: "양수발전소를 막아내려는 마을 음악회와 잔치.",
    noteEn: "A village concert against the pumped-storage plant.",
    noteJa: "揚水発電所を止めようとする村の音楽会と宴。",
  },
  {
    id: "FFkb2KC6StY",
    title: "통영생선구이 블루스 @생기스튜디오",
    titleEn: "Tongyeong Grilled Fish Blues @Saenggi Studio",
    titleJa: "統営の焼き魚ブルース @センギスタジオ",
    venue: "생기 스튜디오",
    venueEn: "Saenggi Studio",
    venueJa: "センギスタジオ",
    date: "2026.02.07",
    note: "Old Roots, New Voices 시리즈 라이브.",
    noteEn: "A live session from the Old Roots, New Voices series.",
    noteJa: "Old Roots, New Voices シリーズのライブ。",
  },
  {
    id: "tAXXMUQ4pqQ",
    title: "통영생선구이 블루스 @통영생선구이",
    titleEn: "Tongyeong Grilled Fish Blues @Tongyeong Grilled Fish",
    titleJa: "統営の焼き魚ブルース @統営焼き魚",
    venue: "서촌 통영생선구이",
    venueEn: "Tongyeong Grilled Fish, Seochon",
    venueJa: "西村の統営焼き魚",
    date: "",
    note: "노래의 주인이 된 가게에서 부른 버전.",
    noteEn: "Performed in the restaurant that became the song.",
    noteJa: "歌の持ち主になった店で歌ったバージョン。",
  },
  {
    id: "y0D-6toey8k",
    title: "돈으로 살 수 없는 것 @궁중족발",
    titleEn: "What Money Cannot Buy @Gungjung Jokbal",
    titleJa: "お金では買えないもの @クンジュンジョクパル",
    venue: "서촌 궁중족발",
    venueEn: "Gungjung Jokbal, Seochon",
    venueJa: "西村のクンジュンジョクパル",
    date: "2018.02",
    note: "가게에서 원테이크로 녹음한 라이브 클립. 앨범 버전은 2026년 밴드와 스튜디오에서 새로 녹음했다.",
    noteEn: "A one-take live clip recorded in the restaurant. The album version was newly recorded in the studio with the band in 2026.",
    noteJa: "店でワンテイク録音したライブクリップ。アルバム版は2026年にバンドとスタジオで新たに録音した。",
  },
];
