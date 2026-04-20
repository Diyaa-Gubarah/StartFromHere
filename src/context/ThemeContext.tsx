import React, { createContext, useContext, ReactNode } from 'react';
import {
  Colors,
  ColorKey,
  Spacing,
  FontSize,
  FontWeight,
  BorderRadius,
  IconSize,
} from '@theme';

export interface Theme {
  colors: typeof Colors;
  spacing: typeof Spacing;
  fontSize: typeof FontSize;
  fontWeight: typeof FontWeight;
  borderRadius: typeof BorderRadius;
  iconSize: typeof IconSize;
  color: (key: ColorKey) => string;
}

const ThemeContext = createContext<Theme | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const color = (key: ColorKey): string => Colors[key];

  const theme: Theme = {
    colors: Colors,
    spacing: Spacing,
    fontSize: FontSize,
    fontWeight: FontWeight,
    borderRadius: BorderRadius,
    iconSize: IconSize,
    color,
  };

  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = (): { theme: Theme } => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return { theme: context };
};
