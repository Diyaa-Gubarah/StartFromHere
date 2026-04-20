import React, { useMemo } from 'react';
import {
  TouchableOpacity,
  ActivityIndicator,
  ViewStyle,
  FlexStyle,
} from 'react-native';
import { useTheme } from '@hooks';
import { ColorKey } from '@theme';
import {
  SpacingKey,
  BorderRadiusKey,
  resolveSpacingKey,
  resolveBorderRadiusKey,
} from '@theme/themeUtils';

interface AppButtonProps {
  children?: React.ReactNode;
  onPress?: () => void;
  onLongPress?: () => void;
  disabled?: boolean;
  /** Replaces children with a spinner while true */
  loading?: boolean;
  activeOpacity?: number;
  hitSlop?: { top?: number; right?: number; bottom?: number; left?: number };
  /** Padding as theme key (e.g., "sm", "md") or numeric value */
  padding?: SpacingKey | number;
  paddingHorizontal?: SpacingKey | number;
  paddingVertical?: SpacingKey | number;
  /** Margin as theme key or numeric value */
  margin?: SpacingKey | number;
  marginHorizontal?: SpacingKey | number;
  marginVertical?: SpacingKey | number;
  marginTop?: SpacingKey | number;
  marginBottom?: SpacingKey | number;
  marginLeft?: SpacingKey | number;
  marginRight?: SpacingKey | number;
  backgroundColor?: ColorKey | string;
  /** Border radius as theme key (e.g., "pill", "md") or numeric value */
  borderRadius?: BorderRadiusKey | number;
  borderWidth?: number;
  borderColor?: ColorKey | string;
  width?: number;
  height?: number;
  flex?: number;
  alignSelf?: FlexStyle['alignSelf'];
  alignItems?: FlexStyle['alignItems'];
  justifyContent?: FlexStyle['justifyContent'];
  style?: ViewStyle;
}

const AppButton = React.memo(
  React.forwardRef<any, AppButtonProps>(
    (
      {
        children,
        onPress,
        onLongPress,
        disabled = false,
        loading = false,
        activeOpacity = 0.75,
        hitSlop,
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
        borderWidth,
        borderColor,
        width,
        height,
        flex,
        alignSelf,
        alignItems,
        justifyContent,
        marginLeft,
        marginRight,
        style,
      },
      ref,
    ) => {
      const { theme } = useTheme();
      const isInteractive = !disabled && !loading;

      // Memoize resolved theme values to prevent unnecessary re-calculations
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
          marginLeft: resolveSpacingKey(marginLeft, theme.spacing),
          marginRight: resolveSpacingKey(marginRight, theme.spacing),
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
        marginLeft,
        marginRight,
        borderRadius,
        backgroundColor,
        borderColor,
        theme,
      ]);

      return (
        <TouchableOpacity
          ref={ref}
          onPress={isInteractive ? onPress : undefined}
          onLongPress={isInteractive ? onLongPress : undefined}
          activeOpacity={isInteractive ? activeOpacity : 1}
          hitSlop={hitSlop}
          style={[
            {
              opacity: disabled ? 0.45 : 1,
              padding: resolvedValues.padding,
              paddingHorizontal: resolvedValues.paddingHorizontal,
              paddingVertical: resolvedValues.paddingVertical,
              margin: resolvedValues.margin,
              marginHorizontal: resolvedValues.marginHorizontal,
              marginVertical: resolvedValues.marginVertical,
              marginTop: resolvedValues.marginTop,
              marginBottom: resolvedValues.marginBottom,
              marginLeft: resolvedValues.marginLeft,
              marginRight: resolvedValues.marginRight,
              backgroundColor: resolvedValues.backgroundColor,
              borderRadius: resolvedValues.borderRadius,
              borderWidth,
              borderColor: resolvedValues.borderColor,
              width,
              height,
              flex,
              alignSelf,
              alignItems,
              justifyContent,
            },
            style,
          ]}
        >
          {loading ? (
            <ActivityIndicator size="small" color={theme.colors.TEAL_BLUE} />
          ) : (
            children
          )}
        </TouchableOpacity>
      );
    },
  ),
);

AppButton.displayName = 'AppButton';

export default AppButton;
