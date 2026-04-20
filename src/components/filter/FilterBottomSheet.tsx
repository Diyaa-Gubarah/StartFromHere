import { AppText, AppView, AppButton } from '@components';
import { useTheme } from '@hooks';
import Slider from '@react-native-community/slider';
import { DEFAULT_FILTER, FilterState, PlaceCategory } from '@types';
import React, { useEffect, useState, useCallback } from 'react';
import {
  Dimensions,
  Modal,
  StyleSheet,
  TouchableWithoutFeedback,
} from 'react-native';
import CategoryChip from './CategoryChip';
import { CATEGORIES } from '@utils';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface FilterBottomSheetProps {
  visible: boolean;
  currentFilter: FilterState;
  onApply: (filter: FilterState) => void;
  onClose: () => void;
}

const FilterBottomSheet: React.FC<FilterBottomSheetProps> = ({
  visible,
  currentFilter,
  onApply,
  onClose,
}) => {
  const { theme } = useTheme();

  // Local draft state — only committed on Apply
  const [draftCategory, setDraftCategory] = useState<PlaceCategory>(
    currentFilter.selectedCategory,
  );
  const [draftDistance, setDraftDistance] = useState<number>(
    currentFilter.distanceKm,
  );

  // Sync draft when sheet opens
  useEffect(() => {
    if (visible) {
      setDraftCategory(currentFilter.selectedCategory);
      setDraftDistance(currentFilter.distanceKm);
    }
  }, [visible, currentFilter]);

  const handleReset = useCallback(() => {
    setDraftCategory(DEFAULT_FILTER.selectedCategory);
    setDraftDistance(DEFAULT_FILTER.distanceKm);
  }, []);

  const handleApply = useCallback(() => {
    onApply({ selectedCategory: draftCategory, distanceKm: draftDistance });
    onClose();
  }, [draftCategory, draftDistance, onApply, onClose]);

  const handleCategoryPress = useCallback((cat: PlaceCategory) => {
    setDraftCategory(cat);
  }, []);

  const handleDistanceChange = useCallback((value: number) => {
    setDraftDistance(value);
  }, []);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      {/* Dimmed backdrop */}
      <TouchableWithoutFeedback onPress={onClose}>
        <AppView flex={1} backgroundColor="rgba(0,0,0,0.4)" />
      </TouchableWithoutFeedback>

      {/* Sheet content */}
      <AppView paddingHorizontal="base" paddingVertical="base">
        {/* Header */}
        <AppView
          flexDirection="row"
          justifyContent="space-between"
          alignItems="center"
          marginBottom="base"
        >
          <AppText size="heading" weight="bold" color="DARK_TEXT">
            Filter
          </AppText>
          <AppButton
            onPress={onClose}
            hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
            alignItems="center"
            justifyContent="center"
          >
            <AppText size="title" color="SUBTITLE_GRAY" weight="bold">
              ✕
            </AppText>
          </AppButton>
        </AppView>

        {/* Category */}
        <AppText
          size="subtitle"
          weight="semibold"
          color="DARK_TEXT"
          marginBottom="sm"
        >
          Category
        </AppText>
        <AppView flexDirection="row" flexWrap="wrap">
          {CATEGORIES.map(cat => (
            <CategoryChip
              key={cat}
              label={cat}
              active={draftCategory === cat}
              onPress={() => handleCategoryPress(cat)}
            />
          ))}
        </AppView>

        {/* Distance */}
        <AppView marginTop="base" style={styles.distanceHeader}>
          <AppText size="subtitle" weight="semibold" color="DARK_TEXT">
            Distance
          </AppText>
          <AppText size="subtitle" color="DISTANCE_GRAY">
            {draftDistance.toFixed(1)}km
          </AppText>
        </AppView>
        <Slider
          style={{ width: '100%', height: 40 }}
          minimumValue={0}
          maximumValue={5}
          step={0.1}
          value={draftDistance}
          onValueChange={handleDistanceChange}
          minimumTrackTintColor={theme.colors.TEAL_BLUE}
          maximumTrackTintColor={theme.colors.BORDER_LIGHT}
          thumbTintColor={theme.colors.TEAL_BLUE}
        />

        {/* Action Buttons */}
        <AppView marginTop="base" flexDirection="row" alignItems="center">
          <AppButton
            onPress={handleReset}
            activeOpacity={0.8}
            borderWidth={1}
            borderColor="RESET_BTN_BORDER"
            borderRadius="pill"
            flex={1}
            marginRight="sm"
            paddingVertical="base"
            justifyContent="center"
          >
            <AppText
              size="subtitle"
              color="DARK_TEXT"
              weight="medium"
              align="center"
            >
              Reset
            </AppText>
          </AppButton>

          {/* Apply */}
          <AppButton
            onPress={handleApply}
            activeOpacity={0.8}
            backgroundColor="APPLY_BTN_BG"
            borderRadius="pill"
            flex={1}
            marginLeft="sm"
            paddingVertical="base"
            justifyContent="center"
          >
            <AppText
              size="subtitle"
              color="WHITE"
              weight="semibold"
              align="center"
            >
              Apply
            </AppText>
          </AppButton>
        </AppView>
      </AppView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  distanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  btn: {
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default FilterBottomSheet;
