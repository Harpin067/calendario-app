# Spec: Calendario App MVP
**Fecha:** 2026-05-22
**Stack:** React + Vite + Firebase Firestore + Tailwind CSS

---

## Objetivo

Aplicación de calendario interactivo para gestión de eventos empresariales. Usuario único hardcodeado (`test@example.com`) para el MVP. Interfaz light/dark con modo claro por defecto.

---

## Arquitectura

Patrón: React Context para estado global + Firebase Firestore como backend en tiempo real.

```
src/
├── context/
│   └── AppContext.jsx          # EventContext + ThemeContext (events, selectedDate, darkMode, currentUser)
├── components/
│   ├── Navbar.jsx              # Logo + toggle dark/light
│   ├── Calendar.jsx            # Vista mensual con react-calendar, marca días con eventos
│   ├── EventList.jsx           # Eventos del día seleccionado (solo renderizado)
│   ├── EventForm.jsx           # Modal crear/editar evento con validación y detección de conflictos
│   ├── ConflictAlert.jsx       # Banner amarillo con lista de eventos solapados
│   └── TimeSummary.jsx         # Cálculo y display de horas totales (día/semana/mes)
├── pages/
│   └── Dashboard.jsx           # Layout dos columnas: Calendar | EventList + TimeSummary
├── services/
│   ├── firebaseConfig.js       # Configuración Firebase
│   ├── eventService.js         # CRUD + suscripción en tiempo real
│   └── conflictUtils.js        # Lógica de detección de solapamiento
├── hooks/
│   └── useNotifications.js     # Notificaciones del navegador (5 min antes)
```

---

## Estado Global (AppContext)

```javascript
{
  events: [],
  selectedDate: Date,
  darkMode: false,
  currentUser: "test@example.com",
  editingEvent: null,
  showForm: false,
}
```

---

## Modelo de Datos Firestore

**Colección:** `events`

```json
{
  "id": "auto-generado",
  "title": "string",
  "description": "string",
  "startDate": "Timestamp",
  "endDate": "Timestamp",
  "createdBy": "test@example.com",
  "sharedWith": ["email1@example.com"],
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

---

## Detección de Conflictos

```
conflicto si: newEvent.startDate < existing.endDate && newEvent.endDate > existing.startDate
```

Se muestra ConflictAlert pero el usuario puede guardar de todas formas.

---

## UI / Estilos

- Tailwind CSS, `darkMode: 'class'`
- Modo claro por defecto, toggle en Navbar
- Responsive mobile-first: una columna en mobile, dos en md+
- Paleta empresarial: azul primario (blue-600), grises neutros

---

## Fuera de Scope (MVP)

- Autenticación real (Firebase Auth)
- Vistas de semana en calendario
- Invitaciones por email reales
- Deploy a Firebase Hosting
