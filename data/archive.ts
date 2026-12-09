export type ArchivePhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  altEn: string;
  altJa: string;
  caption: string;
  captionEn: string;
  captionJa: string;
  credit: string;
  creditEn: string;
  creditJa: string;
  href: string;
};

const VOP = "http://www.vop.co.kr/A00001264570.html";
const OM = "https://star.ohmynews.com/NWS_Web/OhmyStar/at_pg_m.aspx?CNTN_CD=A0002483002";

export const ARCHIVE: ArchivePhoto[] = [
  {
    src: "/images/archive/long-player-2018.webp",
    width: 800,
    height: 450,
    alt: "LP와 중고 물건이 가득한 롱플레이어 안에 서 있는 김동산",
    altEn: "Kim Dongsan standing inside Long Player, surrounded by records",
    altJa: "LPと中古品でいっぱいのロングプレイヤーの中に立つキム・ドンサン",
    caption: "롱플레이어에서, 2018",
    captionEn: "At Long Player, 2018",
    captionJa: "ロングプレイヤーにて、2018",
    credit: "민중의소리",
    creditEn: "Voice of the People",
    creditJa: "民衆の声",
    href: VOP,
  },
  {
    src: "/images/archive/live-2018.webp",
    width: 800,
    height: 499,
    alt: "기타를 치며 눈을 감고 노래하는 김동산",
    altEn: "Kim Dongsan singing with his eyes closed, playing guitar",
    altJa: "ギターを弾き、目を閉じて歌うキム・ドンサン",
    caption: "공연 중",
    captionEn: "Performing",
    captionJa: "公演中",
    credit: "김동산 씨 영상 캡처 / 민중의소리",
    creditEn: "Video still courtesy of Kim Dongsan / Voice of the People",
    creditJa: "キム・ドンサン氏の映像キャプチャ / 民衆の声",
    href: VOP,
  },
  {
    src: "/images/archive/shop-2018.webp",
    width: 800,
    height: 450,
    alt: "LP와 중고 물건, 오래된 라디오가 가득한 롱플레이어 내부",
    altEn: "The interior of Long Player, filled with LPs and old objects",
    altJa: "LPと中古品、古いラジオでいっぱいのロングプレイヤー店内",
    caption: "롱플레이어, 2018",
    captionEn: "Long Player, 2018",
    captionJa: "ロングプレイヤー、2018",
    credit: "민중의소리",
    creditEn: "Voice of the People",
    creditJa: "民衆の声",
    href: VOP,
  },
  {
    src: "/images/archive/suwon-2018-1.webp",
    width: 600,
    height: 450,
    alt: "더블베이스와 기타로 연주하는 김동산과 정수민",
    altEn: "Kim Dongsan and Jung Su-min performing with guitar and double bass",
    altJa: "ダブルベースとギターで演奏するキム・ドンサンとチョン・スミン",
    caption: "수원시평생학습관 공연, 2018",
    captionEn: "Suwon Lifelong Learning Center, 2018",
    captionJa: "水原市生涯学習館 公演、2018",
    credit: "시민기획단 나침반 / 오마이뉴스",
    creditEn: "Citizen Planning Group Compass / OhmyNews",
    creditJa: "市民企画団ナチムバン / オーマイニュース",
    href: OM,
  },
  {
    src: "/images/archive/suwon-2018-2.webp",
    width: 600,
    height: 451,
    alt: "드럼, 더블베이스, 기타가 함께한 수원 공연 무대",
    altEn: "A Suwon stage with drums, double bass and guitar",
    altJa: "ドラム、ダブルベース、ギターがそろった水原公演のステージ",
    caption: "감수성 올림 2강, 2018",
    captionEn: "Sensitivity Raising, 2018",
    captionJa: "感性を高める 第2講、2018",
    credit: "시민기획단 나침반 / 오마이뉴스",
    creditEn: "Citizen Planning Group Compass / OhmyNews",
    creditJa: "市民企画団ナチムバン / オーマイニュース",
    href: OM,
  },
  {
    src: "/images/archive/suwon-2018-3.webp",
    width: 600,
    height: 337,
    alt: "바닥에 앉아 공연을 바라보는 관객들",
    altEn: "An audience watching the performance from the floor",
    altJa: "床に座って公演を見つめる観客たち",
    caption: "공연을 보는 사람들, 2018",
    captionEn: "The audience, 2018",
    captionJa: "公演を見る人々、2018",
    credit: "시민기획단 나침반 / 오마이뉴스",
    creditEn: "Citizen Planning Group Compass / OhmyNews",
    creditJa: "市民企画団ナチムバン / オーマイニュース",
    href: OM,
  },
];

