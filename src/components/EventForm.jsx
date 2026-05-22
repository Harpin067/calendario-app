import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { useApp } from '../context/AppContext';
import { createEvent, updateEvent } from '../services/eventService';
import { detectConflicts } from '../services/conflictUtils';
import ConflictAlert from './ConflictAlert';

const toDatetimeLocal = (date) =>
  date ? format(date, "yyyy-MM-dd'T'HH:mm") : '';

export default function EventForm() {
  const { editingEvent, closeForm, events, currentUser, selectedDate } = useApp();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startDatetime, setStartDatetime] = useState('');
  const [endDatetime, setEndDatetime] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [sharedWith, setSharedWith] = useState([]);
  const [conflicts, setConflicts] = useState([]);
  const [pendingSubmit, setPendingSubmit] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingEvent) {
      setTitle(editingEvent.title || '');
      setDescription(editingEvent.description || '');
      setStartDatetime(toDatetimeLocal(editingEvent.startDate));
      setEndDatetime(toDatetimeLocal(editingEvent.endDate));
      setSharedWith(editingEvent.sharedWith || []);
    } else {
      const base = format(selectedDate, "yyyy-MM-dd'T'09:00");
      setStartDatetime(base);
      setEndDatetime(format(selectedDate, "yyyy-MM-dd'T'10:00"));
    }
  }, [editingEvent, selectedDate]);

  const addEmail = () => {
    const email = emailInput.trim();
    if (email && /\S+@\S+\.\S+/.test(email) && !sharedWith.includes(email)) {
      setSharedWith([...sharedWith, email]);
      setEmailInput('');
    }
  };

  const removeEmail = (email) =>
    setSharedWith(sharedWith.filter((e) => e !== email));

  const buildEventData = () => ({
    title,
    description,
    startDate: new Date(startDatetime),
    endDate: new Date(endDatetime),
    createdBy: currentUser,
    sharedWith,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) return setError('El título es obligatorio.');
    const start = new Date(startDatetime);
    const end = new Date(endDatetime);
    if (end <= start) return setError('La hora de fin debe ser mayor a la de inicio.');

    const detected = detectConflicts(
      { startDate: start, endDate: end },
      events,
      editingEvent?.id
    );

    if (detected.length > 0) {
      setConflicts(detected);
      setPendingSubmit(true);
      return;
    }

    save();
  };

  const save = async () => {
    const data = buildEventData();
    if (editingEvent) {
      await updateEvent(editingEvent.id, data);
    } else {
      await createEvent(data);
    }
    closeForm();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
            {editingEvent ? 'Editar evento' : 'Nuevo evento'}
          </h2>
          <button onClick={closeForm} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-xl">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Título *</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Nombre del evento"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Descripción</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder="Descripción opcional"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Inicio *</label>
              <input
                type="datetime-local"
                value={startDatetime}
                onChange={(e) => setStartDatetime(e.target.value)}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Fin *</label>
              <input
                type="datetime-local"
                value={endDatetime}
                onChange={(e) => setEndDatetime(e.target.value)}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Compartir con</label>
            <div className="flex gap-2">
              <input
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addEmail())}
                className="flex-1 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                placeholder="email@ejemplo.com"
              />
              <button type="button" onClick={addEmail} className="px-3 py-2 bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-sm hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors">
                + Agregar
              </button>
            </div>
            {sharedWith.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {sharedWith.map((email) => (
                  <span key={email} className="flex items-center gap-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-1 rounded-full">
                    {email}
                    <button type="button" onClick={() => removeEmail(email)} className="hover:text-red-500">✕</button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          {pendingSubmit && conflicts.length > 0 && (
            <ConflictAlert
              conflicts={conflicts}
              onConfirm={() => { setPendingSubmit(false); setConflicts([]); save(); }}
              onCancel={() => { setPendingSubmit(false); setConflicts([]); }}
            />
          )}

          {!pendingSubmit && (
            <div className="flex gap-2 pt-1">
              <button
                type="submit"
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors"
              >
                {editingEvent ? 'Actualizar' : 'Guardar'}
              </button>
              <button
                type="button"
                onClick={closeForm}
                className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancelar
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
