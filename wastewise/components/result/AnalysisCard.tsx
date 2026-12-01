import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Badge, CategoryBadge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Colors, Spacing, Typography } from '@/lib/constants';
import { RECYCLABILITY_META } from '@/lib/categoryMeta';
import { useTranslation } from '@/i18n';
import type { ScanResult } from '@/lib/types';

interface AnalysisCardProps {
  result: ScanResult;
}

export function AnalysisCard({ result }: AnalysisCardProps) {
  const { t } = useTranslation();
  const recyclabilityMeta = RECYCLABILITY_META[result.recyclability];
  const confidencePct = Math.round(result.confidenceScore * 100);
  const confidenceColor =
    result.confidenceScore >= 0.8
      ? Colors.success
      : result.confidenceScore >= 0.6
      ? Colors.warning
      : Colors.error;

  return (
    <Card style={styles.card}>
      {/* Object name */}
      <Text style={styles.objectName}>{result.objectName}</Text>

      {/* Category + Recyclability badges */}
      <View style={styles.badgeRow}>
        <CategoryBadge category={result.wasteCategory} />
        <Badge
          label={recyclabilityMeta.label}
          color={recyclabilityMeta.color}
          size="sm"
        />
      </View>

      {/* Material */}
      <View style={styles.row}>
        <Text style={styles.label}>{t('result.materialType')}</Text>
        <Text style={styles.value}>{result.materialType}</Text>
      </View>

      {/* Confidence */}
      <View style={styles.confidenceSection}>
        <View style={styles.confidenceHeader}>
          <Text style={styles.label}>{t('result.confidence')}</Text>
          <Text style={[styles.confidencePct, { color: confidenceColor }]}>
            {confidencePct}%
          </Text>
        </View>
        <ProgressBar value={result.confidenceScore} color={confidenceColor} />
      </View>

      {/* Contamination */}
      {result.contaminationNotes && (
        <View style={styles.contaminationBox}>
          <Text style={styles.contaminationLabel}>⚠️ {t('result.contamination')}</Text>
          <Text style={styles.contaminationText}>{result.contaminationNotes}</Text>
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: Spacing.md },
  objectName: {
    ...Typography.h3,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
    flexWrap: 'wrap',
    marginBottom: Spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  label: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  value: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'right',
    marginLeft: Spacing.sm,
  },
  confidenceSection: {
    marginTop: Spacing.xs,
    gap: Spacing.xs,
  },
  confidenceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  confidencePct: {
    ...Typography.bodySmall,
    fontWeight: '700',
  },
  contaminationBox: {
    marginTop: Spacing.md,
    backgroundColor: Colors.warningLight,
    borderRadius: 8,
    padding: Spacing.sm,
  },
  contaminationLabel: {
    ...Typography.label,
    color: Colors.warning,
    fontWeight: '600',
    marginBottom: 4,
  },
  contaminationText: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
  },
});
