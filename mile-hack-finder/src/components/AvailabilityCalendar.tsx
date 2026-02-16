import { useState } from 'react';
import type { CabinClass } from '../types';
import type { SeatAvailability } from '../data/availability';
import { generateMockAvailability, getStatusLabel, getStatusColor } from '../data/availability';
import { getAirport } from '../data/airports';

interface Props {
  from: string;
  to: string;
  cabinClass: CabinClass;
}

const weekDayLabels = ['日', '月', '火', '水', '木', '金', '土'];

export function AvailabilityCalendar({ from, to, cabinClass }: Props) {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const fromAirport = getAirport(from);
  const toAirport = getAirport(to);

  const availability = generateMockAvailability(from, to, cabinClass, currentMonth, 42);

  // カレンダー描画のための日付配列を生成
  const firstDay = currentMonth.getDay();
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();

  const calendarDays: (SeatAvailability | null)[] = [];
  // 前月の空白
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  // 当月の日
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const avail = availability.find(a => a.date === dateStr);
    calendarDays.push(avail ?? null);
  }

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };
  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const monthStr = `${currentMonth.getFullYear()}年${currentMonth.getMonth() + 1}月`;

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 p-5 mt-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-800">
          空席カレンダー
          <span className="text-sm font-normal text-gray-500 ml-2">
            {fromAirport?.city} → {toAirport?.city}
          </span>
        </h3>
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-green-500 inline-block"></span>
            空席あり
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-yellow-400 inline-block"></span>
            キャンセル待ち
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-red-300 inline-block"></span>
            空席なし
          </span>
        </div>
      </div>

      {/* 月切り替え */}
      <div className="flex items-center justify-center gap-6 mb-4">
        <button
          onClick={prevMonth}
          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
        </button>
        <span className="text-lg font-semibold text-gray-800 min-w-[120px] text-center">{monthStr}</span>
        <button
          onClick={nextMonth}
          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>

      {/* カレンダーグリッド */}
      <div className="grid grid-cols-7 gap-1">
        {/* 曜日ヘッダー */}
        {weekDayLabels.map((day, i) => (
          <div
            key={day}
            className={`text-center text-xs font-semibold py-1.5 ${
              i === 0 ? 'text-red-400' : i === 6 ? 'text-blue-400' : 'text-gray-400'
            }`}
          >
            {day}
          </div>
        ))}

        {/* 日付セル */}
        {calendarDays.map((avail, i) => {
          if (!avail) {
            return <div key={`empty-${i}`} className="h-14"></div>;
          }

          const day = parseInt(avail.date.split('-')[2]);
          const dayOfWeek = new Date(avail.date).getDay();

          let bgColor: string;
          let dotColor: string;
          switch (avail.status) {
            case 'available':
              bgColor = 'bg-green-50 hover:bg-green-100';
              dotColor = 'bg-green-500';
              break;
            case 'waitlist':
              bgColor = 'bg-yellow-50 hover:bg-yellow-100';
              dotColor = 'bg-yellow-400';
              break;
            case 'unavailable':
              bgColor = 'bg-gray-50';
              dotColor = 'bg-red-300';
              break;
          }

          return (
            <div
              key={avail.date}
              className={`h-14 rounded-lg ${bgColor} flex flex-col items-center justify-center cursor-default transition-colors relative group`}
            >
              <span
                className={`text-sm font-medium ${
                  dayOfWeek === 0 ? 'text-red-500' : dayOfWeek === 6 ? 'text-blue-500' : 'text-gray-700'
                }`}
              >
                {day}
              </span>
              <span className={`w-2 h-2 rounded-full ${dotColor} mt-0.5`}></span>
              {avail.seatsLeft && (
                <span className="text-[10px] text-green-600 font-medium">
                  残{avail.seatsLeft}
                </span>
              )}

              {/* ツールチップ */}
              <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:block z-50">
                <div className="bg-gray-800 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap shadow-lg">
                  <div className="font-semibold">{avail.date}</div>
                  <div className={getStatusColor(avail.status).replace('bg-', 'text-').split(' ')[0]}>
                    {getStatusLabel(avail.status)}
                  </div>
                  {avail.seatsLeft && <div>残席: {avail.seatsLeft}席</div>}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
        <p className="text-xs text-amber-700">
          ※ この空席情報はデモ用のモックデータです。実際の空席状況はANA公式サイトでご確認ください。
          実際のアプリではANA空席照会やExpertFlyer APIとの連携を想定しています。
        </p>
      </div>
    </div>
  );
}
