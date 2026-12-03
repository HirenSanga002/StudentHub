import { Menu, Moon, Sun, LogOut } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

export default function Navbar({ title, onMenuClick }) {
  const { admin, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
    toast.info('You have been logged out');
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[#E2E8F0] bg-white/80 px-4 backdrop-blur dark:border-slate-700/60 dark:bg-[#181B22]/80 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2">
        <button className="icon-btn lg:hidden" onClick={onMenuClick} aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-semibold">{title}</h1>
      </div>

      <div className="flex items-center gap-1">
        <button
          className="icon-btn"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        <div className="mx-1 flex items-center gap-2 rounded-full py-1 pl-1 pr-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
            {admin?.email?.[0]?.toUpperCase() || 'A'}
          </span>
          <span className="hidden max-w-[10rem] truncate text-sm font-medium sm:block">{admin?.email}</span>
        </div>

        <button className="icon-btn" onClick={handleLogout} aria-label="Logout" title="Logout">
          <LogOut className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
