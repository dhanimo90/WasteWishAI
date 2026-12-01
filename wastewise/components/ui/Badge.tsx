import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Radius, Typography } from '@/lib/constants';
import { CATEGORY_META } from '@/lib/categoryMeta';
import type { WasteCategory } from '@/lib/types';

interface BadgeProps {
  label: string;
  color?: string;
  lightColor?: string;
  size?: 'sm' | 'md';
}

interface CategoryBadgeProps {
  category: WasteCategory;
  size?: 'sm' | 'md';
}

export function Badge({ label, color = Colors.accent, lightColor, size = 'md' }: BadgeProps) {
  const bg = lightColor ?? color + '22';
  return (
    <View style={[styles.badge, { backgroundColor: bg }, size === 'sm' && styles.badgeSm]}>
      <Text style={[styles.text, { color }, size === 'sm' && styles.textSm]}>
        {label}
      </Text>
    </View>
  );
}

export function CategoryBadge({ category, size = 'md' }: CategoryBadgeProps) {
  const meta = CATEGORY_META[category];
  return (
    <Badge
      label={`${meta.emoji} ${meta.label}`}
      color={meta.color}
      lightColor={meta.lightColor}
      size={size}
    />
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.pill,
    alignSelf: 'flex-start',
  },
  badgeSm: {
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  text: {
    ...Typography.label,
    fontWeight: '600',
  },
  textSm: {
    fontSize: 11,
  },
});
