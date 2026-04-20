import { AppList, AppView, ReelItem } from '@components';
import { useActiveReel } from '@hooks';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ReelItem as ReelItemType, RootStackParamList } from '@types';
import { REEL_DATA } from '@utils';
import React, { useCallback, useRef } from 'react';
import { Dimensions, FlatList, StatusBar } from 'react-native';

const { height: SCREEN_HEIGHT, width: SCREEN_WIDTH } = Dimensions.get('window');

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Reels'>;

const ReelsScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const { activeIndex, onViewableItemsChanged, viewabilityConfig } =
    useActiveReel();

  // viewabilityConfigCallbackPairs keeps refs stable across re-renders
  const viewabilityConfigCallbackPairs = useRef([
    { viewabilityConfig, onViewableItemsChanged },
  ]);

  const handleBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  }, [navigation]);

  const renderItem = useCallback(
    ({ item, index }: { item: ReelItemType; index: number }) => (
      <ReelItem
        key={item.id}
        item={item}
        isActive={index === activeIndex}
        onBack={handleBack}
      />
    ),
    [activeIndex, handleBack],
  );

  const keyExtractor = useCallback((item: ReelItemType) => item.id, []);

  return (
    <AppView>
      <StatusBar hidden />
      <FlatList
        data={REEL_DATA}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        pagingEnabled
        snapToInterval={SCREEN_HEIGHT}
        snapToAlignment="start"
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        viewabilityConfigCallbackPairs={viewabilityConfigCallbackPairs.current}
        // Performance tweaks
        removeClippedSubviews
        maxToRenderPerBatch={2}
        windowSize={3}
        initialNumToRender={1}
        getItemLayout={(_, index) => ({
          length: SCREEN_HEIGHT,
          offset: SCREEN_HEIGHT * index,
          index,
        })}
      />
    </AppView>
  );
};

export default ReelsScreen;
