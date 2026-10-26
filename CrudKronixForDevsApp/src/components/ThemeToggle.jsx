import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

// Botão que alterna entre os modos clean e dark. O texto indica o modo para o
// qual o usuário vai mudar ao clicar.
function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const Icon = isDark ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      className={`inline-flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${className}`}
    >
      <Icon size={16} aria-hidden="true" />
      {isDark ? 'CLEAN' : 'DARK'}
    </button>
  );
}

export default ThemeToggle;
