# 📅 Plan MVP: Aplicación de Calendario con React + Firebase

## **Objetivo**
Construir un calendario interactivo funcional con React y Firebase Firestore, enfocado en gestión de eventos empresariales.

---

## **Fase 1: Setup & Firebase (1 hora)**

### Tareas:
1. Crear proyecto React con Vite
2. Configurar Firebase (Firestore)
3. Crear usuario temporal/hardcodeado para testing
4. Establecer estructura base del proyecto

### Comandos iniciales:
```bash
npm create vite@latest calendario-app -- --template react
cd calendario-app
npm install
npm install firebase react-calendar date-fns
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Estructura de carpetas:
```
src/
├── components/
│   ├── Calendar.jsx          # Componente principal del calendario
│   ├── EventForm.jsx         # Formulario para crear/editar eventos
│   ├── EventList.jsx         # Lista de eventos del día/semana
│   └── Navbar.jsx            # Barra de navegación
├── pages/
│   └── Dashboard.jsx         # Página principal
├── services/
│   ├── firebaseConfig.js     # Configuración Firebase
│   ├── eventService.js       # Funciones CRUD de eventos
│   └── utils.js              # Funciones auxiliares
├── App.jsx
├── main.jsx
├── index.css                 # Estilos Tailwind
└── .env.local                # Variables de entorno (NO commitear)
```

---

## **Fase 2: Calendario Base (5 horas)**

### Sprint 2.1: Componente Calendario (2 horas)
- [ ] Crear componente `Calendar.jsx` con librería `react-calendar`
- [ ] Implementar vistas: mes, semana
- [ ] Seleccionar fecha y mostrar eventos del día
- [ ] Estilos básicos con Tailwind

### Sprint 2.2: Crear Eventos (2 horas)
- [ ] Componente `EventForm.jsx` con campos:
  - Título del evento
  - Descripción
  - Fecha y hora inicio
  - Fecha y hora fin
  - Botón guardar
- [ ] Validar que la hora fin sea mayor a hora inicio
- [ ] Guardar en Firestore

### Sprint 2.3: Listar y Sincronizar (1 hora)
- [ ] Componente `EventList.jsx`
- [ ] Traer eventos en tiempo real de Firestore
- [ ] Mostrar eventos del día seleccionado
- [ ] Implementar editar evento (actualizar Firestore)
- [ ] Implementar eliminar evento

---

## **Fase 3: Funcionalidades Clave (5 horas)**

### Sprint 3.1: Compartir Eventos (1.5 horas)
- [ ] Campo para agregar emails de usuarios
- [ ] Guardar lista de compartidos en el evento
- [ ] Mostrar con quién está compartido cada evento
- [ ] Validar emails válidos

### Sprint 3.2: Detectar Conflictos (1.5 horas)
- [ ] Función que detecte solapamiento de horarios
- [ ] Alerta visual cuando hay conflicto (color rojo/amarillo)
- [ ] Mostrar qué evento entra en conflicto
- [ ] Permitir crear evento de todas formas (con advertencia)

### Sprint 3.3: Notificaciones y Reportes (1.5 horas)
- [ ] Notificaciones locales del navegador (5 min antes)
- [ ] Reporte: tiempo total en reuniones (por día/semana/mes)
- [ ] Mostrar disponibilidad del usuario

### Sprint 3.4: Estilos y Polish (0.5 horas)
- [ ] Aplicar Tailwind CSS a toda la app
- [ ] Responsive design (mobile-first)
- [ ] Animaciones simples

---

## **Fase 4: Deploy (1 hora)**

### Tareas:
- [ ] Crear proyecto en Firebase Console
- [ ] Configurar Firebase Hosting
- [ ] Deploy: `firebase deploy`
- [ ] Testing en producción

---

## **Componentes Clave a Desarrollar**

### 1. **firebaseConfig.js**
```javascript
// Inicializar Firebase
// Importar funciones necesarias
// Exportar db, auth
```

### 2. **eventService.js**
```javascript
// createEvent(event) - Crear evento
// getEventsByDate(date) - Obtener eventos por fecha
// getEventsInRange(startDate, endDate) - Rango de fechas
// updateEvent(id, updatedEvent) - Actualizar evento
// deleteEvent(id) - Eliminar evento
// subscribeToEvents(date, callback) - Sincronización en tiempo real
// detectConflicts(newEvent, allEvents) - Detectar solapamientos
```

### 3. **Calendar.jsx**
```javascript
// Estados: selectedDate, events, view (mes/semana)
// useEffect para traer eventos
// Manejo de clicks en fechas
// Mostrar eventos del día seleccionado
```

### 4. **EventForm.jsx**
```javascript
// Estados: title, description, startDate, startTime, endDate, endTime, sharedWith
// Validaciones antes de guardar
// Mostrar conflictos detectados
// Botones: Guardar, Cancelar
```

### 5. **EventList.jsx**
```javascript
// Listar eventos del día/fecha seleccionada
// Botones: Editar, Eliminar
// Mostrar hora, duración, usuarios compartidos
// Indicar conflictos con color
```

---

## **Estructura de datos Firestore**

### Colección: `events`
```json
{
  "id": "auto-generado",
  "title": "string",
  "description": "string",
  "startDate": "timestamp",
  "endDate": "timestamp",
  "createdBy": "user-id",
  "sharedWith": ["email1@example.com", "email2@example.com"],
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

---

## **Reglas de Firestore (Seguridad)**

```javascript
// Modo desarrollo primero, luego:
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /events/{document=**} {
      allow read, write: if true; // Cambiar después con autenticación
    }
  }
}
```

---

## **Variables de Entorno (.env.local)**

```
VITE_FIREBASE_API_KEY=xxx
VITE_FIREBASE_AUTH_DOMAIN=xxx
VITE_FIREBASE_PROJECT_ID=xxx
VITE_FIREBASE_STORAGE_BUCKET=xxx
VITE_FIREBASE_MESSAGING_SENDER_ID=xxx
VITE_FIREBASE_APP_ID=xxx
```

---

## **Testing Manual**

- [ ] Crear evento y verificar en Firestore
- [ ] Editar evento y verificar cambios
- [ ] Eliminar evento
- [ ] Crear eventos con conflicto y ver alerta
- [ ] Compartir evento con múltiples usuarios
- [ ] Recibir notificación 5 min antes
- [ ] Ver reporte de horas en reuniones
- [ ] Cambiar vista (mes/semana)

---

## **Notas Importantes**

- Usuario hardcodeado: `test@example.com` (cambiar después con login)
- Usar `date-fns` para manipulación de fechas
- `react-calendar` para componente base
- Tailwind para estilos rápidos
- Firebase Firestore en tiempo real (escucha cambios automáticamente)

---