/**
 * 2026 쇼케이스 실황 — 2026-12-04 청년문화공간 ju 다리소극장.
 *
 * 촬영 김한울. 사용 허락받음(2026-12-09 확인).
 * 원본 5000px는 media-src/showcase-2026-12-04/에 있고 git 제외 대상이다.
 * 웹에는 1400px·800px만 둔다.
 */
export const SHOWCASE_2026: ArchivePhoto[] = [
  {
    src: "/images/live/2026-12-04/showcase-031-1400.jpg",
    width: 1400,
    height: 1050,
    alt: "붉은 셔츠를 입고 텔레캐스터를 연주하며 노래하는 김동산",
    altEn: "Kim Dongsan singing and playing a Telecaster in a rust-coloured shirt",
    altJa: "赤いシャツでテレキャスターを弾きながら歌うキム・ドンサン",
    caption: "발매 쇼케이스, 2026.12.04",
    captionEn: "Release showcase, 4 December 2026",
    captionJa: "発売ショーケース、2026.12.04",
    credit: "김한울",
    creditEn: "Kim Han-ul",
    creditJa: "キム・ハヌル",
    href: "",
  },
  {
    src: "/images/live/2026-12-04/showcase-044-1400.jpg",
    width: 1400,
    height: 1050,
    alt: "드럼·베이스·기타·키보드 네 사람이 함께 연주하는 무대",
    altEn: "Four musicians on stage — drums, bass, guitar and keyboard",
    altJa: "ドラム・ベース・ギター・キーボードの4人が一緒に演奏するステージ",
    caption: "네 사람이 전곡을 연주한다",
    captionEn: "Four people play every track",
    captionJa: "4人が全曲を演奏する",
    credit: "김한울",
    creditEn: "Kim Han-ul",
    creditJa: "キム・ハヌル",
    href: "",
  },
  {
    src: "/images/live/2026-12-04/showcase-017-1400.jpg",
    width: 1400,
    height: 1050,
    alt: "눈을 감고 노래하는 김동산, 뒤로 드럼이 보인다",
    altEn: "Kim Dongsan singing with his eyes closed, drums behind him",
    altJa: "目を閉じて歌うキム・ドンサン、後ろにドラムが見える",
    caption: "발매 쇼케이스, 2026.12.04",
    captionEn: "Release showcase, 4 December 2026",
    captionJa: "発売ショーケース、2026.12.04",
    credit: "김한울",
    creditEn: "Kim Han-ul",
    creditJa: "キム・ハヌル",
    href: "",
  },
  {
    src: "/images/live/2026-12-04/showcase-023-1400.jpg",
    width: 1400,
    height: 1050,
    alt: "통기타를 잡고 눈을 감은 채 노래하는 김동산",
    altEn: "Kim Dongsan singing with his eyes closed, acoustic guitar in hand",
    altJa: "アコースティックギターを手に、目を閉じて歌うキム・ドンサン",
    caption: "통기타로 부른 곡",
    captionEn: "Sung with an acoustic guitar",
    captionJa: "アコースティックギターで歌った曲",
    credit: "김한울",
    creditEn: "Kim Han-ul",
    creditJa: "キム・ハヌル",
    href: "",
  },
];
