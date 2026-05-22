// ✅ Importar funciones necesarias de Firebase
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// ✅ Configuración de Firebase (obtenida de Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyD4m457TtPS4mg4KzZi1UMW8IYStTntK4c",
  authDomain: "calendario-app-95935.firebaseapp.com",
  projectId: "calendario-app-95935",
  storageBucket: "calendario-app-95935.appspot.com",
  messagingSenderId: "442792234819",
  appId: "1:442792234819:web:7a9ee7e13050ffda3769f6"
};

// ✅ Inicializar Firebase
const app = initializeApp(firebaseConfig);

// ✅ Obtener referencia a Firestore
export const db = getFirestore(app);

// ✅ Exportar app para uso en otros módulos si es necesario
export default app;