import { useState } from 'react';
import type { SearchParams, RouteResult } from './types';
import { Header } from './components/Header';
import { SearchForm } from './components/SearchForm';
import { RouteResultCard } from './components/RouteResultCard';
import { AvailabilityCalendar } from './components/AvailabilityCalendar';
import { findHackRoutes } from './data/routeOptimizer';
import { getAirport } from './data/airports';

function App() {
  const [results, setResults] = useState<RouteResult[]>([]);
  const [searchParams, setSearchParams] = useState<SearchParams | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (params: SearchParams) => {
    setSearchParams(params);
    const hackRoutes = findHackRoutes(
      params.origin,
      params.destination,
      params.cabinClass,
      params.season,
    );

    // 片道の場合はマイル半額(概算)
    const multiplier = params.tripType === 'oneway' ? 0.5 : 1;
    const adjusted = hackRoutes.map(r => ({
      ...r,
      totalMiles: Math.round(r.totalMiles * multiplier),
      savedMiles: r.savedMiles ? Math.round(r.savedMiles * multiplier) : undefined,
    }));

    // 人数を掛ける表示用
    const withPassengers = adjusted.map(r => ({
      ...r,
      milesPerPerson: r.totalMiles,
      totalMiles: r.totalMiles * params.passengers,
      savedMiles: r.savedMiles ? r.savedMiles * params.passengers : undefined,
    }));

    setResults(withPassengers);
    setHasSearched(true);
  };

  const directResult = results.find(r => r.type === 'direct');
  const hackResults = results.filter(r => r.type === 'hack');
  const originAirport = searchParams ? getAirport(searchParams.origin) : null;
  const destAirport = searchParams ? getAirport(searchParams.destination) : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-5xl mx-auto px-4 py-8">
        <SearchForm onSearch={handleSearch} />

        {hasSearched && searchParams && (
          <div className="mt-8">
            {/* 検索条件サマリー */}
            <div className="flex items-center gap-2 flex-wrap mb-4">
              <h2 className="text-xl font-bold text-gray-800">検索結果</h2>
              <span className="text-sm text-gray-500">
                {originAirport?.city} → {destAirport?.city}
                {' / '}
                {searchParams.tripType === 'roundtrip' ? '往復' : '片道'}
                {' / '}
                {searchParams.passengers}名
                {' / '}
                {searchParams.cabinClass === 'Y' ? 'エコノミー' :
                 searchParams.cabinClass === 'PY' ? 'プレエコ' :
                 searchParams.cabinClass === 'C' ? 'ビジネス' : 'ファースト'}
              </span>
            </div>

            {results.length === 0 ? (
              <div className="bg-white rounded-xl shadow p-8 text-center">
                <p className="text-gray-500 text-lg">
                  このルート・クラスの組み合わせでは特典航空券が見つかりませんでした。
                </p>
                <p className="text-gray-400 text-sm mt-2">
                  別のクラスやシーズンでお試しください。
                </p>
              </div>
            ) : (
              <>
                {/* 直行便結果 */}
                {directResult && (
                  <div className="mb-4">
                    <RouteResultCard result={directResult} />
                    {searchParams.passengers > 1 && (
                      <p className="text-xs text-gray-400 mt-1 ml-1">
                        ※ {searchParams.passengers}名合計。1人あたり: {((directResult.milesPerPerson ?? directResult.totalMiles) / 10000).toFixed(1)}万マイル
                      </p>
                    )}
                  </div>
                )}

                {/* 裏技ルート */}
                {hackResults.length > 0 && (
                  <>
                    <div className="flex items-center gap-2 mt-6 mb-4">
                      <h3 className="text-lg font-bold text-blue-800">
                        裏技ルート提案
                      </h3>
                      <span className="text-sm bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                        {hackResults.length}件
                      </span>
                    </div>
                    <div className="grid gap-4">
                      {hackResults.map((result, i) => (
                        <div key={i}>
                          <RouteResultCard
                            result={result}
                            directMiles={directResult?.totalMiles}
                          />
                          {searchParams.passengers > 1 && (
                            <p className="text-xs text-gray-400 mt-1 ml-1">
                              ※ {searchParams.passengers}名合計。1人あたり: {((result.milesPerPerson ?? result.totalMiles) / 10000).toFixed(1)}万マイル
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {/* 空席カレンダー */}
                <AvailabilityCalendar
                  from={searchParams.origin}
                  to={searchParams.destination}
                  cabinClass={searchParams.cabinClass}
                />
              </>
            )}
          </div>
        )}

        {/* 初期画面: 使い方ガイド */}
        {!hasSearched && (
          <div className="mt-8 bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-4">使い方</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-blue-600 text-xl font-bold">1</span>
                </div>
                <h3 className="font-semibold text-gray-700 mb-1">ルートを入力</h3>
                <p className="text-sm text-gray-500">
                  出発地・目的地・日程・クラス・人数を選択
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-blue-600 text-xl font-bold">2</span>
                </div>
                <h3 className="font-semibold text-gray-700 mb-1">裏技を発見</h3>
                <p className="text-sm text-gray-500">
                  通常より少ないマイルで予約できるルーティングを自動提案
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-blue-600 text-xl font-bold">3</span>
                </div>
                <h3 className="font-semibold text-gray-700 mb-1">空席を確認</h3>
                <p className="text-sm text-gray-500">
                  カレンダーで空席状況をチェックして最適な日程を選択
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
              <h3 className="font-semibold text-blue-800 mb-2">裏技の仕組み</h3>
              <p className="text-sm text-blue-700 leading-relaxed">
                ANA特典航空券は「ゾーン制」で必要マイル数が決まります。
                例えば東京→バンコク(ビジネス・レギュラー)は通常<strong>8.5万マイル</strong>ですが、
                同じゾーン内で1区間追加すると提携チャートが適用され<strong>6.3万マイル</strong>に。
                2.2万マイルの節約で、追加手数料は約7,000円程度。
                このアプリはそういった裏技ルートを自動で検索・提案します。
              </p>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-gray-200 mt-12 py-6 text-center text-sm text-gray-400">
        <p>マイル裏技ファインダー - ANA特典航空券ルーティング最適化ツール</p>
        <p className="mt-1">※ 特典チャートは参考値です。最新情報はANA公式サイトをご確認ください。</p>
      </footer>
    </div>
  );
}

export default App;
