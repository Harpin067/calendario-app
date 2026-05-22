import { createContext, useContext, useEffect, useState } from 'react';
import { subscribeToEvents } from '../services/eventService';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [events, setEvents] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [darkMode, setDarkMode] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const currentUser = 'test@example.com';

  useEffect(() => {
    const unsub = subscribeToEvents(setEvents);
    return () => unsub();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const openNewForm = () => {
    setEditingEvent(null);
    setShowForm(true);
  };

  const openEditForm = (event) => {
    setEditingEvent(event);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingEvent(null);
  };

  return (
    <AppContext.Provider value={{
      events,
      selectedDate,
      setSelectedDate,
      darkMode,
      toggleDarkMode,
      currentUser,
      editingEvent,
      showForm,
      openNewForm,
      openEditForm,
      closeForm,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
