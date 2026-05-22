import ReactCalendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { isSameDay } from 'date-fns';
import { useApp } from '../context/AppContext';

export default function Calendar() {
  const { selectedDate, setSelectedDate, events } = useApp();

  const hasEvents = (date) =>
    events.some((ev) => ev.startDate && isSameDay(ev.startDate, date));

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-4">
      <ReactCalendar
        value={selectedDate}
        onChange={setSelectedDate}
        locale="es-ES"
        tileContent={({ date }) =>
          hasEvents(date) ? (
            <div className="flex justify-center mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 block" />
            </div>
          ) : null
        }
        className="dark:text-white"
      />
    </div>
  );
}
