/**
 * View.tsx
 * Flexible container component that maps to theme spacing tokens.
 * Use this in place of RN's <View> to ensure consistent spacing.
 */

import { useTheme } from '@hooks';
import { ColorKey } from '@theme';
import {
  SpacingKey,
  BorderRadiusKey,
  resolveSpacingKey,
  resolveBorderRadiusKey,
} from '@theme/themeUtils';
import React, { useMemo } from 'react';
import { View as RNView, ViewStyle, StyleSheet, FlexStyle } from 'react-native';

interface ViewProps {
  children?: React.ReactNode;
  flex?: number;
  flexDirection?: FlexStyle['flexDirection'];
  flexWrap?: FlexStyle['flexWrap'];
  alignItems?: FlexStyle['alignItems'];
  justifyContent?: FlexStyle['justifyContent'];
  /** Padding as theme key or numeric value */
  padding?: SpacingKey | number;
  paddingHorizontal?: SpacingKey | number;
  paddingVertical?: SpacingKey | number;
  /** Margin as theme key or numeric value */
  margin?: SpacingKey | number;
  marginHorizontal?: SpacingKey | number;
  marginVertical?: SpacingKey | number;
  marginTop?: SpacingKey | number;
  marginBottom?: SpacingKey | number;
  width?: number;
  height?: number;
  backgroundColor?: ColorKey | string;
  /** Border radius as theme key or numeric value */
  borderRadius?: BorderRadiusKey | number;
  borderWidth?: number;
  borderColor?: ColorKey | string;
  overflow?: ViewStyle['overflow'];
  position?: ViewStyle['position'];
  style?: ViewStyle;
}

const View = React.memo(
  React.forwardRef<any, ViewProps>(
    (
      {
        children,
        flex,
        flexDirection,
        flexWrap,
        alignItems,
        justifyContent,
        padding,
        paddingHorizontal,
        paddingVertical,
        margin,
        marginHorizontal,
        marginVertical,
        marginTop,
        marginBottom,
        width,
        height,
        backgroundColor,
        borderRadius,
        borderWidth,
        borderColor,
        overflow,
        position,
        style,
      },
      ref,
    ) => {
      const { theme } = useTheme();

      // Memoize resolved theme values
      const resolvedValues = useMemo(() => {
        return {
          padding: resolveSpacingKey(padding, theme.spacing),
          paddingHorizontal: resolveSpacingKey(
            paddingHorizontal,
            theme.spacing,
          ),
          paddingVertical: resolveSpacingKey(paddingVertical, theme.spacing),
          margin: resolveSpacingKey(margin, theme.spacing),
          marginHorizontal: resolveSpacingKey(marginHorizontal, theme.spacing),
          marginVertical: resolveSpacingKey(marginVertical, theme.spacing),
          marginTop: resolveSpacingKey(marginTop, theme.spacing),
          marginBottom: resolveSpacingKey(marginBottom, theme.spacing),
          borderRadius: resolveBorderRadiusKey(
            borderRadius,
            theme.borderRadius,
          ),
          backgroundColor: backgroundColor
            ? backgroundColor in theme.colors
              ? theme.colors[backgroundColor as ColorKey]
              : backgroundColor
            : undefined,
          borderColor: borderColor
            ? borderColor in theme.colors
              ? theme.colors[borderColor as ColorKey]
              : borderColor
            : undefined,
        };
      }, [
        padding,
        paddingHorizontal,
        paddingVertical,
        margin,
        marginHorizontal,
        marginVertical,
        marginTop,
        marginBottom,
        backgroundColor,
        borderRadius,
        borderColor,
        theme,
      ]);

      const computed = StyleSheet.flatten([
        {
          width,
          height,
          flex,
          flexDirection,
          flexWrap,
          alignItems,
          justifyContent,
          padding: resolvedValues.padding,
          paddingHorizontal: resolvedValues.paddingHorizontal,
          paddingVertical: resolvedValues.paddingVertical,
          margin: resolvedValues.margin,
          marginHorizontal: resolvedValues.marginHorizontal,
          marginVertical: resolvedValues.marginVertical,
          marginTop: resolvedValues.marginTop,
          marginBottom: resolvedValues.marginBottom,
          backgroundColor: resolvedValues.backgroundColor,
          borderRadius: resolvedValues.borderRadius,
          borderWidth,
          borderColor: resolvedValues.borderColor,
          overflow,
          position,
        },
        style,
      ]);

      return (
        <RNView ref={ref} style={computed}>
          {children}
        </RNView>
      );
    },
  ),
);

View.displayName = 'AppView';

export default View;
