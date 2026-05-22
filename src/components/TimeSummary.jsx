import { useState } from 'react';
import { differenceInMinutes, isSameDay, isSameWeek, isSameMonth } from 'date-fns';
import { useApp } from '../context/AppContext';

const PERIODS = [
  { key: 'day', label: 'Hoy' },
  { key: 'week', label: 'Semana' },
  { key: 'month', label: 'Mes' },
];

export default function TimeSummary() {
  const { events, selectedDate } = useApp();
  const [period, setPeriod] = useState('day');

  const filtered = events.filter((ev) => {
    if (!ev.startDate) return false;
    if (period === 'day') return isSameDay(ev.startDate, selectedDate);
    if (period === 'week') return isSameWeek(ev.startDate, selectedDate, { weekStartsOn: 1 });
    return isSameMonth(ev.startDate, selectedDate);
  });

  const totalMinutes = filtered.reduce((acc, ev) => {
    if (!ev.startDate || !ev.endDate) return acc;
    return acc + differenceInMinutes(ev.endDate, ev.startDate);
  }, 0);

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Tiempo en reuniones</span>
        <div className="flex gap-1">
          {PERIODS.map((p) => (
            <button
              key={p.key}
              onClick={() => setPeriod(p.key)}
              className={`text-xs px-2.5 py-1 rounded-full transition-colors ${
                period === p.key
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
      <p className="text-2xl font-bold text-gray-800 dark:text-white">
        {hours}h {minutes}min
      </p>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
        {filtered.length} evento{filtered.length !== 1 ? 's' : ''}
      </p>
    </div>
  );
}
