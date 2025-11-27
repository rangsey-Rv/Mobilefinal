// context/ThemeContext.tsx (You should locate this file)

import React, { createContext, useContext, useState } from 'react';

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
  secondary: '#5B41A0', // Darker Purple
  background: '#1F1734', // Very dark background
  card: '#4A4363', // Card/Surface color
  text: '#FFF', // White text
  subText: '#D1D1D1', // Grayish white for secondary text
  inputBg: '#352D4E', // Input field background
};

// Initial theme object
const lightTheme = { dark: false, colors: Colors }; 
const darkTheme = { dark: true, colors: Colors }; // We use the same colors for now

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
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