import React from 'react';
import { Tabs } from 'expo-router';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Colors, Shadow } from '@/lib/constants';
import { useTranslation } from '@/i18n';

function TabIcon({
  emoji,
  focused,
  size = 22,
}: {
  emoji: string;
  focused: boolean;
  size?: number;
}) {
  return (
    <Text
      style={{ fontSize: size, opacity: focused ? 1 : 0.5 }}
      accessibilityElementsHidden
    >
      {emoji}
    </Text>
  );
}

function ScannerIcon({ focused }: { focused: boolean }) {
  return (
    <View
      style={[
        styles.scannerIcon,
        focused && styles.scannerIconActive,
      ]}
      accessibilityElementsHidden
    >
      <Text style={{ fontSize: 26 }}>📷</Text>
    </View>
  );
}

export default function TabsLayout() {
  const { t } = useTranslation();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textTertiary,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        tabBarItemStyle: styles.tabItem,
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t('tabs.home'),
          tabBarAccessibilityLabel: t('tabs.home'),
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🏠" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="guide"
        options={{
          title: t('tabs.guide'),
          tabBarAccessibilityLabel: t('tabs.guide'),
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="♻️" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="scanner"
        options={{
          title: t('tabs.scanner'),
          tabBarAccessibilityLabel: t('tabs.scanner'),
          tabBarIcon: ({ focused }) => <ScannerIcon focused={focused} />,
          tabBarLabelStyle: [styles.tabLabel, styles.scannerLabel],
          tabBarItemStyle: styles.scannerTabItem,
        }}
      />
      <Tabs.Screen
        name="impact"
        options={{
          title: t('tabs.impact'),
          tabBarAccessibilityLabel: t('tabs.impact'),
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🌿" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: t('tabs.history'),
          tabBarAccessibilityLabel: t('tabs.history'),
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🕐" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    height: Platform.OS === 'ios' ? 90 : 68,
    paddingBottom: Platform.OS === 'ios' ? 28 : 10,
    paddingTop: 8,
    ...Shadow.md,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  scannerLabel: {
    color: Colors.primary,
    fontWeight: '700',
  },
  tabItem: {
    paddingTop: 4,
  },
  scannerTabItem: {
    paddingTop: 0,
    marginTop: -8,
  },
  scannerIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    ...Shadow.lg,
  },
  scannerIconActive: {
    backgroundColor: Colors.primaryDark,
    transform: [{ scale: 1.05 }],
  },
});
