// context/ThemeContext.tsx

import type { ReactNode } from 'react';
import { createContext, useContext, useState } from 'react';

// Define the theme structure (should match what your components expect)
export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  card: string;
  text: string;
  subText: string;
  inputBg: string;
}

export interface ThemeContextType {
  theme: {
    dark: boolean;
    colors: ThemeColors;
  };
  toggleTheme: () => void;
  // Add other theme methods if needed
}

// Define your color palettes
export const Colors: ThemeColors = {
  primary: '#7E69C7', // Purple
  secondary: '#6FDB6F', // Green for secondary buttons
  background: '#544471', // Purple background from screenshots
  card: '#D9D9D9', // Light gray card color
  text: '#FFF', // White text
  subText: '#A1A1A1', // Gray for secondary text
  inputBg: '#D9D9D9', // Input field background (light gray)
};

// Initial theme object
const lightTheme = { dark: false, colors: Colors }; 
const darkTheme = { dark: true, colors: Colors }; // We use the same colors for now

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  // Simple state management example
  const [isDark, setIsDark] = useState(true); // Start with dark theme as per your UI

  const theme = isDark ? darkTheme : lightTheme;

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// CRITICAL: The custom hook that screens use
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    // This is the error that causes the blank screen!
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};