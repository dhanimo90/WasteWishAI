import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '@/components/ui/Card';
import { Colors, Spacing, Typography, Radius } from '@/lib/constants';
import { GUIDE_CATEGORIES, type GuideCategory } from '@/lib/guideData';
import { useTranslation } from '@/i18n';
import { useAppContext } from '@/context/AppContext';

export default function GuideScreen() {
  const { t } = useTranslation();
  const { locale } = useAppContext();
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    if (!q) return GUIDE_CATEGORIES;
    return GUIDE_CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.nameId.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q),
    );
  }, [search]);

  function toggle(id: string) {
    setExpanded((prev) => (prev === id ? null : id));
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>{t('guide.title')}</Text>
        <TextInput
          style={styles.search}
          placeholder={t('guide.search')}
          placeholderTextColor={Colors.textTertiary}
          value={search}
          onChangeText={setSearch}
          returnKeyType="search"
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyText}>{t('guide.noResults')}</Text>
          </View>
        }
        renderItem={({ item }) => (
          <GuideCard
            item={item}
            locale={locale}
            isExpanded={expanded === item.id}
            onToggle={() => toggle(item.id)}
            t={t}
          />
        )}
      />
    </SafeAreaView>
  );
}

function GuideCard({
  item,
  locale,
  isExpanded,
  onToggle,
  t,
}: {
  item: GuideCategory;
  locale: string;
  isExpanded: boolean;
  onToggle: () => void;
  t: (key: string) => string;
}) {
  const isId = locale === 'id';
  const name = isId ? item.nameId : item.name;
  const description = isId ? item.descriptionId : item.description;
  const instructions = isId ? item.instructionsId : item.instructions;
  const materials = isId ? item.acceptedMaterialsId : item.acceptedMaterials;

  return (
    <Card style={styles.card} padding={0}>
      <Pressable
        onPress={onToggle}
        style={({ pressed }) => [styles.cardHeader, pressed && { opacity: 0.85 }]}
      >
        <View style={[styles.iconCircle, { backgroundColor: item.color + '22' }]}>
          <Text style={styles.emoji}>{item.emoji}</Text>
        </View>
        <View style={styles.cardHeaderText}>
          <Text style={styles.categoryName}>{name}</Text>
          <Text style={styles.categoryDesc} numberOfLines={2}>{description}</Text>
        </View>
        <Text style={styles.chevron}>{isExpanded ? '▲' : '▼'}</Text>
      </Pressable>

      {isExpanded && (
        <View style={styles.expandedContent}>
          {/* Instructions */}
          <Text style={styles.sectionLabel}>♻️ {t('guide.howToRecycle')}</Text>
          {instructions.map((step, i) => (
            <View key={i} style={styles.stepRow}>
              <View style={[styles.stepDot, { backgroundColor: item.color }]} />
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}

          {/* Accepted materials */}
          <Text style={[styles.sectionLabel, { marginTop: Spacing.md }]}>
            ✅ {t('guide.acceptedMaterials')}
          </Text>
          <View style={styles.materialChips}>
            {materials.map((m, i) => (
              <View
                key={i}
                style={[styles.chip, { backgroundColor: item.color + '22' }]}
              >
                <Text style={[styles.chipText, { color: item.color }]}>{m}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    backgroundColor: Colors.background,
  },
  title: {
    ...Typography.h2,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  search: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    ...Typography.body,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  list: {
    padding: Spacing.md,
    gap: Spacing.sm,
    paddingBottom: 100,
  },
  card: { overflow: 'hidden' },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    gap: Spacing.md,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  emoji: { fontSize: 24 },
  cardHeaderText: { flex: 1 },
  categoryName: {
    ...Typography.h4,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  categoryDesc: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  chevron: {
    fontSize: 12,
    color: Colors.textTertiary,
  },
  expandedContent: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  sectionLabel: {
    ...Typography.bodySmall,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
    marginTop: Spacing.sm,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    marginBottom: Spacing.xs,
  },
  stepDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 7,
    flexShrink: 0,
  },
  stepText: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    flex: 1,
  },
  materialChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  chip: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
  chipText: {
    ...Typography.caption,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingTop: Spacing.xxl,
  },
  emptyEmoji: { fontSize: 48, marginBottom: Spacing.md },
  emptyText: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
});
