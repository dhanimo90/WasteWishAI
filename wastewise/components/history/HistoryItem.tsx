import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import { CategoryBadge } from '@/components/ui/Badge';
import { Colors, Radius, Shadow, Spacing, Typography } from '@/lib/constants';
import type { ScanResult } from '@/lib/types';

interface HistoryItemProps {
  item: ScanResult;
  onPress: () => void;
  onDelete: () => void;
}

export const HistoryItem = React.memo(function HistoryItem({
  item,
  onPress,
  onDelete,
}: HistoryItemProps) {
  const date = new Date(item.timestamp);
  const formatted = date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`${item.objectName}, ${item.wasteCategory}, scanned ${formatted}`}
    >
      {/* Thumbnail */}
      <View style={styles.thumbContainer}>
        {item.imageUri ? (
          <Image
            source={{ uri: item.imageUri }}
            style={styles.thumb}
            accessibilityElementsHidden
          />
        ) : (
          <View style={[styles.thumb, styles.thumbFallback]}>
            <Text style={styles.thumbEmoji}>📷</Text>
          </View>
        )}
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.objectName} numberOfLines={1}>
          {item.objectName}
        </Text>
        <CategoryBadge category={item.wasteCategory} size="sm" />
        <Text style={styles.meta} numberOfLines={1}>
          {item.materialType} · {formatted}
        </Text>
      </View>

      {/* Delete */}
      <Pressable
        onPress={onDelete}
        hitSlop={12}
        style={styles.deleteBtn}
        accessibilityRole="button"
        accessibilityLabel={`Delete ${item.objectName}`}
      >
        <Text style={styles.deleteIcon}>🗑️</Text>
      </Pressable>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.sm,
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
    ...Shadow.sm,
  },
  pressed: { opacity: 0.85, transform: [{ scale: 0.99 }] },
  thumbContainer: { flexShrink: 0 },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: Radius.md,
  },
  thumbFallback: {
    backgroundColor: Colors.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbEmoji: { fontSize: 24 },
  content: { flex: 1, gap: 5 },
  objectName: {
    ...Typography.bodySmall,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  meta: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  deleteBtn: {
    padding: Spacing.xs,
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteIcon: { fontSize: 18 },
});
