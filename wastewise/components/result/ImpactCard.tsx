import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Colors, Spacing, Typography } from '@/lib/constants';
import { useTranslation } from '@/i18n';
import type { EnvironmentalImpact, ValueRange } from '@/lib/types';

interface ImpactCardProps {
  impact: EnvironmentalImpact | null;
  estimatedValue: ValueRange | null;
}

export function ImpactCard({ impact, estimatedValue }: ImpactCardProps) {
  const { t } = useTranslation();

  if (!impact && !estimatedValue) return null;

  return (
    <Card style={styles.card}>
      <Text style={styles.sectionTitle}>🌍 {t('result.environmentalImpact')}</Text>

      {impact && (
        <>
          <View style={styles.statRow}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{impact.co2SavedKg.toFixed(2)}</Text>
              <Text style={styles.statUnit}>kg CO₂</Text>
              <Text style={styles.statLabel}>{t('result.co2Saved')}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>{impact.waterSavedLitres.toFixed(1)}</Text>
              <Text style={styles.statUnit}>L</Text>
              <Text style={styles.statLabel}>{t('result.waterSaved')}</Text>
            </View>
          </View>
          {impact.notes && (
            <Text style={styles.notes}>{impact.notes}</Text>
          )}
          <Text style={styles.disclaimer}>{t('result.disclaimer')}</Text>
        </>
      )}

      {estimatedValue && (
        <View style={styles.valueBox}>
          <Text style={styles.valueLabel}>💰 {t('result.estimatedValue')}</Text>
          <Text style={styles.valueText}>
            {estimatedValue.min} – {estimatedValue.max} {estimatedValue.unit}
          </Text>
          <Text style={styles.disclaimer}>{t('result.valueDisclaimer')}</Text>
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
    backgroundColor: Colors.surfaceSecondary,
  },
  sectionTitle: {
    ...Typography.h4,
    color: Colors.primary,
    marginBottom: Spacing.md,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: Spacing.md,
  },
  stat: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.primary,
  },
  statUnit: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: -2,
  },
  statLabel: {
    ...Typography.label,
    color: Colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
  divider: {
    width: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.xs,
  },
  notes: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
    fontStyle: 'italic',
  },
  disclaimer: {
    ...Typography.caption,
    color: Colors.textTertiary,
    marginTop: Spacing.xs,
  },
  valueBox: {
    marginTop: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  valueLabel: {
    ...Typography.bodySmall,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  valueText: {
    ...Typography.h4,
    color: Colors.primary,
  },
});
