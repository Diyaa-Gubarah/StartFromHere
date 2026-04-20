import { useTheme } from '@hooks';
import React, { useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  FlatListProps,
  StyleSheet,
} from 'react-native';
import { AppText, AppView } from '.';

interface ListProps<T> extends Omit<FlatListProps<T>, 'renderItem'> {
  data: T[];
  renderItem: (item: T, index: number) => React.ReactElement;
  keyExtractor: (item: T) => string;
  emptyMessage?: string;
  loading?: boolean;
  itemHeight?: number;
  contentPadding?: number;
  contentPaddingHorizontal?: number;
  contentPaddingVertical?: number;
  emptyPadding?: number;
}

function List<T>({
  data,
  renderItem,
  keyExtractor,
  emptyMessage = 'No results found.',
  loading = false,
  itemHeight,
  contentPadding,
  contentPaddingHorizontal,
  contentPaddingVertical,
  emptyPadding,
  ...rest
}: ListProps<T>) {
  const { theme } = useTheme();

  const getItemLayout = useCallback(
    (_: ArrayLike<T> | null | undefined, index: number) => ({
      length: itemHeight ?? 0,
      offset: (itemHeight ?? 0) * index,
      index,
    }),
    [itemHeight],
  );

  const renderEmpty = () => (
    <AppView
      margin={emptyPadding}
      marginHorizontal={emptyPadding}
      marginVertical={emptyPadding}
      style={styles.empty}
    >
      {loading ? (
        <ActivityIndicator color={theme.colors.TEAL_BLUE} />
      ) : (
        <AppText size="body" color="SUBTITLE_GRAY" align="center">
          {emptyMessage}
        </AppText>
      )}
    </AppView>
  );

  return (
    <FlatList<T>
      data={data}
      renderItem={({ item, index }: { item: T; index: number }) =>
        renderItem(item, index)
      }
      keyExtractor={keyExtractor}
      ListEmptyComponent={renderEmpty}
      getItemLayout={itemHeight ? getItemLayout : undefined}
      removeClippedSubviews={true}
      maxToRenderPerBatch={10}
      windowSize={5}
      initialNumToRender={8}
      contentContainerStyle={
        data.length === 0
          ? [
              styles.emptyContainer,
              contentPadding !== undefined ||
              contentPaddingHorizontal !== undefined ||
              contentPaddingVertical !== undefined
                ? {
                    padding: contentPadding,
                    paddingHorizontal: contentPaddingHorizontal,
                    paddingVertical: contentPaddingVertical,
                  }
                : undefined,
            ]
          : undefined
      }
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  empty: {
    alignItems: 'center',
    padding: 32,
  },
  emptyContainer: {
    flex: 1,
  },
});

export default List;
