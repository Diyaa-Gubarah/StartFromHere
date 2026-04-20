/**
 * useActiveReel.ts
 * Tracks the index of the currently visible reel using FlatList's
 * onViewableItemsChanged callback. Drives auto-play / pause logic.
 */

import { useRef, useState, useCallback } from 'react';
import { ViewToken } from 'react-native';

interface UseActiveReelReturn {
  activeIndex: number;
  onViewableItemsChanged: (info: { viewableItems: ViewToken[] }) => void;
  viewabilityConfig: { itemVisiblePercentThreshold: number };
}

export const useActiveReel = (): UseActiveReelReturn => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  // Must be stable across renders — keep in a ref
  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setActiveIndex(viewableItems[0].index);
      }
    },
    [],
  );

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 60,
  }).current;

  return { activeIndex, onViewableItemsChanged, viewabilityConfig };
};

