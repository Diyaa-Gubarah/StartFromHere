import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '@context/ThemeContext';

/**
 * Higher-Order Component that wraps the entire application with:
 * - SafeAreaProvider (handles notches and safe areas)
 * - ThemeProvider (provides theme tokens via context)
 *
 * This eliminates the need for each screen to manage provider setup.
 *
 * Usage:
 *   const AppWithProviders = withThemeAndPadding(App);
 *   export default AppWithProviders;
 */
export const withThemeAndPadding = <P extends object>(
  WrappedComponent: React.ComponentType<P>,
): React.FC<P> => {
  const WithProviders: React.FC<P> = props => (
    <SafeAreaProvider>
      <ThemeProvider>
        <WrappedComponent {...props} />
      </ThemeProvider>
    </SafeAreaProvider>
  );

  WithProviders.displayName = `withThemeAndPadding(${
    WrappedComponent.displayName || WrappedComponent.name
  })`;

  return WithProviders;
};

export default withThemeAndPadding;
