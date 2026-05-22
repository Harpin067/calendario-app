import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useApp } from '../context/AppContext';
import { useNotifications } from '../hooks/useNotifications';
import Calendar from '../components/Calendar';
import EventList from '../components/EventList';
import EventForm from '../components/EventForm';
import TimeSummary from '../components/TimeSummary';

export default function Dashboard() {
  const { selectedDate, openNewForm, showForm, events } = useApp();

  useNotifications(events);

  return (
    <div className="flex-1 p-4 md:p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Columna izquierda: Calendario */}
        <div>
          <Calendar />
        </div>

        {/* Columna derecha: Eventos del día */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-gray-700 dark:text-gray-300">
              {format(selectedDate, "EEEE d 'de' MMMM", { locale: es })}
            </h2>
            <button
              onClick={openNewForm}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
            >
              + Nuevo evento
            </button>
          </div>

          <EventList />
          <TimeSummary />
        </div>
      </div>

      {showForm && <EventForm />}
    </div>
  );
}
