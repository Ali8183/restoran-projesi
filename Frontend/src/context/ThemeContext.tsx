import { createContext, useState, useEffect, type ReactNode } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

// Context'i oluştur
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Provider bileşenini oluştur
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    // Sayfa ilk yüklendiğinde localStorage'dan veya sistem tercihinden temayı al
    const savedTheme = localStorage.getItem('theme') as Theme | null;
    if (savedTheme) {
      return savedTheme;
    }
    // Sistem tercihini kontrol et
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;

    // Önceki temayı kaldır
    root.classList.remove(theme === 'light' ? 'dark' : 'light');
    // Yeni temayı ekle
    root.classList.add(theme);

    // Seçilen temayı localStorage'a kaydet
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};