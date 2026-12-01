import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Colors, Spacing, Typography } from '@/lib/constants';

interface StatTile {
  emoji: string;
  value: string;
  label: string;
  color?: string;
}

interface StatsRowProps {
  stats: StatTile[];
}

export function StatsRow({ stats }: StatsRowProps) {
  return (
    <View style={styles.row}>
      {stats.map((stat, i) => (
        <Card key={i} style={styles.tile} padding={Spacing.md}>
          <Text style={styles.emoji}>{stat.emoji}</Text>
          <Text style={[styles.value, stat.color ? { color: stat.color } : {}]}>
            {stat.value}
          </Text>
          <Text style={styles.label}>{stat.label}</Text>
        </Card>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  tile: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  emoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  value: {
    ...Typography.h3,
    color: Colors.primary,
  },
  label: {
    ...Typography.caption,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
