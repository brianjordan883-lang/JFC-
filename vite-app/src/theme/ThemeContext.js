import { createContext, useContext } from 'react';

export const ThemeContext = createContext(null);

// const { theme, toggle } = useTheme();   theme = 'dark' | 'light'
export function useTheme() {
  return useContext(ThemeContext);
}
