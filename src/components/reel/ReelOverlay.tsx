/**
 * ReelOverlay.tsx
 * Semi-transparent overlay rendered on top of each full-screen reel video.
 *
 * Layout:
 *   ┌──────────────────────────────┐
 *   │ ← (back)          [eye]      │
 *   │                   [share]    │
 *   │                   [heart]    │
 *   │                   [...]      │
 *   │ avatar  username             │
 *   │ #hashtags       [▶ teal]     │
 *   └──────────────────────────────┘
 */

import React from 'react';
import { StyleSheet, View, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@hooks';
import Text from '@components/common/Text';
import { ReelItem } from '@types';
import { formatCount } from '@utils/formatters';

interface ReelOverlayProps {
  item: ReelItem;
  onBack: () => void;
}

const ReelOverlay: React.FC<ReelOverlayProps> = ({ item, onBack }) => {
  const { theme } = useTheme();

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      {/* Top bar */}
      <SafeAreaView style={styles.topBar}>
        <TouchableOpacity
          onPress={onBack}
          hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
          style={[
            styles.backBtn,
            {
              backgroundColor: theme.colors.OVERLAY_DARK,
              borderRadius: theme.borderRadius.pill,
            },
          ]}
        >
          <Text size="title" color="WHITE" weight="bold">
            ←
          </Text>
        </TouchableOpacity>
      </SafeAreaView>

      {/* Right-side action icons */}
      <View
        style={[styles.rightActions, { bottom: 120 }]}
        pointerEvents="box-none"
      >
        {/* Views */}
        <ActionIcon
          icon="👁"
          count={formatCount(item.viewCount)}
          colors={theme.colors}
        />
        {/* Share */}
        <ActionIcon
          icon="↗"
          count={formatCount(item.shareCount)}
          colors={theme.colors}
        />
        {/* Like */}
        <ActionIcon
          icon="♡"
          count={formatCount(item.likeCount)}
          colors={theme.colors}
        />
        {/* Three-dot menu */}
        <TouchableOpacity style={styles.iconBtn}>
          <Text size="heading" color="WHITE">
            ⋯
          </Text>
        </TouchableOpacity>
      </View>

      {/* Bottom bar */}
      <View
        style={[
          styles.bottomBar,
          {
            paddingHorizontal: theme.spacing.base,
            paddingBottom: theme.spacing.base,
            backgroundColor: theme.colors.OVERLAY_DARK,
          },
        ]}
        pointerEvents="box-none"
      >
        {/* Left: avatar + username + description */}
        <View style={styles.userSection}>
          <View style={styles.userRow}>
            <Image
              source={{ uri: item.avatarUrl }}
              style={[
                styles.avatar,
                {
                  borderRadius: theme.borderRadius.pill,
                  borderColor: theme.colors.WHITE,
                },
              ]}
            />
            <Text
              size="subtitle"
              color="WHITE"
              weight="semibold"
              marginLeft={theme.spacing.sm}
            >
              {item.username}
            </Text>
          </View>
          <Text
            size="small"
            color="WHITE"
            marginTop={theme.spacing.xs}
            style={{ opacity: 0.9 }}
            numberOfLines={2}
          >
            {item.description}
          </Text>
          <Text size="small" color="TEAL_BLUE" marginTop={2}>
            {item.hashtags}
          </Text>
        </View>

        {/* Right: teal play button */}
        <TouchableOpacity
          style={[
            styles.tealPlay,
            {
              backgroundColor: theme.colors.TEAL_BLUE,
              borderRadius: theme.borderRadius.pill,
            },
          ]}
        >
          <Text size="title" color="WHITE">
            ▶
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ── Sub-component: icon with label count ─────────────────────────────────────
interface ActionIconProps {
  icon: string;
  count: string;
  colors: ReturnType<typeof useTheme>['theme']['colors'];
}
const ActionIcon: React.FC<ActionIconProps> = ({ icon, count, colors }) => (
  <View style={[styles.iconBtn, { marginBottom: 20 }]}>
    <Text size="heading" color="WHITE">
      {icon}
    </Text>
    <Text
      size="caption"
      color="ICON_GRAY"
      align="center"
      style={{ marginTop: 2 }}
    >
      {count}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 8,
    zIndex: 10,
  },
  backBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightActions: {
    position: 'absolute',
    right: 16,
    alignItems: 'center',
  },
  iconBtn: {
    alignItems: 'center',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  userSection: {
    flex: 1,
    marginRight: 16,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 36,
    height: 36,
    borderWidth: 1.5,
  },
  tealPlay: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
});

export default ReelOverlay;
