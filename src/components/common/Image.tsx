/**
 * Image.tsx
 * Reusable image component with loading state and fallback handling.
 */

import React, { useState, useMemo } from 'react';
import {
  Image as RNImage,
  ImageStyle,
  StyleSheet,
  View,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '@hooks';
import {
  SpacingKey,
  BorderRadiusKey,
  resolveSpacingKey,
  resolveBorderRadiusKey,
} from '@theme/themeUtils';

interface ImageProps {
  uri: string;
  width: number;
  height: number;
  /** Border radius as theme key or numeric value */
  borderRadius?: BorderRadiusKey | number;
  borderWidth?: number;
  borderColor?: string;
  /** Margin as theme key or numeric value */
  margin?: SpacingKey | number;
  marginHorizontal?: SpacingKey | number;
  marginVertical?: SpacingKey | number;
  marginTop?: SpacingKey | number;
  marginBottom?: SpacingKey | number;
  resizeMode?: ImageStyle['resizeMode'];
  style?: ImageStyle;
}

const Image = React.memo(
  React.forwardRef<any, ImageProps>(
    (
      {
        uri,
        width,
        height,
        borderRadius = 0,
        borderWidth,
        borderColor,
        margin,
        marginHorizontal,
        marginVertical,
        marginTop,
        marginBottom,
        resizeMode = 'cover',
        style,
      },
      ref,
    ) => {
      const { theme } = useTheme();
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState(false);

      // Memoize resolved theme values
      const resolvedValues = useMemo(() => {
        return {
          margin: resolveSpacingKey(margin, theme.spacing),
          marginHorizontal: resolveSpacingKey(marginHorizontal, theme.spacing),
          marginVertical: resolveSpacingKey(marginVertical, theme.spacing),
          marginTop: resolveSpacingKey(marginTop, theme.spacing),
          marginBottom: resolveSpacingKey(marginBottom, theme.spacing),
          borderRadius: resolveBorderRadiusKey(
            borderRadius,
            theme.borderRadius,
          ),
        };
      }, [
        margin,
        marginHorizontal,
        marginVertical,
        marginTop,
        marginBottom,
        borderRadius,
        theme,
      ]);

      return (
        <View
          ref={ref}
          style={[
            styles.container,
            {
              width,
              height,
              borderRadius: resolvedValues.borderRadius,
              borderWidth,
              borderColor,
              margin: resolvedValues.margin,
              marginHorizontal: resolvedValues.marginHorizontal,
              marginVertical: resolvedValues.marginVertical,
              marginTop: resolvedValues.marginTop,
              marginBottom: resolvedValues.marginBottom,
              backgroundColor: theme.colors.LIGHT_GRAY,
            },
          ]}
        >
          {!error && (
            <RNImage
              source={{ uri }}
              style={[
                { width, height, borderRadius: resolvedValues.borderRadius },
                style,
              ]}
              onLoadEnd={() => setLoading(false)}
              onError={() => {
                setLoading(false);
                setError(true);
              }}
              resizeMode={resizeMode}
            />
          )}
          {loading && !error && (
            <ActivityIndicator
              style={StyleSheet.absoluteFill}
              color={theme.colors.TEAL_BLUE}
              size="small"
            />
          )}
        </View>
      );
    },
  ),
);

Image.displayName = 'AppImage';

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Image;
