import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAppContext } from '@/context/AppContext';
import { HistoryItem } from '@/components/history/HistoryItem';
import { EmptyState } from '@/components/ui/EmptyState';
import { Colors, Spacing, Typography } from '@/lib/constants';
import { useTranslation } from '@/i18n';
import type { ScanResult } from '@/lib/types';

const ITEM_HEIGHT = 88; // thumb 64 + padding 2*12 = 88

export default function HistoryScreen() {
  const { t } = useTranslation();
  const { history, deleteScan, clearHistory } = useAppContext();

  const handleDelete = useCallback(
    (id: string, name: string) => {
      Alert.alert(t('history.deleteItem'), name, [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('history.deleteConfirm'),
          style: 'destructive',
          onPress: () => deleteScan(id),
        },
      ]);
    },
    [t, deleteScan],
  );

  const handleClearAll = useCallback(() => {
    Alert.alert(t('history.clearConfirmTitle'), t('history.clearConfirmMessage'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('history.clearAll'),
        style: 'destructive',
        onPress: clearHistory,
      },
    ]);
  }, [t, clearHistory]);

  const handlePress = useCallback((id: string) => {
    router.push({ pathname: '/result', params: { id } });
  }, []);

  const getItemLayout = useCallback(
    (_: ArrayLike<ScanResult> | null | undefined, index: number) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * index,
      index,
    }),
    [],
  );

  const renderItem = useCallback(
    ({ item }: { item: ScanResult }) => (
      <HistoryItem
        item={item}
        onPress={() => handlePress(item.id)}
        onDelete={() => handleDelete(item.id, item.objectName)}
      />
    ),
    [handlePress, handleDelete],
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{t('history.title')}</Text>
          {history.length > 0 && (
            <Text style={styles.count}>
              {history.length} scan{history.length !== 1 ? 's' : ''}
            </Text>
          )}
        </View>
        {history.length > 0 && (
          <Pressable
            onPress={handleClearAll}
            hitSlop={8}
            style={styles.clearBtn}
            accessibilityRole="button"
            accessibilityLabel={t('history.clearAll')}
          >
            <Text style={styles.clearAll}>{t('history.clearAll')}</Text>
          </Pressable>
        )}
      </View>

      {history.length === 0 ? (
        <EmptyState
          emoji="🕐"
          title={t('history.empty')}
          subtitle={t('history.emptySubtitle')}
        />
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          getItemLayout={getItemLayout}
          removeClippedSubviews
          initialNumToRender={12}
          maxToRenderPerBatch={10}
          windowSize={10}
          renderItem={renderItem}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  title: {
    ...Typography.h2,
    color: Colors.textPrimary,
  },
  count: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  clearBtn: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    minHeight: 44,
    justifyContent: 'center',
  },
  clearAll: {
    ...Typography.bodySmall,
    color: Colors.error,
    fontWeight: '600',
  },
  list: {
    paddingHorizontal: Spacing.md,
    paddingBottom: 100,
    paddingTop: Spacing.sm,
  },
});
