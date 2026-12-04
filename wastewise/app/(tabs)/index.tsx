import React, { useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  FlatList,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAppContext } from '@/context/AppContext';
import { useImpactStats } from '@/hooks/useImpactStats';
import { CategoryBadge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Colors, Spacing, Typography, Radius, Shadow } from '@/lib/constants';
import { useTranslation } from '@/i18n';
import type { ScanResult } from '@/lib/types';

export default function HomeScreen() {
  const { t } = useTranslation();
  const { history } = useAppContext();
  const stats = useImpactStats(history);
  const recentScans = history.slice(0, 5);

  const handleScan = useCallback(() => router.push('/scanner'), []);
  const handleSettings = useCallback(() => router.push('/settings'), []);
  const handleViewAll = useCallback(() => router.push('/history'), []);
  const handleScanItem = useCallback(
    (id: string) => router.push({ pathname: '/result', params: { id } }),
    [],
  );

  // Scan flow at a glance: photo -> AI analysis -> recycling guide
  const howSteps = [
    t('home.scanButton'),
    t('scanner.analyseButton'),
    t('guide.title'),
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Header */}
        <View style={styles.heroSection}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.appName}>🌿 WasteWise AI</Text>
              <Text style={styles.greeting}>{t('home.greeting')}</Text>
            </View>
            <Pressable
              onPress={handleSettings}
              style={styles.settingsBtn}
              hitSlop={12}
              accessibilityLabel="Settings"
              accessibilityRole="button"
            >
              <Text style={styles.settingsIcon}>⚙️</Text>
            </Pressable>
          </View>
          <Text style={styles.subtitle}>{t('home.subtitle')}</Text>

          {/* Scan CTA Button */}
          <Pressable
            onPress={handleScan}
            style={({ pressed }) => [
              styles.scanButton,
              pressed && styles.scanButtonPressed,
            ]}
            accessibilityLabel={t('home.scanButton')}
            accessibilityRole="button"
          >
            <View style={styles.scanIconCircle}>
              <Text style={styles.scanIconEmoji}>📷</Text>
            </View>
            <View style={styles.scanTextBlock}>
              <Text style={styles.scanButtonTitle}>{t('home.scanButton')}</Text>
              <Text style={styles.scanButtonSub}>
                AI-powered waste identification
              </Text>
            </View>
            <Text style={styles.scanArrow}>›</Text>
          </Pressable>
        </View>

        {/* Impact Stats — always visible, even before the first scan (shows 0) */}
        <View style={styles.statsRow}>
          <StatTile
            emoji="🔍"
            value={String(stats.totalScans)}
            label={t('home.totalScanned')}
          />
          <View style={styles.statDivider} />
          <StatTile
            emoji="🌱"
            value={`${stats.totalCo2SavedKg} kg`}
            label={t('home.co2Saved')}
          />
          <View style={styles.statDivider} />
          <StatTile
            emoji="💧"
            value={`${stats.totalWaterSavedLitres} L`}
            label={t('impact.waterSaved')}
          />
        </View>

        {/* How it works — the scan flow at a glance */}
        <View style={styles.howSection}>
          {howSteps.map((label, i) => (
            <React.Fragment key={label}>
              <View style={styles.howStep}>
                <View style={styles.howNumber}>
                  <Text style={styles.howNumberText}>{i + 1}</Text>
                </View>
                <Text style={styles.howLabel} numberOfLines={2}>
                  {label}
                </Text>
              </View>
              {i < howSteps.length - 1 && (
                <Text style={styles.howArrow}>›</Text>
              )}
            </React.Fragment>
          ))}
        </View>

        {/* Recent Scans */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('home.recentScans')}</Text>
            {history.length > 0 && (
              <Pressable
                onPress={handleViewAll}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel={t('home.viewAll')}
              >
                <Text style={styles.viewAll}>{t('home.viewAll')} →</Text>
              </Pressable>
            )}
          </View>

          {recentScans.length === 0 ? (
            <Card style={styles.emptyCard} padding={Spacing.lg}>
              <Text style={styles.emptyEmoji}>🌍</Text>
              <Text style={styles.emptyTitle}>{t('home.noRecentScans')}</Text>
              <Text style={styles.emptySubtitle}>{t('home.startScanning')}</Text>
            </Card>
          ) : (
            <FlatList
              data={recentScans}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.recentList}
              getItemLayout={(_, index) => ({
                length: 148,
                offset: 148 * index + Spacing.sm * index,
                index,
              })}
              renderItem={({ item }) => (
                <RecentScanCard
                  item={item}
                  onPress={() => handleScanItem(item.id)}
                />
              )}
            />
          )}
        </View>

        {/* Eco Tip */}
        <View style={styles.section}>
          <Card style={styles.tipCard} padding={Spacing.md}>
            <View style={styles.tipHeader}>
              <Text style={styles.tipBadge}>💡 Eco Tip</Text>
            </View>
            <Text style={styles.tipText}>
              Recycling one aluminium can saves enough energy to power a TV for 3 hours. Every scan helps track your impact!
            </Text>
          </Card>
        </View>

        {/* Quick access categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Guide</Text>
          <View style={styles.quickGrid}>
            {QUICK_CATEGORIES.map((cat) => (
              <Pressable
                key={cat.id}
                style={({ pressed }) => [
                  styles.quickTile,
                  { borderColor: cat.color + '44' },
                  pressed && { opacity: 0.8 },
                ]}
                onPress={() => router.push('/guide')}
                accessibilityRole="button"
                accessibilityLabel={cat.name}
              >
                <Text style={styles.quickEmoji}>{cat.emoji}</Text>
                <Text style={[styles.quickLabel, { color: cat.color }]}>
                  {cat.name}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const QUICK_CATEGORIES = [
  { id: 'plastic', emoji: '🧴', name: 'Plastic', color: Colors.recyclable },
  { id: 'paper', emoji: '📦', name: 'Paper', color: '#D97706' },
  { id: 'glass', emoji: '🫙', name: 'Glass', color: Colors.electronic },
  { id: 'metal', emoji: '🥫', name: 'Metal', color: Colors.textSecondary },
  { id: 'organic', emoji: '🌱', name: 'Organic', color: Colors.organic },
  { id: 'ewaste', emoji: '📱', name: 'E-Waste', color: Colors.electronic },
];

function StatTile({ emoji, value, label }: { emoji: string; value: string; label: string }) {
  return (
    <View style={styles.statTile}>
      <Text style={styles.statEmoji}>{emoji}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const RecentScanCard = React.memo(function RecentScanCard({
  item,
  onPress,
}: {
  item: ScanResult;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.recentCard, pressed && { opacity: 0.85 }]}
      accessibilityRole="button"
      accessibilityLabel={`View ${item.objectName} scan result`}
    >
      {item.imageUri ? (
        <Image
          source={{ uri: item.imageUri }}
          style={styles.recentThumb}
          accessibilityElementsHidden
        />
      ) : (
        <View style={[styles.recentThumb, styles.recentThumbFallback]}>
          <Text style={{ fontSize: 28 }}>📷</Text>
        </View>
      )}
      <View style={styles.recentContent}>
        <Text style={styles.recentName} numberOfLines={1}>
          {item.objectName}
        </Text>
        <CategoryBadge category={item.wasteCategory} size="sm" />
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  scroll: { flex: 1 },
  content: { paddingBottom: 110 },

  /* Hero */
  heroSection: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    ...Shadow.lg,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  appName: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.accentLight,
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  greeting: {
    ...Typography.h2,
    color: Colors.surface,
    letterSpacing: -0.3,
  },
  settingsBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.md,
  },
  settingsIcon: { fontSize: 22 },
  subtitle: {
    ...Typography.body,
    color: Colors.accentLight,
    marginBottom: Spacing.md,
    marginTop: 2,
  },

  /* Scan button */
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    minHeight: 60,
    gap: Spacing.md,
    ...Shadow.lg,
  },
  scanButtonPressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.95,
  },
  scanIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanIconEmoji: { fontSize: 24 },
  scanTextBlock: { flex: 1 },
  scanButtonTitle: {
    ...Typography.h4,
    color: Colors.primary,
    fontWeight: '700',
  },
  scanButtonSub: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  scanArrow: {
    fontSize: 28,
    color: Colors.primary,
    fontWeight: '300',
    lineHeight: 32,
  },

  /* Stats */
  statsRow: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.md,
    marginTop: Spacing.md,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    ...Shadow.sm,
  },
  statTile: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.md,
    gap: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.borderLight,
    marginVertical: Spacing.sm,
  },
  statEmoji: { fontSize: 22 },
  statValue: {
    ...Typography.h3,
    color: Colors.primary,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
    textAlign: 'center',
  },

  /* How it works */
  howSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.md,
    marginTop: Spacing.md,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    ...Shadow.sm,
  },
  howStep: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  howNumber: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  howNumberText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primary,
  },
  howLabel: {
    ...Typography.caption,
    fontWeight: '600',
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  howArrow: {
    fontSize: 20,
    color: Colors.textTertiary,
    marginHorizontal: 2,
  },

  /* Section */
  section: {
    marginTop: Spacing.md,
    paddingHorizontal: Spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    ...Typography.h4,
    color: Colors.textPrimary,
  },
  viewAll: {
    ...Typography.bodySmall,
    color: Colors.accent,
    fontWeight: '600',
  },

  /* Empty */
  emptyCard: { alignItems: 'center' },
  emptyEmoji: { fontSize: 36, marginBottom: Spacing.sm },
  emptyTitle: {
    ...Typography.h4,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  emptySubtitle: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },

  /* Recent scans */
  recentList: { gap: Spacing.sm, paddingRight: Spacing.sm },
  recentCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    width: 140,
    ...Shadow.sm,
  },
  recentThumb: {
    width: 140,
    height: 100,
  },
  recentThumbFallback: {
    backgroundColor: Colors.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recentContent: {
    padding: Spacing.sm,
    gap: 6,
  },
  recentName: {
    ...Typography.bodySmall,
    fontWeight: '600',
    color: Colors.textPrimary,
  },

  /* Tip card */
  tipCard: {
    backgroundColor: Colors.accentSoft,
  },
  tipHeader: {
    marginBottom: Spacing.xs,
  },
  tipBadge: {
    ...Typography.label,
    color: Colors.primary,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  tipText: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    lineHeight: 20,
  },

  /* Quick grid */
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  quickTile: {
    flex: 1,
    minWidth: '28%',
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    gap: 6,
    ...Shadow.sm,
  },
  quickEmoji: { fontSize: 24 },
  quickLabel: {
    ...Typography.caption,
    fontWeight: '700',
  },
});
