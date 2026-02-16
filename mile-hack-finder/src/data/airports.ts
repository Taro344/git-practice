import type { Airport } from '../types';

/**
 * ANA国際線特典航空券のゾーン分類:
 * Zone 1: 日本国内
 * Zone 2: 韓国
 * Zone 3: アジア1 (中国, 香港, 台湾, マカオ, フィリピン)
 * Zone 4: アジア2 (東南アジア: タイ, シンガポール, ベトナム, マレーシア, ミャンマー, カンボジア, インド)
 * Zone 5: ハワイ
 * Zone 6: 北米 (アメリカ本土, カナダ, メキシコ)
 * Zone 7: ヨーロッパ (イギリス, フランス, ドイツ, イタリア等)
 * Zone 8: オセアニア (オーストラリア, ニュージーランド)
 * Zone 9: 中東 (トルコ, UAE等)
 * Zone 10: その他 (アフリカ, 南米等)
 */

export const airports: Airport[] = [
  // Zone 1: 日本
  { code: 'NRT', nameJa: '成田', nameEn: 'Narita', city: '東京', country: '日本', zone: 1 },
  { code: 'HND', nameJa: '羽田', nameEn: 'Haneda', city: '東京', country: '日本', zone: 1 },
  { code: 'KIX', nameJa: '関西', nameEn: 'Kansai', city: '大阪', country: '日本', zone: 1 },
  { code: 'NGO', nameJa: '中部', nameEn: 'Chubu Centrair', city: '名古屋', country: '日本', zone: 1 },
  { code: 'CTS', nameJa: '新千歳', nameEn: 'New Chitose', city: '札幌', country: '日本', zone: 1 },
  { code: 'FUK', nameJa: '福岡', nameEn: 'Fukuoka', city: '福岡', country: '日本', zone: 1 },
  { code: 'OKA', nameJa: '那覇', nameEn: 'Naha', city: '沖縄', country: '日本', zone: 1 },

  // Zone 2: 韓国
  { code: 'ICN', nameJa: '仁川', nameEn: 'Incheon', city: 'ソウル', country: '韓国', zone: 2 },
  { code: 'GMP', nameJa: '金浦', nameEn: 'Gimpo', city: 'ソウル', country: '韓国', zone: 2 },
  { code: 'PUS', nameJa: '金海', nameEn: 'Gimhae', city: '釜山', country: '韓国', zone: 2 },

  // Zone 3: アジア1
  { code: 'PEK', nameJa: '北京首都', nameEn: 'Beijing Capital', city: '北京', country: '中国', zone: 3 },
  { code: 'PVG', nameJa: '上海浦東', nameEn: 'Shanghai Pudong', city: '上海', country: '中国', zone: 3 },
  { code: 'HKG', nameJa: '香港', nameEn: 'Hong Kong', city: '香港', country: '香港', zone: 3 },
  { code: 'TPE', nameJa: '桃園', nameEn: 'Taoyuan', city: '台北', country: '台湾', zone: 3 },
  { code: 'MNL', nameJa: 'ニノイ・アキノ', nameEn: 'Ninoy Aquino', city: 'マニラ', country: 'フィリピン', zone: 3 },

  // Zone 4: アジア2 (東南アジア)
  { code: 'BKK', nameJa: 'スワンナプーム', nameEn: 'Suvarnabhumi', city: 'バンコク', country: 'タイ', zone: 4 },
  { code: 'SIN', nameJa: 'チャンギ', nameEn: 'Changi', city: 'シンガポール', country: 'シンガポール', zone: 4 },
  { code: 'HAN', nameJa: 'ノイバイ', nameEn: 'Noi Bai', city: 'ハノイ', country: 'ベトナム', zone: 4 },
  { code: 'SGN', nameJa: 'タンソンニャット', nameEn: 'Tan Son Nhat', city: 'ホーチミン', country: 'ベトナム', zone: 4 },
  { code: 'KUL', nameJa: 'クアラルンプール', nameEn: 'Kuala Lumpur', city: 'クアラルンプール', country: 'マレーシア', zone: 4 },
  { code: 'CGK', nameJa: 'スカルノ・ハッタ', nameEn: 'Soekarno-Hatta', city: 'ジャカルタ', country: 'インドネシア', zone: 4 },
  { code: 'DEL', nameJa: 'インディラ・ガンディー', nameEn: 'Indira Gandhi', city: 'デリー', country: 'インド', zone: 4 },
  { code: 'BOM', nameJa: 'チャトラパティ・シヴァージー', nameEn: 'Chhatrapati Shivaji', city: 'ムンバイ', country: 'インド', zone: 4 },
  { code: 'RGN', nameJa: 'ヤンゴン', nameEn: 'Yangon', city: 'ヤンゴン', country: 'ミャンマー', zone: 4 },
  { code: 'PNH', nameJa: 'プノンペン', nameEn: 'Phnom Penh', city: 'プノンペン', country: 'カンボジア', zone: 4 },

  // Zone 5: ハワイ
  { code: 'HNL', nameJa: 'ダニエル・K・イノウエ', nameEn: 'Daniel K. Inouye', city: 'ホノルル', country: 'アメリカ(ハワイ)', zone: 5 },

  // Zone 6: 北米
  { code: 'LAX', nameJa: 'ロサンゼルス', nameEn: 'Los Angeles', city: 'ロサンゼルス', country: 'アメリカ', zone: 6 },
  { code: 'SFO', nameJa: 'サンフランシスコ', nameEn: 'San Francisco', city: 'サンフランシスコ', country: 'アメリカ', zone: 6 },
  { code: 'JFK', nameJa: 'ジョン・F・ケネディ', nameEn: 'John F. Kennedy', city: 'ニューヨーク', country: 'アメリカ', zone: 6 },
  { code: 'ORD', nameJa: "オヘア", nameEn: "O'Hare", city: 'シカゴ', country: 'アメリカ', zone: 6 },
  { code: 'IAD', nameJa: 'ダレス', nameEn: 'Dulles', city: 'ワシントンD.C.', country: 'アメリカ', zone: 6 },
  { code: 'SEA', nameJa: 'シアトル・タコマ', nameEn: 'Seattle-Tacoma', city: 'シアトル', country: 'アメリカ', zone: 6 },
  { code: 'YVR', nameJa: 'バンクーバー', nameEn: 'Vancouver', city: 'バンクーバー', country: 'カナダ', zone: 6 },
  { code: 'MEX', nameJa: 'メキシコシティ', nameEn: 'Mexico City', city: 'メキシコシティ', country: 'メキシコ', zone: 6 },
  { code: 'IAH', nameJa: 'ジョージ・ブッシュ', nameEn: 'George Bush', city: 'ヒューストン', country: 'アメリカ', zone: 6 },

  // Zone 7: ヨーロッパ
  { code: 'LHR', nameJa: 'ヒースロー', nameEn: 'Heathrow', city: 'ロンドン', country: 'イギリス', zone: 7 },
  { code: 'CDG', nameJa: 'シャルル・ド・ゴール', nameEn: 'Charles de Gaulle', city: 'パリ', country: 'フランス', zone: 7 },
  { code: 'FRA', nameJa: 'フランクフルト', nameEn: 'Frankfurt', city: 'フランクフルト', country: 'ドイツ', zone: 7 },
  { code: 'MUC', nameJa: 'ミュンヘン', nameEn: 'Munich', city: 'ミュンヘン', country: 'ドイツ', zone: 7 },
  { code: 'FCO', nameJa: 'フィウミチーノ', nameEn: 'Fiumicino', city: 'ローマ', country: 'イタリア', zone: 7 },
  { code: 'VIE', nameJa: 'ウィーン', nameEn: 'Vienna', city: 'ウィーン', country: 'オーストリア', zone: 7 },
  { code: 'ZRH', nameJa: 'チューリッヒ', nameEn: 'Zurich', city: 'チューリッヒ', country: 'スイス', zone: 7 },
  { code: 'BRU', nameJa: 'ブリュッセル', nameEn: 'Brussels', city: 'ブリュッセル', country: 'ベルギー', zone: 7 },

  // Zone 8: オセアニア
  { code: 'SYD', nameJa: 'シドニー', nameEn: 'Sydney', city: 'シドニー', country: 'オーストラリア', zone: 8 },
  { code: 'MEL', nameJa: 'メルボルン', nameEn: 'Melbourne', city: 'メルボルン', country: 'オーストラリア', zone: 8 },
  { code: 'AKL', nameJa: 'オークランド', nameEn: 'Auckland', city: 'オークランド', country: 'ニュージーランド', zone: 8 },
  { code: 'PER', nameJa: 'パース', nameEn: 'Perth', city: 'パース', country: 'オーストラリア', zone: 8 },

  // Zone 9: 中東
  { code: 'IST', nameJa: 'イスタンブール', nameEn: 'Istanbul', city: 'イスタンブール', country: 'トルコ', zone: 9 },
  { code: 'DXB', nameJa: 'ドバイ', nameEn: 'Dubai', city: 'ドバイ', country: 'UAE', zone: 9 },

  // Zone 10: その他
  { code: 'GRU', nameJa: 'グアルーリョス', nameEn: 'Guarulhos', city: 'サンパウロ', country: 'ブラジル', zone: 10 },
  { code: 'JNB', nameJa: 'O.R.タンボ', nameEn: 'O.R. Tambo', city: 'ヨハネスブルグ', country: '南アフリカ', zone: 10 },
];

export function getAirport(code: string): Airport | undefined {
  return airports.find(a => a.code === code);
}

export function searchAirports(query: string): Airport[] {
  const q = query.toLowerCase();
  return airports.filter(
    a =>
      a.code.toLowerCase().includes(q) ||
      a.nameJa.includes(q) ||
      a.nameEn.toLowerCase().includes(q) ||
      a.city.includes(q) ||
      a.city.toLowerCase().includes(q) ||
      a.country.includes(q)
  );
}
