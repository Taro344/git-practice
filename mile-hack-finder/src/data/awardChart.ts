import type { CabinClass, Season, ZonePricing } from '../types';

/**
 * ANA国際線特典航空券 必要マイルチャート（往復）
 *
 * ANAは2つのチャートを持つ:
 * 1. ANA便利用 - ANA自社便のみ利用する場合の必要マイル
 * 2. 提携航空会社利用 - スターアライアンスなど提携便を利用する場合の必要マイル
 *
 * ※ このアプリではANA便チャートと提携航空会社チャートの両方を扱い、
 *   ルーティングによってどちらが適用されるかを考慮して裏技を提案する
 *
 * シーズン: L=ローシーズン, R=レギュラーシーズン, H=ハイシーズン
 */

/** ANA自社便の特典航空券チャート（往復・単位:千マイル） */
const anaOwnChart: ZonePricing[] = [
  // Zone 1 (日本) → Zone 2 (韓国)
  {
    fromZone: 1, toZone: 2,
    miles: {
      Y: { L: 12, R: 15, H: 18 },
      PY: { L: 18, R: 21, H: 24 },
      C: { L: 25, R: 30, H: 33 },
      F: { L: 0, R: 0, H: 0 },
    },
  },
  // Zone 1 (日本) → Zone 3 (アジア1: 中国,香港,台湾等)
  {
    fromZone: 1, toZone: 3,
    miles: {
      Y: { L: 17, R: 20, H: 23 },
      PY: { L: 28, R: 31, H: 34 },
      C: { L: 35, R: 40, H: 43 },
      F: { L: 0, R: 0, H: 0 },
    },
  },
  // Zone 1 (日本) → Zone 4 (アジア2: 東南アジア,インド)
  {
    fromZone: 1, toZone: 4,
    miles: {
      Y: { L: 30, R: 35, H: 38 },
      PY: { L: 46, R: 51, H: 54 },
      C: { L: 55, R: 60, H: 63 },
      F: { L: 0, R: 0, H: 0 },
    },
  },
  // Zone 1 (日本) → Zone 5 (ハワイ)
  {
    fromZone: 1, toZone: 5,
    miles: {
      Y: { L: 35, R: 40, H: 43 },
      PY: { L: 53, R: 58, H: 61 },
      C: { L: 60, R: 65, H: 68 },
      F: { L: 0, R: 0, H: 0 },
    },
  },
  // Zone 1 (日本) → Zone 6 (北米)
  {
    fromZone: 1, toZone: 6,
    miles: {
      Y: { L: 40, R: 50, H: 55 },
      PY: { L: 62, R: 72, H: 77 },
      C: { L: 75, R: 85, H: 90 },
      F: { L: 120, R: 150, H: 165 },
    },
  },
  // Zone 1 (日本) → Zone 7 (ヨーロッパ)
  {
    fromZone: 1, toZone: 7,
    miles: {
      Y: { L: 45, R: 55, H: 60 },
      PY: { L: 67, R: 77, H: 82 },
      C: { L: 80, R: 90, H: 95 },
      F: { L: 135, R: 165, H: 180 },
    },
  },
  // Zone 1 (日本) → Zone 8 (オセアニア)
  {
    fromZone: 1, toZone: 8,
    miles: {
      Y: { L: 37, R: 45, H: 50 },
      PY: { L: 55, R: 63, H: 68 },
      C: { L: 65, R: 75, H: 80 },
      F: { L: 0, R: 0, H: 0 },
    },
  },
];

/**
 * 提携航空会社（スターアライアンス等）利用の特典航空券チャート（往復・単位:千マイル）
 * こちらのチャートは通常ANAチャートより安いが、ANA便と混ぜて使うことで
 * ルーティングの裏技が使える
 */
