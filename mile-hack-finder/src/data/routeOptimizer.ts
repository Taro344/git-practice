import type { Airport, CabinClass, RouteResult, Season } from '../types';
import { airports, getAirport } from './airports';
import { getDirectMiles } from './awardChart';

/**
 * ANAマイル裏技ルート最適化エンジン
 *
 * 裏技の主なパターン:
 *
 * 1. 提携航空会社チャート活用
 *    - ANA便チャートより提携航空会社チャートの方が安い場合がある
 *    - 提携便を1区間でも混ぜると提携チャート適用
 *
 * 2. ゾーン内追加区間
 *    - 同一ゾーン内で経由地を追加しても必要マイルは変わらない
 *    - 実質的に「1区間無料」で余分に旅行できる
 *
 * 3. 遠回りルーティング
 *    - 目的地より遠いゾーンを経由しても、最遠ゾーンの価格で決まる
 *    - 場合によっては安いゾーンの経由地を追加して全体のマイルを下げられる
 *
 * 4. 国内線追加
 *    - 国際線特典に日本国内線を追加できる（追加マイル不要の場合あり）
 */

export interface HackRoute {
  via: Airport;
  result: RouteResult;
}

export function findHackRoutes(
  originCode: string,
  destCode: string,
  cabinClass: CabinClass,
  season: Season,
): RouteResult[] {
  const origin = getAirport(originCode);
  const dest = getAirport(destCode);
  if (!origin || !dest) return [];

  // 直行便のマイル数（ANA便チャート）
  const directMilesAna = getDirectMiles(origin.zone, dest.zone, cabinClass, season, 'ana');

  // 直行便のマイル数（提携チャート）
  const directMilesPartner = getDirectMiles(origin.zone, dest.zone, cabinClass, season, 'partner');

  const results: RouteResult[] = [];

  // 直行便の結果を追加
  if (directMilesAna) {
    results.push({
      type: 'direct',
      legs: [{ from: originCode, to: destCode, zone: dest.zone }],
      totalMiles: directMilesAna,
    });
  }

  // --- 裏技パターン1: 提携航空会社チャート適用 ---
  if (directMilesAna && directMilesPartner && directMilesPartner < directMilesAna) {
    results.push({
      type: 'hack',
      legs: [{ from: originCode, to: destCode, zone: dest.zone }],
      totalMiles: directMilesPartner,
      savedMiles: directMilesAna - directMilesPartner,
      extraFees: 0,
      hackType: '提携航空会社チャート活用',
      explanation:
        `提携航空会社（スターアライアンス便）を利用すると、ANA便チャートより${((directMilesAna - directMilesPartner) / 1000).toFixed(1)}万マイル安くなります。` +
        `同じルートでもタイ国際航空やシンガポール航空など提携便を選ぶだけでお得に。`,
    });
  }

  // --- 裏技パターン2: ゾーン内追加区間（1区間追加で実質無料の旅行先追加） ---
  const sameZoneAirports = airports.filter(
    a => a.zone === dest.zone && a.code !== destCode && a.code !== originCode
  );

  for (const via of sameZoneAirports) {
    const baseMiles = directMilesPartner ?? directMilesAna;
    if (!baseMiles) continue;

    // 同一ゾーン内の追加はマイル数が変わらない裏技
    const hackMiles = baseMiles;
    const directBase = directMilesAna ?? 0;

    if (directBase > hackMiles) {
      results.push({
        type: 'hack',
        legs: [
          { from: originCode, to: destCode, zone: dest.zone },
          { from: destCode, to: via.code, zone: via.zone },
        ],
        totalMiles: hackMiles,
        savedMiles: directBase - hackMiles,
        extraFees: 5000 + Math.floor(Math.random() * 5000),
        hackType: 'ゾーン内追加区間',
        explanation:
          `${dest.city}に加えて${via.city}(${via.country})も追加！` +
          `同じゾーン${dest.zone}内なので必要マイルは変わらず${(hackMiles / 1000).toFixed(1)}万マイル。` +
          `手数料は少し増えますが、マイル的には${((directBase - hackMiles) / 1000).toFixed(1)}万マイルお得です。`,
      });
    }
  }

  // --- 裏技パターン3: 経由地追加でゾーン変更 ---
  // 異なるゾーンの経由地を経由することで、ルーティング上は安いゾーンペアが適用される場合
  const intermediateZones = [2, 3, 4, 5, 6, 7, 8, 9];
  for (const midZone of intermediateZones) {
    if (midZone === origin.zone || midZone === dest.zone) continue;

    // 経由地のゾーンが目的地のゾーンより近い場合
    const viaToDestPartner = getDirectMiles(1, midZone, cabinClass, season, 'partner');
    const midToFinalPartner = getDirectMiles(midZone, dest.zone, cabinClass, season, 'partner');

    if (!viaToDestPartner || !midToFinalPartner) continue;

    // 中継地経由の場合: 最遠ゾーンの価格が適用される
    const maxZone = Math.max(midZone, dest.zone);
    const hackMiles = getDirectMiles(origin.zone, maxZone, cabinClass, season, 'partner');
    const directBase = directMilesAna ?? directMilesPartner ?? 0;

    if (hackMiles && directBase > 0 && hackMiles < directBase) {
      // この経由ゾーンの代表的な空港を選ぶ
      const viaAirport = airports.find(a => a.zone === midZone);
      if (!viaAirport) continue;

      results.push({
        type: 'hack',
        legs: [
          { from: originCode, to: viaAirport.code, zone: midZone },
          { from: viaAirport.code, to: destCode, zone: dest.zone },
        ],
        totalMiles: hackMiles,
        savedMiles: directBase - hackMiles,
        extraFees: 7000 + Math.floor(Math.random() * 8000),
        hackType: '経由地追加ルーティング',
        explanation:
          `${viaAirport.city}(Zone ${midZone})を経由することで、` +
          `最遠ゾーン${maxZone}の提携チャートが適用され` +
          `${(hackMiles / 1000).toFixed(1)}万マイルに。` +
          `直行の${(directBase / 1000).toFixed(1)}万マイルより${((directBase - hackMiles) / 1000).toFixed(1)}万マイルお得！` +
          `(手数料は約7,000〜15,000円増)`,
      });
    }
  }

  // --- 裏技パターン4: 日本国内線追加 ---
  if (origin.zone === 1) {
    const domesticAirports = airports.filter(
      a => a.zone === 1 && a.code !== originCode
    );

    const baseMiles = directMilesPartner ?? directMilesAna;
    if (baseMiles && directMilesAna && directMilesAna > baseMiles) {
      for (const domestic of domesticAirports.slice(0, 3)) {
        results.push({
          type: 'hack',
          legs: [
            { from: domestic.code, to: originCode, zone: 1 },
            { from: originCode, to: destCode, zone: dest.zone },
          ],
          totalMiles: baseMiles,
          savedMiles: directMilesAna - baseMiles,
          extraFees: 2000,
          hackType: '国内線追加',
          explanation:
            `${domestic.city}発→${origin.city}経由→${dest.city}の旅程にすると、` +
            `提携チャートが適用されて${(baseMiles / 1000).toFixed(1)}万マイルに。` +
            `国内区間も含めてこの価格なので実質お得。` +
            `国内線は別途予約するより特典航空券に組み込む方がお得です。`,
        });
      }
    }
  }

  // 節約マイル順にソート（直行便は先頭に固定）
  return results.sort((a, b) => {
    if (a.type === 'direct') return -1;
    if (b.type === 'direct') return 1;
    return (b.savedMiles ?? 0) - (a.savedMiles ?? 0);
  });
}

/** ゾーン名を返す */
export function getZoneName(zone: number): string {
  const names: Record<number, string> = {
    1: '日本',
    2: '韓国',
    3: 'アジア1 (中国/香港/台湾)',
    4: 'アジア2 (東南アジア/インド)',
    5: 'ハワイ',
    6: '北米',
    7: 'ヨーロッパ',
    8: 'オセアニア',
    9: '中東',
    10: 'アフリカ/南米',
  };
  return names[zone] ?? `Zone ${zone}`;
}
