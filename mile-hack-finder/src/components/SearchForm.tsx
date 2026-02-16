import { useState, useRef, useEffect } from 'react';
import type { CabinClass, Season, SearchParams, TripType, Airport } from '../types';
import { airports, searchAirports } from '../data/airports';

interface Props {
  onSearch: (params: SearchParams) => void;
}

const cabinLabels: Record<CabinClass, string> = {
  Y: 'エコノミー',
  PY: 'プレエコ',
  C: 'ビジネス',
  F: 'ファースト',
};

const seasonLabels: Record<Season, string> = {
  L: 'ローシーズン',
  R: 'レギュラー',
  H: 'ハイシーズン',
};

function AirportSelector({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (code: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [filtered, setFiltered] = useState<Airport[]>([]);
  const ref = useRef<HTMLDivElement>(null);

  const selectedAirport = airports.find(a => a.code === value);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.length > 0) {
      setFiltered(searchAirports(query).slice(0, 10));
    } else {
      setFiltered(airports.slice(0, 10));
    }
  }, [query]);

  return (
    <div ref={ref} className="relative">
      <label className="block text-sm font-semibold text-gray-700 mb-1">{label}</label>
      <div
        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 bg-white cursor-pointer hover:border-blue-400 transition-colors"
        onClick={() => {
          setShowDropdown(true);
          setQuery('');
        }}
      >
        {selectedAirport ? (
          <span>
            <span className="font-bold text-blue-700">{selectedAirport.code}</span>
            {' '}
            <span className="text-gray-600">{selectedAirport.city} ({selectedAirport.nameJa})</span>
          </span>
        ) : (
          <span className="text-gray-400">空港を選択...</span>
        )}
      </div>

      {showDropdown && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-xl max-h-64 overflow-y-auto">
          <div className="sticky top-0 bg-white p-2 border-b">
            <input
              type="text"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="都市名 / 空港コードで検索..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              autoFocus
            />
          </div>
          {filtered.map(airport => (
            <div
              key={airport.code}
              className="px-3 py-2 hover:bg-blue-50 cursor-pointer flex items-center justify-between text-sm"
              onClick={() => {
                onChange(airport.code);
                setShowDropdown(false);
              }}
            >
              <span>
                <span className="font-bold text-blue-700 mr-2">{airport.code}</span>
                <span className="text-gray-700">{airport.city}</span>
                <span className="text-gray-400 ml-1">({airport.nameJa})</span>
              </span>
              <span className="text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
                Zone {airport.zone}
              </span>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="px-3 py-4 text-center text-gray-400 text-sm">
              該当する空港が見つかりません
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function getDefaultDate(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}

export function SearchForm({ onSearch }: Props) {
  const [origin, setOrigin] = useState('NRT');
  const [destination, setDestination] = useState('BKK');
  const [cabinClass, setCabinClass] = useState<CabinClass>('C');
  const [season, setSeason] = useState<Season>('R');
  const [tripType, setTripType] = useState<TripType>('roundtrip');
  const [departureDate, setDepartureDate] = useState(getDefaultDate(30));
  const [returnDate, setReturnDate] = useState(getDefaultDate(37));
  const [passengers, setPassengers] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (origin && destination && origin !== destination) {
      onSearch({
        origin,
        destination,
        cabinClass,
        season,
        tripType,
        departureDate,
        returnDate: tripType === 'roundtrip' ? returnDate : undefined,
        passengers,
      });
    }
  };

  const handleSwap = () => {
    setOrigin(destination);
    setDestination(origin);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
      {/* 片道 / 往復 */}
      <div className="flex items-center gap-2 mb-5">
        <button
          type="button"
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
            tripType === 'roundtrip'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
          onClick={() => setTripType('roundtrip')}
        >
          往復
        </button>
        <button
          type="button"
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
            tripType === 'oneway'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
          onClick={() => setTripType('oneway')}
        >
          片道
        </button>
      </div>

      {/* 出発地・目的地 */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-end">
        <AirportSelector label="出発地" value={origin} onChange={setOrigin} />

        <button
          type="button"
          onClick={handleSwap}
          className="self-end mb-1 p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-500 hover:text-blue-600"
          title="出発地と目的地を入れ替え"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 16l-4-4 4-4" /><path d="M17 8l4 4-4 4" /><path d="M3 12h18" />
          </svg>
        </button>

        <AirportSelector label="目的地" value={destination} onChange={setDestination} />
      </div>

      {/* 日程 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">出発日</label>
          <input
            type="date"
            value={departureDate}
            onChange={e => setDepartureDate(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        {tripType === 'roundtrip' && (
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">帰国日</label>
            <input
              type="date"
              value={returnDate}
              min={departureDate}
              onChange={e => setReturnDate(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        )}
      </div>

      {/* 人数・クラス・シーズン */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {/* 人数 */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">人数</label>
          <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
            <button
              type="button"
              onClick={() => setPassengers(Math.max(1, passengers - 1))}
              className="px-3 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-600 font-bold transition-colors"
            >
              -
            </button>
            <span className="flex-1 text-center font-semibold text-gray-800">
              {passengers}名
            </span>
            <button
              type="button"
              onClick={() => setPassengers(Math.min(9, passengers + 1))}
              className="px-3 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-600 font-bold transition-colors"
            >
              +
            </button>
          </div>
        </div>

        {/* クラス */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">搭乗クラス</label>
          <div className="grid grid-cols-4 gap-1">
            {(Object.keys(cabinLabels) as CabinClass[]).map(cls => (
              <button
                key={cls}
                type="button"
                className={`py-2.5 px-1 text-xs rounded-lg font-medium transition-colors ${
                  cabinClass === cls
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                onClick={() => setCabinClass(cls)}
              >
                {cabinLabels[cls]}
              </button>
            ))}
          </div>
        </div>

        {/* シーズン */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">シーズン</label>
          <div className="grid grid-cols-3 gap-1">
            {(Object.keys(seasonLabels) as Season[]).map(s => (
              <button
                key={s}
                type="button"
                className={`py-2.5 px-1 text-xs rounded-lg font-medium transition-colors ${
                  season === s
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                onClick={() => setSeason(s)}
              >
                {seasonLabels[s]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {origin === destination && origin !== '' && (
        <p className="text-red-500 text-sm mt-3">出発地と目的地が同じです</p>
      )}

      <button
        type="submit"
        disabled={!origin || !destination || origin === destination}
        className="w-full mt-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3.5 rounded-lg hover:from-blue-700 hover:to-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md text-base"
      >
        裏技ルートを検索
      </button>
    </form>
  );
}
