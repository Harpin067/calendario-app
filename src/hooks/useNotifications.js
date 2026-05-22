import { useEffect, useRef } from 'react';

export function useNotifications(events) {
  const timers = useRef([]);

  useEffect(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];

    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }

    events.forEach((event) => {
      if (!event.startDate) return;
      const fireAt = event.startDate.getTime() - 5 * 60 * 1000;
      const delay = fireAt - Date.now();
      if (delay > 0) {
        const id = setTimeout(() => {
          new Notification(`Próximo evento: ${event.title}`, {
            body: `Comienza en 5 minutos`,
            icon: '/vite.svg',
          });
        }, delay);
        timers.current.push(id);
      }
    });

    return () => timers.current.forEach(clearTimeout);
  }, [events]);
}
