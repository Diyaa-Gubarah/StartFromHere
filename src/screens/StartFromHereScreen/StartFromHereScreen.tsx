import {
  AppList,
  AppText,
  AppView,
  FilterBottomSheet,
  PlaceCard,
  AppButton,
} from '@components';
import { useStartFromHere, useTheme } from '@hooks';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PlaceItem, RootStackParamList } from '@types';
import React, { useCallback, useMemo } from 'react';
import { StatusBar, StyleSheet } from 'react-native';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'StartFromHere'>;

// Card height used by getItemLayout for smooth scrolling
const CARD_HEIGHT = 80;

const StartFromHereScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const { theme } = useTheme();

  const {
    filteredItems,
    totalCount,
    isFilterOpen,
    appliedFilter,
    openFilter,
    closeFilter,
    applyFilter,
  } = useStartFromHere();

  const handleBack = useCallback(() => {
    if (navigation.canGoBack()) navigation.goBack();
  }, [navigation]);

  const renderItem = useCallback(
    (item: PlaceItem) => <PlaceCard item={item} />,
    [],
  );

  const keyExtractor = useCallback((item: PlaceItem) => item.id, []);

  return (
    <>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={theme.colors.WHITE_BG}
      />

      {/* Header: Back button + Title */}
      <AppView
        flexDirection="row"
        alignItems="center"
        justifyContent="space-between"
        paddingHorizontal="base"
        paddingVertical="sm"
      >
        <AppButton
          onPress={handleBack}
          hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
          alignItems="center"
          justifyContent="center"
        >
          <AppText size="title" color="BLACK_BG" weight="medium">
            ←
          </AppText>
        </AppButton>
        <AppText
          size="title"
          weight="semibold"
          color="BLACK_BG"
          marginHorizontal="base"
        >
          Start From Here
        </AppText>
        <AppView width={24} />
      </AppView>

      {/* Sub-header: Result count + Filter button */}
      <AppView
        flexDirection="row"
        alignItems="center"
        justifyContent="space-between"
        paddingHorizontal="base"
        paddingVertical="sm"
      >
        <AppText size="body" color="SUBTITLE_GRAY" weight="medium">
          {totalCount} Results
        </AppText>

        <AppButton
          onPress={openFilter}
          activeOpacity={0.7}
          backgroundColor="TEAL_BLUE"
          borderRadius="sm"
          padding="sm"
          alignItems="center"
          justifyContent="center"
        >
          <AppText size="body" color="WHITE">
            ⊞
          </AppText>
        </AppButton>
      </AppView>

      {/* List of place cards */}
      <AppList
        data={filteredItems}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        itemHeight={CARD_HEIGHT + 1}
        emptyMessage="No places match your filters."
      />

      {/* Filter bottom sheet modal */}
      <FilterBottomSheet
        visible={isFilterOpen}
        currentFilter={appliedFilter}
        onApply={applyFilter}
        onClose={closeFilter}
      />
    </>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
  },
  subHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  filterBtn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default StartFromHereScreen;
