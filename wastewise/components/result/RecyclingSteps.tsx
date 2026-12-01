import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Colors, Spacing, Typography } from '@/lib/constants';
import { useTranslation } from '@/i18n';

interface RecyclingStepsProps {
  steps: string[];
  safetyPrecautions: string[];
}

export function RecyclingSteps({ steps, safetyPrecautions }: RecyclingStepsProps) {
  const { t } = useTranslation();

  return (
    <>
      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>♻️ {t('result.recyclingInstructions')}</Text>
        {steps.map((step, i) => (
          <View key={i} style={styles.stepRow}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>{i + 1}</Text>
            </View>
            <Text style={styles.stepText}>{step}</Text>
          </View>
        ))}
      </Card>

      {safetyPrecautions.length > 0 && (
        <Card style={styles.safetyCard as any}>
          <Text style={styles.safetyTitle}>🛡️ {t('result.safetyPrecautions')}</Text>
          {safetyPrecautions.map((precaution, i) => (
            <View key={i} style={styles.safetyRow}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.safetyText}>{precaution}</Text>
            </View>
          ))}
        </Card>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: Spacing.md },
  sectionTitle: {
    ...Typography.h4,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.accentLight,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  stepNumberText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
  },
  stepText: {
    ...Typography.body,
    color: Colors.textPrimary,
    flex: 1,
    paddingTop: 2,
  },
  safetyCard: {
    backgroundColor: Colors.warningLight,
  },
  safetyTitle: {
    ...Typography.h4,
    color: Colors.warning,
    marginBottom: Spacing.sm,
  },
  safetyRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  bullet: {
    color: Colors.warning,
    fontWeight: '700',
  },
  safetyText: {
    ...Typography.body,
    color: Colors.textPrimary,
    flex: 1,
  },
});
