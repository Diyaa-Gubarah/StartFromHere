/**
 * ReelItem.tsx
 * Single full-screen reel: video + overlay.
 * Auto-plays when `isActive` is true; pauses otherwise.
 */

import React, { useRef, useCallback } from 'react';
import { StyleSheet, Dimensions, View } from 'react-native';
import Video from 'react-native-video';
import { useTheme } from '@hooks';
import ReelOverlay from './ReelOverlay';
import { ReelItem as ReelItemType } from '@types';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface ReelItemProps {
  item: ReelItemType;
  isActive: boolean;
  onBack: () => void;
}

const ReelItem: React.FC<ReelItemProps> = ({ item, isActive, onBack }) => {
  const { theme } = useTheme();
  const videoRef = useRef<any>(null);

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.BLACK_BG }]}
    >
      <Video
        ref={videoRef}
        source={{ uri: item.videoUrl }}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
        paused={!isActive}
        repeat
        muted={false}
        ignoreSilentSwitch="obey"
        playInBackground={false}
        playWhenInactive={false}
        // Buffering optimisations
        bufferConfig={{
          minBufferMs: 2000,
          maxBufferMs: 10000,
          bufferForPlaybackMs: 1000,
          bufferForPlaybackAfterRebufferMs: 2000,
        }}
      />
      <ReelOverlay item={item} onBack={onBack} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
});

export default ReelItem;
