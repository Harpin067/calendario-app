import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export default function ConflictAlert({ conflicts, onConfirm, onCancel }) {
  return (
    <div className="bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-600 rounded-lg p-4 my-3">
      <p className="font-semibold text-yellow-800 dark:text-yellow-300 mb-2">
        ⚠️ Conflicto de horario detectado
      </p>
      <ul className="text-sm text-yellow-700 dark:text-yellow-400 space-y-1 mb-3">
        {conflicts.map((ev) => (
          <li key={ev.id}>
            · <strong>{ev.title}</strong>{' '}
            {ev.startDate && format(ev.startDate, 'HH:mm', { locale: es })} –{' '}
            {ev.endDate && format(ev.endDate, 'HH:mm', { locale: es })}
          </li>
        ))}
      </ul>
      <div className="flex gap-2">
        <button
          onClick={onConfirm}
          className="px-3 py-1.5 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg text-sm font-medium transition-colors"
        >
          Guardar de todas formas
        </button>
        <button
          onClick={onCancel}
          className="px-3 py-1.5 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-sm transition-colors"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}
