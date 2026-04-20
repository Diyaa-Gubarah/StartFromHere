/**
 * Text.tsx
 * Unified text component. Always use this instead of RN's <Text> directly
 * so that all typography tokens flow from the design system.
 */

import { useTheme } from '@hooks';
import { ColorKey } from '@theme';
import { FontSize, FontWeight } from '@theme';
import { SpacingKey, resolveSpacingKey } from '@theme/themeUtils';
import React, { useMemo } from 'react';
import { Text as RNText, TextStyle, StyleSheet } from 'react-native';

type SizeToken = keyof typeof FontSize;
type WeightToken = keyof typeof FontWeight;
type AlignToken = 'left' | 'center' | 'right';

interface TextProps {
  children: React.ReactNode;
  size?: SizeToken;
  color?: ColorKey;
  weight?: WeightToken;
  align?: AlignToken;
  /** Margin as theme key or numeric value */
  margin?: SpacingKey | number;
  marginHorizontal?: SpacingKey | number;
  marginVertical?: SpacingKey | number;
  marginTop?: SpacingKey | number;
  marginBottom?: SpacingKey | number;
  marginLeft?: SpacingKey | number;
  marginRight?: SpacingKey | number;
  flex?: number;
  style?: TextStyle;
  numberOfLines?: number;
}

const Text = React.memo(
  React.forwardRef<any, TextProps>(
    (
      {
        children,
        size = 'body',
        color = 'DARK_TEXT',
        weight = 'regular',
        align = 'left',
        margin,
        marginHorizontal,
        marginVertical,
        marginTop,
        marginBottom,
        marginLeft,
        marginRight,
        flex,
        style,
        numberOfLines,
      },
      ref,
    ) => {
      const { theme } = useTheme();

      // Memoize resolved theme values
      const resolvedValues = useMemo(() => {
        return {
          margin: resolveSpacingKey(margin, theme.spacing),
          marginHorizontal: resolveSpacingKey(marginHorizontal, theme.spacing),
          marginVertical: resolveSpacingKey(marginVertical, theme.spacing),
          marginTop: resolveSpacingKey(marginTop, theme.spacing),
          marginBottom: resolveSpacingKey(marginBottom, theme.spacing),
          marginLeft: resolveSpacingKey(marginLeft, theme.spacing),
          marginRight: resolveSpacingKey(marginRight, theme.spacing),
        };
      }, [
        margin,
        marginHorizontal,
        marginVertical,
        marginTop,
        marginBottom,
        marginLeft,
        marginRight,
        theme.spacing,
      ]);

      const computed = StyleSheet.flatten([
        {
          fontSize: theme.fontSize[size],
          fontWeight: theme.fontWeight[weight] as TextStyle['fontWeight'],
          color: theme.colors[color],
          textAlign: align,
          margin: resolvedValues.margin,
          marginHorizontal: resolvedValues.marginHorizontal,
          marginVertical: resolvedValues.marginVertical,
          marginTop: resolvedValues.marginTop,
          marginBottom: resolvedValues.marginBottom,
          marginLeft: resolvedValues.marginLeft,
          marginRight: resolvedValues.marginRight,
          flex,
        },
        style,
      ]);

      return (
        <RNText
          ref={ref}
          style={computed}
          numberOfLines={numberOfLines}
          allowFontScaling={false}
        >
          {children}
        </RNText>
      );
    },
  ),
);

Text.displayName = 'AppText';

export default Text;
