export function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white shadow-lg">
      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="flex items-center gap-3">
          <span className="text-3xl">✈</span>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              マイル裏技ファインダー
            </h1>
            <p className="text-blue-200 text-sm mt-0.5">
              ANA特典航空券のルーティング裏技を自動検索・提案
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
