import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Modal } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '@/lib/constants';

interface LoadingOverlayProps {
  visible: boolean;
  message?: string;
  submessage?: string;
}

export function LoadingOverlay({ visible, message, submessage }: LoadingOverlayProps) {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <ActivityIndicator size="large" color={Colors.accent} />
          {message && <Text style={styles.message}>{message}</Text>}
          {submessage && <Text style={styles.submessage}>{submessage}</Text>}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    alignItems: 'center',
    minWidth: 220,
    gap: Spacing.sm,
  },
  message: {
    ...Typography.h4,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
  submessage: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
