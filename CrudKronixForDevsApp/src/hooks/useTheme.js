import { useEffect, useState } from 'react';

const THEME_KEY = 'ems-crud-theme';

// Usa o tema salvo pelo usuário; na primeira visita, segue a preferência do
// sistema operacional.
function getInitialTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'dark' || savedTheme === 'clean') return savedTheme;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'clean';
}

// Controla o tema da aplicação ("clean" ou "dark"). O Tailwind aplica as
// classes dark: sempre que o <html> possui a classe "dark".
export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  // Sincroniza a escolha com o documento e com o localStorage a cada troca.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((current) => (current === 'dark' ? 'clean' : 'dark'));
  }

  return { theme, toggleTheme };
}
