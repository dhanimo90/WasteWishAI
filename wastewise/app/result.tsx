import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { useAppContext } from '@/context/AppContext';
import { AnalysisCard } from '@/components/result/AnalysisCard';
import { RecyclingSteps } from '@/components/result/RecyclingSteps';
import { ImpactCard } from '@/components/result/ImpactCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { CATEGORY_META } from '@/lib/categoryMeta';
import { Colors, Spacing, Typography, Radius, Shadow } from '@/lib/constants';
import { useTranslation } from '@/i18n';

export default function ResultScreen() {
  const { t } = useTranslation();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { history } = useAppContext();

  const result = history.find((s) => s.id === id);

  if (!result) {
    return (
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <EmptyState
          emoji="🔍"
          title="Result not found"
          subtitle="This scan may have been deleted."
          action={
            <Pressable
              onPress={() => router.back()}
              style={styles.backBtn}
              accessibilityRole="button"
            >
              <Text style={styles.backBtnText}>{t('common.back')}</Text>
            </Pressable>
          }
        />
      </SafeAreaView>
    );
  }

  const categoryMeta = CATEGORY_META[result.wasteCategory];

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {/* Header with category colour accent */}
      <View style={[styles.header, { borderBottomColor: categoryMeta.color + '44' }]}>
        <Pressable
          onPress={() => router.back()}
          hitSlop={12}
          style={styles.closeBtn}
          accessibilityRole="button"
          accessibilityLabel={t('common.close')}
        >
          <Text style={styles.closeText}>✕</Text>
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerEmoji}>{categoryMeta.emoji}</Text>
          <Text style={styles.headerTitle}>{t('result.title')}</Text>
        </View>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Photo shown full and proportional (4:3) instead of a short cropped banner */}
        {result.imageUri ? (
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: result.imageUri }}
              style={styles.image}
              resizeMode="cover"
              accessibilityLabel={`Image of ${result.objectName}`}
            />
            <View
              style={[
                styles.imageStrip,
                { backgroundColor: categoryMeta.color },
              ]}
            />
          </View>
        ) : null}

        <AnalysisCard result={result} />
        <RecyclingSteps
          steps={result.recyclingInstructions}
          safetyPrecautions={result.safetyPrecautions}
        />
        <ImpactCard
          impact={result.environmentalImpact}
          estimatedValue={result.estimatedValue}
        />

        {/* Timestamp */}
        <Text style={styles.timestamp}>
          Scanned {new Date(result.timestamp).toLocaleString()}
        </Text>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={styles.scanAnotherBtn}
          onPress={() => {
            router.back();
            setTimeout(() => router.push('/scanner'), 100);
          }}
          accessibilityRole="button"
          accessibilityLabel={t('result.scanAnother')}
        >
          <Text style={styles.scanAnotherText}>📷 {t('result.scanAnother')}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
    borderBottomWidth: 2,
  },
  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    fontSize: 16,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerEmoji: { fontSize: 20 },
  headerTitle: {
    ...Typography.h4,
    color: Colors.textPrimary,
  },
  scroll: { flex: 1 },
  content: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl,
    gap: 0,
  },
  imageContainer: {
    marginBottom: Spacing.md,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    backgroundColor: Colors.surfaceSecondary,
    ...Shadow.md,
  },
  image: {
    width: '100%',
    aspectRatio: 4 / 3,
  },
  imageStrip: {
    height: 4,
    width: '100%',
  },
  timestamp: {
    ...Typography.caption,
    color: Colors.textTertiary,
    textAlign: 'center',
    marginTop: Spacing.xs,
  },
  footer: {
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  scanAnotherBtn: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    alignItems: 'center',
    minHeight: 52,
    justifyContent: 'center',
    ...Shadow.md,
  },
  scanAnotherText: {
    ...Typography.bodyLarge,
    color: Colors.surface,
    fontWeight: '700',
  },
  backBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
  },
  backBtnText: {
    ...Typography.body,
    color: Colors.surface,
    fontWeight: '600',
  },
});
