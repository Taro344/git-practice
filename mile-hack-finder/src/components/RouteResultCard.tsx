import type { RouteResult } from '../types';
import { getAirport } from '../data/airports';
import { getZoneName } from '../data/routeOptimizer';

interface Props {
  result: RouteResult;
  directMiles?: number;
}

export function RouteResultCard({ result, directMiles }: Props) {
  const isDirect = result.type === 'direct';

  return (
    <div
      className={`rounded-xl border-2 p-5 transition-all ${
        isDirect
          ? 'border-gray-200 bg-white'
          : 'border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 hover:shadow-lg'
      }`}
    >
      {/* ヘッダー */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          {isDirect ? (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
              通常ルート
            </span>
          ) : (
            <>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-600 text-white">
                裏技
              </span>
              {result.hackType && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700">
                  {result.hackType}
                </span>
              )}
            </>
          )}
        </div>
        <div className="text-right">
          <div className={`text-2xl font-bold ${isDirect ? 'text-gray-800' : 'text-blue-700'}`}>
            {(result.totalMiles / 10000).toFixed(1)}
            <span className="text-sm font-normal ml-0.5">万マイル</span>
          </div>
          {result.savedMiles && result.savedMiles > 0 && (
            <div className="text-sm font-semibold text-green-600 mt-0.5">
              -{(result.savedMiles / 10000).toFixed(1)}万マイルお得!
            </div>
          )}
        </div>
      </div>

      {/* ルート表示 */}
      <div className="flex items-center gap-2 flex-wrap my-3">
        {result.legs.map((leg, i) => {
          const fromAirport = getAirport(leg.from);
          const toAirport = getAirport(leg.to);
          return (
            <div key={i} className="flex items-center gap-1.5">
              {i === 0 && (
                <div className="flex flex-col items-center">
                  <span className="font-bold text-blue-800 text-lg">{leg.from}</span>
                  <span className="text-xs text-gray-500">{fromAirport?.city}</span>
                </div>
              )}
              <div className="flex items-center text-gray-400 mx-1">
                <div className="w-8 h-px bg-gray-300"></div>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                </svg>
                <div className="w-8 h-px bg-gray-300"></div>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-bold text-blue-800 text-lg">{leg.to}</span>
                <span className="text-xs text-gray-500">{toAirport?.city}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ゾーン情報 */}
      <div className="flex gap-2 flex-wrap mb-3">
        {result.legs.map((leg, i) => (
          <span key={i} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded">
            {leg.from} → {leg.to}: Zone {leg.zone} ({getZoneName(leg.zone ?? 0)})
          </span>
        ))}
      </div>

      {/* 比較バー */}
      {!isDirect && directMiles && directMiles > 0 && (
        <div className="mt-3 mb-3">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
            <span>通常: {(directMiles / 10000).toFixed(1)}万</span>
            <span className="text-green-600 font-semibold">→ 裏技: {(result.totalMiles / 10000).toFixed(1)}万</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-green-400 to-green-600 h-full rounded-full transition-all"
              style={{ width: `${(result.totalMiles / directMiles) * 100}%` }}
            />
          </div>
          <div className="text-xs text-green-600 font-medium mt-1">
            {Math.round((1 - result.totalMiles / directMiles) * 100)}% マイル節約
          </div>
        </div>
      )}

      {/* 追加手数料 */}
      {result.extraFees !== undefined && result.extraFees > 0 && (
        <div className="text-sm text-gray-500 mt-2">
          <span className="text-amber-600">※ 追加手数料: 約{result.extraFees.toLocaleString()}円</span>
        </div>
      )}

      {/* 説明 */}
      {result.explanation && (
        <div className="mt-3 p-3 bg-white/70 rounded-lg border border-blue-100">
          <p className="text-sm text-gray-700 leading-relaxed">{result.explanation}</p>
        </div>
      )}
    </div>
  );
}
