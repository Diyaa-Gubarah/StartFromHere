import { Spacing, BorderRadius, FontSize, IconSize } from '@theme';

/** String keys for spacing values (e.g., "sm", "base", "md") */
export type SpacingKey = keyof typeof Spacing;

/** String keys for border radius values (e.g., "sm", "md", "lg", "pill") */
export type BorderRadiusKey = keyof typeof BorderRadius;

/** String keys for font sizes (e.g., "small", "body", "title") */
export type FontSizeKey = keyof typeof FontSize;

/** String keys for icon sizes (e.g., "sm", "md", "lg") */
export type IconSizeKey = keyof typeof IconSize;

/**
 * Resolves a spacing key to its numeric value.
 * Allows components to accept "sm" | "md" | "base" instead of numeric values.
 */
export const resolveSpacingKey = (
    key: SpacingKey | number | undefined,
    theme: typeof Spacing,
): number | undefined => {
    if (key === undefined) return undefined;
    if (typeof key === 'number') return key;
    return theme[key];
};

/**
 * Resolves a border radius key to its numeric value.
 */
export const resolveBorderRadiusKey = (
    key: BorderRadiusKey | number | undefined,
    theme: typeof BorderRadius,
): number | undefined => {
    if (key === undefined) return undefined;
    if (typeof key === 'number') return key;
    return theme[key];
};

/**
 * Resolves a font size key to its numeric value.
 */
export const resolveFontSizeKey = (
    key: FontSizeKey | number | undefined,
    theme: typeof FontSize,
): number | undefined => {
    if (key === undefined) return undefined;
    if (typeof key === 'number') return key;
    return theme[key];
};

/**
 * Resolves an icon size key to its numeric value.
 */
export const resolveIconSizeKey = (
    key: IconSizeKey | number | undefined,
    theme: typeof IconSize,
): number | undefined => {
    if (key === undefined) return undefined;
    if (typeof key === 'number') return key;
    return theme[key];
};
