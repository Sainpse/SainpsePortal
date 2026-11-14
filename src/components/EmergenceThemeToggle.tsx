import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

export const EMERGENCE_THEME_STORAGE_KEY = 'sainpse_emergence_theme';

export interface EmergenceThemeToggleProps {
  theme?: 'dark' | 'light';
  onToggle?: (nextTheme: 'dark' | 'light') => void;
  className?: string;
  testId?: string;
}

function readStoredTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(EMERGENCE_THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors in restricted/incognito environments
  }
  return document.documentElement.classList.contains('emergence-theme-light') ? 'light' : 'dark';
}

function applyThemeClasses(nextTheme: 'dark' | 'light') {
  if (typeof document === 'undefined') return;
  const isLight = nextTheme === 'light';
  document.documentElement.classList.toggle('emergence-theme-light', isLight);
  const experienceRoot = document.querySelector('.emergence-experience');
  if (experienceRoot) {
    experienceRoot.classList.toggle('emergence-theme-light', isLight);
  }
}

export function EmergenceThemeToggle({
  theme,
  onToggle,
  className = '',
  testId = 'emergence-theme-toggle',
}: EmergenceThemeToggleProps) {
  const [internalTheme, setInternalTheme] = useState<'dark' | 'light'>(() => {
    if (theme === 'light' || theme === 'dark') return theme;
    return readStoredTheme();
  });

  useEffect(() => {
    if (theme === 'light' || theme === 'dark') {
      setInternalTheme(theme);
    }
  }, [theme]);

  useEffect(() => {
    applyThemeClasses(internalTheme);
  }, [internalTheme]);

  const isLight = internalTheme === 'light';

  const handleClick = () => {
    const nextTheme: 'dark' | 'light' = isLight ? 'dark' : 'light';
    setInternalTheme(nextTheme);
    applyThemeClasses(nextTheme);
    try {
      window.localStorage.setItem(EMERGENCE_THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore QuotaExceededError or security restrictions
    }
    onToggle?.(nextTheme);
  };

  return (
    <button
      type="button"
      data-testid={testId}
      className={`emergence-theme-toggle ${isLight ? 'is-light' : 'is-dark'} ${className}`.trim()}
      onClick={handleClick}
      aria-label={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
      aria-pressed={isLight}
      title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
    >
      <span className="emergence-theme-toggle__icon" aria-hidden="true">
        {isLight ? <Moon /> : <Sun />}
      </span>
      <span className="emergence-theme-toggle__label font-medium">
        {isLight ? 'Light Mode' : 'Dark Mode'}
      </span>
    </button>
  );
}

export default EmergenceThemeToggle;
