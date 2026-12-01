import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppContext } from '@/context/AppContext';
import { useImpactStats } from '@/hooks/useImpactStats';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Colors, Spacing, Typography, Radius, Shadow } from '@/lib/constants';
import { CATEGORY_META } from '@/lib/categoryMeta';
import { useTranslation } from '@/i18n';
import type { WasteCategory } from '@/lib/types';

const CATEGORIES: WasteCategory[] = [
  'recyclable',
  'organic',
  'hazardous',
  'residual',
  'electronic',
  'unknown',
];

export default function ImpactScreen() {
  const { t } = useTranslation();
  const { history } = useAppContext();
  const stats = useImpactStats(history);

  if (stats.totalScans === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.title}>{t('impact.title')}</Text>
        </View>
        <EmptyState
          emoji="🌱"
          title={t('impact.emptyTitle')}
          subtitle={t('impact.emptySubtitle')}
        />
      </SafeAreaView>
    );
  }

  const maxCount = Math.max(...Object.values(stats.categoryBreakdown), 1);
  const activeCats = CATEGORIES.filter(
    (c) => (stats.categoryBreakdown[c] ?? 0) > 0,
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>{t('impact.title')}</Text>
          <Text style={styles.motivational}>{t('impact.motivational')}</Text>
        </View>

        {/* Hero stat card */}
        <View style={styles.heroCard}>
          <View style={styles.heroStat}>
            <Text style={styles.heroEmoji}>🔍</Text>
            <Text style={styles.heroValue}>{stats.totalScans}</Text>
            <Text style={styles.heroLabel}>{t('impact.totalScans')}</Text>
          </View>
          <View style={styles.heroDiv} />
          <View style={styles.heroStat}>
            <Text style={styles.heroEmoji}>🌿</Text>
            <Text style={[styles.heroValue, { color: Colors.accent }]}>
              {stats.totalCo2SavedKg}
            </Text>
            <Text style={styles.heroLabel}>
              {t('impact.co2Saved')} ({t('impact.kg')})
            </Text>
          </View>
          <View style={styles.heroDiv} />
          <View style={styles.heroStat}>
            <Text style={styles.heroEmoji}>💧</Text>
            <Text style={[styles.heroValue, { color: Colors.electronic }]}>
              {stats.totalWaterSavedLitres}
            </Text>
            <Text style={styles.heroLabel}>
              {t('impact.waterSaved')} ({t('impact.litres')})
            </Text>
          </View>
        </View>

        {/* Category breakdown */}
        {activeCats.length > 0 && (
          <Card style={styles.breakdownCard}>
            <Text style={styles.breakdownTitle}>
              📊 {t('impact.categoryBreakdown')}
            </Text>
            {activeCats.map((cat) => {
              const count = stats.categoryBreakdown[cat] ?? 0;
              const meta = CATEGORY_META[cat];
              const pct = count / maxCount;

              return (
                <View key={cat} style={styles.barRow}>
                  <Text style={styles.barEmoji}>{meta.emoji}</Text>
                  <View style={styles.barContent}>
                    <View style={styles.barLabelRow}>
                      <Text style={styles.barLabel}>{meta.label}</Text>
                      <View
                        style={[
                          styles.countBadge,
                          { backgroundColor: meta.lightColor },
                        ]}
                      >
                        <Text
                          style={[styles.countBadgeText, { color: meta.color }]}
                        >
                          {count}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.barTrack}>
                      <View
                        style={[
                          styles.barFill,
                          {
                            width: `${pct * 100}%`,
                            backgroundColor: meta.color,
                          },
                        ]}
                      />
                    </View>
                  </View>
                </View>
              );
            })}
          </Card>
        )}

        {/* Environment tip */}
        <Card style={styles.tipCard} padding={Spacing.md}>
          <Text style={styles.tipTitle}>🌍 Did You Know?</Text>
          <Text style={styles.tipText}>
            Recycling 1 kg of aluminium saves up to 9 kg of CO₂ — equivalent to
            driving 56 km in an average car. Keep scanning to grow your impact!
          </Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: {
    padding: Spacing.md,
    paddingBottom: 110,
    gap: Spacing.md,
  },
  header: { gap: 4 },
  title: { ...Typography.h2, color: Colors.textPrimary },
  motivational: { ...Typography.body, color: Colors.textSecondary },

  heroCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    ...Shadow.md,
  },
  heroStat: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xs,
    gap: 4,
  },
  heroDiv: {
    width: 1,
    backgroundColor: Colors.borderLight,
    marginVertical: Spacing.md,
  },
  heroEmoji: { fontSize: 26 },
  heroValue: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.primary,
    lineHeight: 32,
  },
  heroLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
    textAlign: 'center',
  },

  breakdownCard: { gap: Spacing.md },
  breakdownTitle: { ...Typography.h4, color: Colors.textPrimary },

  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  barEmoji: { fontSize: 20, width: 28, textAlign: 'center' },
  barContent: { flex: 1, gap: 4 },
  barLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  barLabel: { ...Typography.bodySmall, color: Colors.textPrimary },
  countBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Radius.pill,
  },
  countBadgeText: {
    ...Typography.caption,
    fontWeight: '700',
  },
  barTrack: {
    height: 8,
    backgroundColor: Colors.borderLight,
    borderRadius: 4,
    overflow: 'hidden',
  },
  barFill: { height: '100%', borderRadius: 4 },

  tipCard: { backgroundColor: Colors.accentSoft },
  tipTitle: {
    ...Typography.bodySmall,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 4,
  },
  tipText: { ...Typography.bodySmall, color: Colors.textPrimary, lineHeight: 20 },
});
