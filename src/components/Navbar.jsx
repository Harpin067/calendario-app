import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { darkMode, toggleDarkMode } = useApp();

  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-6 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-2">
        <span className="text-2xl">📅</span>
        <span className="text-xl font-semibold text-gray-800 dark:text-white">CalendApp</span>
      </div>

      <button
        onClick={toggleDarkMode}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-700 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
      >
        {darkMode ? '☀️ Claro' : '🌙 Oscuro'}
      </button>
    </nav>
  );
}
