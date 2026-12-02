import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { Colors, Shadow } from '@/lib/constants';
import { MAX_CONTENT_WIDTH } from '@/lib/responsive';

/**
 * On web: wraps content in a centered, phone-width container with a subtle
 * card shadow so it looks like a mobile app on desktop browsers.
 * On native: renders children directly with no wrapper overhead.
 */
export function WebShell({ children }: { children: React.ReactNode }) {
  if (Platform.OS !== 'web') return <>{children}</>;

  return (
    <View style={styles.backdrop}>
      <View style={styles.phone}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'flex-start',
    // @ts-ignore web-only
    minHeight: '100vh',
  },
  phone: {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
    flex: 1,
    backgroundColor: Colors.background,
    // @ts-ignore web-only
    minHeight: '100vh',
    ...Shadow.lg,
  },
});
