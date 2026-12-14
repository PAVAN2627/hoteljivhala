import { Moon, Sun } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export function ThemeToggle({ lightOnImage = false }: { lightOnImage?: boolean }) {
  const { theme, toggleTheme } = useApp();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
      className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 ${
        theme === 'dark'
          ? 'bg-cream/15 text-amber-300 hover:bg-cream/25'
          : lightOnImage
            ? 'bg-cream/20 text-cream backdrop-blur-sm hover:bg-cream/30'
            : 'bg-forest/10 text-forest hover:bg-forest/20'
      }`}
    >
      {theme === 'light' ? <Moon className="h-4.5 w-4.5" /> : <Sun className="h-5 w-5" />}
    </button>
  );
}

export function LangToggle({ lightOnImage = false }: { lightOnImage?: boolean }) {
  const { lang, setLang } = useApp();
  return (
    <div
      className={`flex items-center rounded-full p-0.5 text-xs font-bold ${
        lang === 'en' ? 'bg-forest/10' : lightOnImage ? 'bg-cream/20' : 'bg-forest/10'
      }`}
      role="group"
      aria-label="Language"
    >
      {(['mr', 'en'] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-1.5 transition-all duration-300 ${
            lang === l
              ? 'bg-terra text-white shadow-sm'
              : lightOnImage
                ? 'text-cream/85 hover:text-cream'
                : 'text-forest/70 hover:text-forest'
          }`}
        >
          {l === 'mr' ? 'मराठी' : 'EN'}
        </button>
      ))}
    </div>
  );
}