const partnerChart: ZonePricing[] = [
  // Zone 1 (日本) → Zone 2 (韓国)
  {
    fromZone: 1, toZone: 2,
    miles: {
      Y: { L: 12, R: 15, H: 18 },
      PY: { L: 18, R: 21, H: 24 },
      C: { L: 25, R: 30, H: 33 },
      F: { L: 0, R: 0, H: 0 },
    },
  },
  // Zone 1 (日本) → Zone 3 (アジア1)
  {
    fromZone: 1, toZone: 3,
    miles: {
      Y: { L: 17, R: 20, H: 23 },
      PY: { L: 28, R: 31, H: 34 },
      C: { L: 35, R: 40, H: 43 },
      F: { L: 0, R: 0, H: 0 },
    },
  },
  // Zone 1 (日本) → Zone 4 (アジア2)
  {
    fromZone: 1, toZone: 4,
    miles: {
      Y: { L: 30, R: 35, H: 38 },
      PY: { L: 46, R: 51, H: 54 },
      C: { L: 50, R: 55, H: 58 },
      F: { L: 0, R: 0, H: 0 },
    },
  },
  // Zone 1 (日本) → Zone 5 (ハワイ)
  {
    fromZone: 1, toZone: 5,
    miles: {
      Y: { L: 35, R: 40, H: 43 },
      PY: { L: 53, R: 58, H: 61 },
      C: { L: 60, R: 65, H: 68 },
      F: { L: 0, R: 0, H: 0 },
    },
  },
  // Zone 1 (日本) → Zone 6 (北米)
  {
    fromZone: 1, toZone: 6,
    miles: {
      Y: { L: 40, R: 50, H: 55 },
      PY: { L: 58, R: 68, H: 73 },
      C: { L: 75, R: 85, H: 90 },
      F: { L: 105, R: 120, H: 135 },
    },
  },
  // Zone 1 (日本) → Zone 7 (ヨーロッパ)
  {
    fromZone: 1, toZone: 7,
    miles: {
      Y: { L: 45, R: 55, H: 60 },
      PY: { L: 63, R: 73, H: 78 },
      C: { L: 80, R: 88, H: 93 },
      F: { L: 120, R: 135, H: 150 },
    },
  },
  // Zone 1 (日本) → Zone 8 (オセアニア)
  {
    fromZone: 1, toZone: 8,
    miles: {
      Y: { L: 37, R: 45, H: 50 },
      PY: { L: 55, R: 63, H: 68 },
      C: { L: 65, R: 75, H: 80 },
      F: { L: 0, R: 0, H: 0 },
    },
  },
  // Zone 1 (日本) → Zone 9 (中東)
  {
    fromZone: 1, toZone: 9,
    miles: {
      Y: { L: 40, R: 50, H: 55 },
      PY: { L: 58, R: 68, H: 73 },
      C: { L: 68, R: 80, H: 85 },
      F: { L: 0, R: 0, H: 0 },
    },
  },
];

/**
 * 裏技の核心: 国際線の途中に他ゾーンの経由地を加えると、
 * 「最遠地点」のゾーンでチャートが決まるANA特典航空券のルールを利用。
 *
 * 例: 東京→バンコク(Zone4) ビジネス レギュラーで 85,000マイル(ANA便)
 *     → 東京→バンコク→クアラルンプール(Zone4内) と1区間追加すると
 *       提携航空会社チャート適用で 63,000マイルに
 *
 * この関数はゾーン間の直行便マイル数を返す
 */

export function getDirectMiles(
  fromZone: number,
  toZone: number,
  cabinClass: CabinClass,
  season: Season,
  chartType: 'ana' | 'partner' = 'ana'
): number | null {
  const chart = chartType === 'ana' ? anaOwnChart : partnerChart;
  const pricing = chart.find(
    p =>
      (p.fromZone === fromZone && p.toZone === toZone) ||
      (p.fromZone === toZone && p.toZone === fromZone)
  );
  if (!pricing) return null;
  const miles = pricing.miles[cabinClass]?.[season];
  return miles && miles > 0 ? miles * 1000 : null;
}

/**
 * 特定ゾーンペアのANA便チャートと提携チャート両方の価格を返す
 */
export function getBothChartMiles(
  fromZone: number,
  toZone: number,
  cabinClass: CabinClass,
  season: Season
): { ana: number | null; partner: number | null } {
  return {
    ana: getDirectMiles(fromZone, toZone, cabinClass, season, 'ana'),
    partner: getDirectMiles(fromZone, toZone, cabinClass, season, 'partner'),
  };
}

export { anaOwnChart, partnerChart };
