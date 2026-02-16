export type CabinClass = 'Y' | 'PY' | 'C' | 'F';
export type Season = 'L' | 'R' | 'H';
export type TripType = 'roundtrip' | 'oneway';

export interface Airport {
  code: string;
  nameJa: string;
  nameEn: string;
  city: string;
  country: string;
  zone: number;
}

export interface ZonePricing {
  fromZone: number;
  toZone: number;
  miles: Record<CabinClass, Record<Season, number>>;
}

export interface SearchParams {
  origin: string;
  destination: string;
  cabinClass: CabinClass;
  season: Season;
  tripType: TripType;
  departureDate: string;
  returnDate?: string;
  passengers: number;
}

export interface RouteResult {
  type: 'direct' | 'hack';
  legs: RouteLeg[];
  totalMiles: number;
  /** 1人あたりのマイル（往復前提） */
  milesPerPerson?: number;
  /** 裏技ルートの場合、直行便との差分マイル */
  savedMiles?: number;
  /** 追加手数料の目安(円) */
  extraFees?: number;
  /** なぜ安くなるかの説明 */
  explanation?: string;
  /** 裏技のタイプ */
  hackType?: string;
}

export interface RouteLeg {
  from: string;
  to: string;
  zone?: number;
}
