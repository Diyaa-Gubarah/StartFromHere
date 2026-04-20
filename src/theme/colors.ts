export const ReelColors = {
  BLACK_BG: '#000000',
  WHITE: '#FFFFFF',
  TEAL_BLUE: '#2E8AB3',
  ICON_GRAY: '#B0B0B0',
  OVERLAY_DARK: 'rgba(0, 0, 0, 0.4)',
} as const;

export const StartColors = {
  WHITE_BG: '#FFFFFF',
  LIGHT_GRAY: '#F3F4F6',
  DARK_TEXT: '#1F2937',
  SUBTITLE_GRAY: '#6B7280',
  TEAL_BLUE: '#2E8AB3',
  CHIP_ACTIVE_BG: '#2E8AB3',
  CHIP_INACTIVE_BG: '#F3F4F6',
  CHIP_TEXT_ACTIVE: '#FFFFFF',
  CHIP_TEXT_INACTIVE: '#6B7280',
  BORDER_LIGHT: '#E5E7EB',
  DISTANCE_GRAY: '#9CA3AF',
  RESET_BTN_BORDER: '#D1D5DB',
  APPLY_BTN_BG: '#2E8AB3',
} as const;

export const Colors = {
  ...ReelColors,
  ...StartColors,
} as const;

export type ColorKey = keyof typeof Colors;
