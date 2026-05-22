export function detectConflicts(newEvent, allEvents, excludeId = null) {
  return allEvents.filter((ev) => {
    if (excludeId && ev.id === excludeId) return false;
    return newEvent.startDate < ev.endDate && newEvent.endDate > ev.startDate;
  });
}
