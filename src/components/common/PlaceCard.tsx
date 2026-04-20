import { useTheme } from '@hooks';
import { PlaceItem } from '@types';
import { formatDistance } from '@utils';
import React, { memo } from 'react';
import { StyleSheet } from 'react-native';
import { AppImage, AppText, AppView, AppButton } from '.';

// Eye icon placeholder (Unicode fallback; replace with react-native-vector-icons if desired)
const EyeIcon = () => (
  <AppText size="caption" color="SUBTITLE_GRAY">
    👁
  </AppText>
);

interface PlaceCardProps {
  item: PlaceItem;
  onPress?: (item: PlaceItem) => void;
}

const PlaceCard: React.FC<PlaceCardProps> = ({ item, onPress }) => {
  return (
    <AppButton
      activeOpacity={0.75}
      onPress={() => onPress?.(item)}
      flex={1}
      paddingVertical="sm"
      paddingHorizontal="base"
      borderWidth={1}
      borderColor="BORDER_LIGHT"
      backgroundColor="WHITE_BG"
      alignItems="center"
      justifyContent="flex-start"
      alignSelf="stretch"
      style={styles.card}
    >
      {/* Thumbnail with teal play badge */}
      <AppView style={styles.thumbnailWrapper}>
        <AppImage
          uri={item.thumbnailUrl}
          width={64}
          height={64}
          borderRadius="sm"
        />
        {/* Teal play button overlay */}
        <AppView style={styles.playBadge}>
          <AppText size="caption" color="WHITE">
            ▶
          </AppText>
        </AppView>
      </AppView>

      {/* AppText content */}
      <AppView style={styles.info}>
        <AppText
          size="subtitle"
          weight="semibold"
          color="DARK_TEXT"
          numberOfLines={1}
        >
          {item.title}
        </AppText>
        <AppView style={styles.subtitleRow}>
          <EyeIcon />
          <AppText
            size="caption"
            color="SUBTITLE_GRAY"
            style={{ marginLeft: 4 }}
          >
            {item.year} · {item.source}
          </AppText>
        </AppView>
      </AppView>

      {/* Distance */}
      <AppText size="caption" color="DISTANCE_GRAY" marginLeft="sm">
        {formatDistance(item.distanceKm)}
      </AppText>
    </AppButton>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbnailWrapper: {
    position: 'relative',
  },
  playBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
  },
  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  distance: {
    marginLeft: 8,
  },
});

// memo prevents re-rendering cards that haven't changed
export default memo(PlaceCard);
