import { isSameDay, format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useApp } from '../context/AppContext';
import { deleteEvent } from '../services/eventService';
import { detectConflicts } from '../services/conflictUtils';

export default function EventList() {
  const { events, selectedDate, openEditForm } = useApp();

  const dayEvents = events
    .filter((ev) => ev.startDate && isSameDay(ev.startDate, selectedDate))
    .sort((a, b) => a.startDate - b.startDate);

  const isConflicting = (ev) =>
    detectConflicts(ev, events, ev.id).length > 0;

  if (dayEvents.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6 text-center text-gray-400 dark:text-gray-500 text-sm">
        Sin eventos para este día
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {dayEvents.map((ev) => {
        const conflict = isConflicting(ev);
        return (
          <div
            key={ev.id}
            className={`bg-white dark:bg-gray-800 rounded-xl shadow p-4 border-l-4 ${
              conflict ? 'border-red-500' : 'border-blue-500'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 dark:text-white truncate">{ev.title}</p>
                {ev.description && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2">{ev.description}</p>
                )}
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {ev.startDate && format(ev.startDate, 'HH:mm', { locale: es })} –{' '}
                  {ev.endDate && format(ev.endDate, 'HH:mm', { locale: es })}
                </p>
                {ev.sharedWith?.length > 0 && (
                  <p className="text-xs text-blue-500 dark:text-blue-400 mt-1">
                    👥 {ev.sharedWith.join(', ')}
                  </p>
                )}
                {conflict && (
                  <p className="text-xs text-red-500 mt-1 font-medium">⚠️ Conflicto de horario</p>
                )}
              </div>
              <div className="flex gap-1 flex-shrink-0">
                <button
                  onClick={() => openEditForm(ev)}
                  className="text-xs px-2.5 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900 hover:text-blue-600 transition-colors"
                >
                  ✏️
                </button>
                <button
                  onClick={() => deleteEvent(ev.id)}
                  className="text-xs px-2.5 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-lg hover:bg-red-50 dark:hover:bg-red-900 hover:text-red-600 transition-colors"
                >
                  🗑️
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
