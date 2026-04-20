/**
 * CategoryChip.tsx
 * Tappable category filter chip.
 * Active state: teal background + white text.
 * Inactive state: light grey background + grey text.
 */

import React, { useCallback } from 'react';
import { StyleSheet } from 'react-native';
import { AppText, AppButton } from '../common';

interface CategoryChipProps {
  label: string;
  active: boolean;
  onPress: () => void;
}

const CategoryChip: React.FC<CategoryChipProps> = React.memo(
  ({ label, active, onPress }) => {
    const handlePress = useCallback(onPress, [onPress]);

    return (
      <AppButton
        onPress={handlePress}
        activeOpacity={0.7}
        backgroundColor={active ? 'CHIP_ACTIVE_BG' : 'CHIP_INACTIVE_BG'}
        borderRadius="pill"
        paddingHorizontal="md"
        paddingVertical={2}
        marginRight="sm"
        marginBottom="sm"
        alignItems="center"
        justifyContent="center"
        alignSelf="flex-start"
      >
        <AppText
          size="small"
          color={active ? 'CHIP_TEXT_ACTIVE' : 'CHIP_TEXT_INACTIVE'}
          weight="medium"
        >
          {label}
        </AppText>
      </AppButton>
    );
  },
);

CategoryChip.displayName = 'CategoryChip';

const styles = StyleSheet.create({
  chip: {
    alignSelf: 'flex-start',
  },
});

export default CategoryChip;
