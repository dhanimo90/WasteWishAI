import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAppContext } from '@/context/AppContext';
import { Card } from '@/components/ui/Card';
import { Colors, Spacing, Typography, Radius } from '@/lib/constants';
import { useTranslation } from '@/i18n';

export default function SettingsScreen() {
  const { t } = useTranslation();
  const { locale, setLocale, clearHistory } = useAppContext();

  function handleClearHistory() {
    Alert.alert(
      t('history.clearConfirmTitle'),
      t('history.clearConfirmMessage'),
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('history.clearAll'),
          style: 'destructive',
          onPress: clearHistory,
        },
      ],
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Text style={styles.closeText}>✕</Text>
        </Pressable>
        <Text style={styles.headerTitle}>{t('settings.title')}</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Language */}
        <Text style={styles.sectionLabel}>{t('settings.language')}</Text>
        <Card style={styles.card} padding={0}>
          <Pressable
            style={[styles.optionRow, locale === 'en' && styles.optionRowActive]}
            onPress={() => setLocale('en')}
          >
            <Text style={styles.optionFlag}>🇬🇧</Text>
            <Text style={styles.optionText}>{t('settings.english')}</Text>
            {locale === 'en' && <Text style={styles.checkmark}>✓</Text>}
          </Pressable>
          <View style={styles.separator} />
          <Pressable
            style={[styles.optionRow, locale === 'id' && styles.optionRowActive]}
            onPress={() => setLocale('id')}
          >
            <Text style={styles.optionFlag}>🇮🇩</Text>
            <Text style={styles.optionText}>{t('settings.indonesian')}</Text>
            {locale === 'id' && <Text style={styles.checkmark}>✓</Text>}
          </Pressable>
        </Card>

        {/* Data */}
        <Text style={styles.sectionLabel}>Data</Text>
        <Card style={styles.card} padding={0}>
          <Pressable style={styles.dangerRow} onPress={handleClearHistory}>
            <View>
              <Text style={styles.dangerText}>{t('settings.clearHistory')}</Text>
              <Text style={styles.dangerSubtext}>{t('settings.clearHistorySubtitle')}</Text>
            </View>
            <Text style={styles.dangerIcon}>🗑️</Text>
          </Pressable>
        </Card>

        {/* About */}
        <Text style={styles.sectionLabel}>{t('settings.about')}</Text>
        <Card style={styles.card} padding={Spacing.md}>
          <View style={styles.aboutHeader}>
            <Text style={styles.appIcon}>🌿</Text>
            <View>
              <Text style={styles.aboutAppName}>WasteWise AI</Text>
              <Text style={styles.aboutVersion}>{t('settings.appVersion')} 1.0.0</Text>
            </View>
          </View>
          <Text style={styles.aboutTagline}>
            From Waste Recognition to Intelligent Circular Economy
          </Text>
          <View style={styles.separator} />
          <Text style={styles.hackathon}>{t('settings.hackathon')}</Text>
        </Card>
      </ScrollView>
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
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  closeText: {
    fontSize: 20,
    color: Colors.textSecondary,
    width: 32,
    textAlign: 'center',
  },
  headerTitle: {
    ...Typography.h4,
    color: Colors.textPrimary,
  },
  content: {
    padding: Spacing.md,
    gap: Spacing.xs,
    paddingBottom: Spacing.xxl,
  },
  sectionLabel: {
    ...Typography.label,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: Spacing.md,
    marginBottom: Spacing.xs,
    paddingHorizontal: Spacing.xs,
  },
  card: { overflow: 'hidden' },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  optionRowActive: {
    backgroundColor: Colors.surfaceSecondary,
  },
  optionFlag: { fontSize: 24 },
  optionText: {
    flex: 1,
    ...Typography.bodyLarge,
    color: Colors.textPrimary,
  },
  checkmark: {
    fontSize: 18,
    color: Colors.primary,
    fontWeight: '700',
  },
  separator: {
    height: 1,
    backgroundColor: Colors.borderLight,
    marginHorizontal: Spacing.md,
  },
  dangerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  },
  dangerText: {
    ...Typography.bodyLarge,
    color: Colors.error,
    fontWeight: '600',
  },
  dangerSubtext: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  dangerIcon: { fontSize: 20 },
  aboutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.sm,
  },
  appIcon: { fontSize: 40 },
  aboutAppName: {
    ...Typography.h4,
    color: Colors.textPrimary,
  },
  aboutVersion: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  aboutTagline: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    fontStyle: 'italic',
    marginBottom: Spacing.md,
  },
  hackathon: {
    ...Typography.caption,
    color: Colors.textTertiary,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
});
