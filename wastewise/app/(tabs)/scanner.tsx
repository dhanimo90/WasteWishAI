import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  Alert,
  Linking,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { LoadingOverlay } from '@/components/ui/LoadingOverlay';
import { useAnalysis } from '@/hooks/useAnalysis';
import { useAppContext } from '@/context/AppContext';
import { Colors, Spacing, Typography, Radius, Shadow } from '@/lib/constants';
import { useTranslation } from '@/i18n';

type ScannerMode = 'camera' | 'preview';

export default function ScannerScreen() {
  const { t } = useTranslation();
  const [permission, requestPermission] = useCameraPermissions();
  const [mode, setMode] = useState<ScannerMode>('camera');
  const [previewUri, setPreviewUri] = useState<string | null>(null);
  const cameraRef = useRef<CameraView>(null);
  const { state, analyse, reset } = useAnalysis();
  const { addScan } = useAppContext();

  const isLoading = state.status === 'validating' || state.status === 'uploading';

  const handleCapture = useCallback(async () => {
    if (!cameraRef.current) return;
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.9 });
      if (photo?.uri) {
        setPreviewUri(photo.uri);
        setMode('preview');
      }
    } catch {
      Alert.alert('Error', 'Failed to take photo. Please try again.');
    }
  }, []);

  const handlePickFromLibrary = useCallback(async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.9,
      allowsEditing: false,
    });
    if (!result.canceled && result.assets[0]) {
      setPreviewUri(result.assets[0].uri);
      setMode('preview');
    }
  }, []);

  const handleAnalyse = useCallback(async () => {
    if (!previewUri) return;
    const result = await analyse(previewUri);
    if (result) {
      addScan(result);
      router.push({ pathname: '/result', params: { id: result.id } });
      setTimeout(() => {
        reset();
        setPreviewUri(null);
        setMode('camera');
      }, 500);
    }
  }, [previewUri, analyse, addScan, reset]);

  const handleRetake = useCallback(() => {
    reset();
    setPreviewUri(null);
    setMode('camera');
  }, [reset]);

  if (!permission) {
    return <View style={styles.flex} />;
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.permissionContainer}>
          <View style={styles.permissionIconWrap}>
            <Text style={styles.permissionEmoji}>📷</Text>
          </View>
          <Text style={styles.permissionTitle}>{t('scanner.cameraPermissionTitle')}</Text>
          <Text style={styles.permissionMessage}>{t('scanner.cameraPermissionMessage')}</Text>
          <Pressable
            style={styles.permissionBtn}
            onPress={requestPermission}
            accessibilityRole="button"
            accessibilityLabel="Grant camera permission"
          >
            <Text style={styles.permissionBtnText}>Grant Permission</Text>
          </Pressable>
          <Pressable
            style={styles.settingsLink}
            onPress={() => Linking.openSettings()}
            accessibilityRole="button"
          >
            <Text style={styles.settingsLinkText}>{t('scanner.openSettings')}</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  if (mode === 'preview' && previewUri) {
    return (
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <LoadingOverlay
          visible={isLoading}
          message={t('scanner.analysing')}
          submessage={t('scanner.pleaseWait')}
        />

        <View style={styles.previewHeader}>
          <Pressable
            onPress={handleRetake}
            hitSlop={12}
            style={styles.backBtn}
            accessibilityRole="button"
            accessibilityLabel={t('scanner.retake')}
          >
            <Text style={styles.backText}>‹</Text>
          </Pressable>
          <Text style={styles.previewTitle}>{t('scanner.title')}</Text>
          <View style={{ width: 44 }} />
        </View>

        <ScrollView contentContainerStyle={styles.previewContent} showsVerticalScrollIndicator={false}>
          <Image
            source={{ uri: previewUri }}
            style={styles.previewImage}
            accessibilityLabel="Selected waste image"
          />

          {state.status === 'error' && (
            <View
              style={[
                styles.errorBox,
                state.code === 'LOW_CONFIDENCE' && styles.errorBoxWarning,
              ]}
              accessibilityRole="alert"
            >
              <Text style={styles.errorEmoji}>
                {state.code === 'LOW_CONFIDENCE' ? '🔍' : '⚠️'}
              </Text>
              <Text style={styles.errorText}>{state.message}</Text>
            </View>
          )}

          <View style={styles.tipsBox}>
            <Text style={styles.tipsTitle}>✨ {t('scanner.tips')}</Text>
            {[t('scanner.tip1'), t('scanner.tip2'), t('scanner.tip3')].map((tip, i) => (
              <View key={i} style={styles.tipRow}>
                <View style={styles.tipDot} />
                <Text style={styles.tipItem}>{tip}</Text>
              </View>
            ))}
          </View>
        </ScrollView>

        <View style={styles.previewActions}>
          <Pressable
            style={styles.retakeBtn}
            onPress={handleRetake}
            accessibilityRole="button"
            accessibilityLabel={t('scanner.retake')}
          >
            <Text style={styles.retakeBtnText}>↩ {t('scanner.retake')}</Text>
          </Pressable>
          <Pressable
            style={[styles.analyseBtn, isLoading && styles.disabledBtn]}
            onPress={handleAnalyse}
            disabled={isLoading}
            accessibilityRole="button"
            accessibilityLabel={t('scanner.analyseButton')}
            accessibilityState={{ disabled: isLoading }}
          >
            <Text style={styles.analyseBtnText}>
              {isLoading ? '⏳ ' + t('common.loading') : '🔍 ' + t('scanner.analyseButton')}
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.flex}>
      <CameraView style={styles.camera} ref={cameraRef} facing="back">
        {/* Top bar */}
        <SafeAreaView style={styles.cameraOverlay} edges={['top']}>
          <View style={styles.cameraHeader}>
            <View style={styles.cameraHeaderPill}>
              <Text style={styles.cameraTitle}>🌿 {t('scanner.title')}</Text>
            </View>
          </View>
        </SafeAreaView>

        {/* Viewfinder */}
        <View style={styles.viewfinderContainer} pointerEvents="none">
          <View style={styles.viewfinder}>
            <View style={[styles.corner, styles.cornerTL]} />
            <View style={[styles.corner, styles.cornerTR]} />
            <View style={[styles.corner, styles.cornerBL]} />
            <View style={[styles.corner, styles.cornerBR]} />
          </View>
          <Text style={styles.viewfinderHint}>Point camera at waste item</Text>
        </View>

        {/* Bottom controls */}
        <SafeAreaView style={styles.cameraControls} edges={['bottom']}>
          <View style={styles.controlsRow}>
            <Pressable
              onPress={handlePickFromLibrary}
              style={styles.libraryBtn}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel={t('scanner.pickFromLibrary')}
            >
              <View style={styles.libraryIconWrap}>
                <Text style={styles.libraryIcon}>🖼️</Text>
              </View>
              <Text style={styles.libraryText}>{t('scanner.pickFromLibrary')}</Text>
            </Pressable>

            <Pressable
              onPress={handleCapture}
              style={styles.captureBtn}
              accessibilityRole="button"
              accessibilityLabel={t('scanner.capture')}
            >
              <View style={styles.captureRing}>
                <View style={styles.captureInner} />
              </View>
            </Pressable>

            <View style={{ width: 80 }} />
          </View>
        </SafeAreaView>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safe: { flex: 1, backgroundColor: Colors.background },
  camera: { flex: 1 },

  permissionContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  permissionIconWrap: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  permissionEmoji: { fontSize: 48 },
  permissionTitle: {
    ...Typography.h3,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  permissionMessage: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  permissionBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    marginBottom: Spacing.sm,
    minWidth: 200,
    alignItems: 'center',
    ...Shadow.md,
  },
  permissionBtnText: {
    ...Typography.bodyLarge,
    color: Colors.surface,
    fontWeight: '700',
  },
  settingsLink: { padding: Spacing.sm },
  settingsLinkText: { ...Typography.body, color: Colors.accent },

  cameraOverlay: { position: 'absolute', top: 0, left: 0, right: 0 },
  cameraHeader: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    alignItems: 'flex-start',
  },
  cameraHeaderPill: {
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radius.pill,
  },
  cameraTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.surface,
  },

  viewfinderContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewfinder: {
    width: 260,
    height: 260,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderColor: Colors.surface,
    borderWidth: 3,
  },
  cornerTL: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderTopLeftRadius: 6,
  },
  cornerTR: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
    borderTopRightRadius: 6,
  },
  cornerBL: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
    borderBottomLeftRadius: 6,
  },
  cornerBR: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderBottomRightRadius: 6,
  },
  viewfinderHint: {
    marginTop: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: Radius.pill,
    color: Colors.surface,
    fontSize: 13,
    fontWeight: '500',
  },

  cameraControls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    paddingTop: Spacing.md,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  captureBtn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureRing: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 4,
    borderColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.surface,
  },
  libraryBtn: {
    width: 80,
    alignItems: 'center',
    gap: 4,
  },
  libraryIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  libraryIcon: { fontSize: 24 },
  libraryText: {
    fontSize: 10,
    color: Colors.surface,
    textAlign: 'center',
    fontWeight: '500',
  },

  previewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: {
    fontSize: 24,
    color: Colors.textSecondary,
    lineHeight: 28,
  },
  previewTitle: { ...Typography.h4, color: Colors.textPrimary },
  previewContent: { padding: Spacing.md, paddingBottom: Spacing.xxl },
  previewImage: {
    width: '100%',
    height: 300,
    borderRadius: Radius.lg,
    marginBottom: Spacing.md,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.errorLight,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: Colors.error,
  },
  errorBoxWarning: {
    backgroundColor: Colors.warningLight,
    borderLeftColor: Colors.warning,
  },
  errorEmoji: { fontSize: 20 },
  errorText: { ...Typography.body, color: Colors.error, flex: 1 },
  tipsBox: {
    backgroundColor: Colors.accentSoft,
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  tipsTitle: {
    ...Typography.bodySmall,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: Spacing.sm,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: 6,
  },
  tipDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.accent,
  },
  tipItem: { ...Typography.bodySmall, color: Colors.textPrimary, flex: 1 },

  previewActions: {
    flexDirection: 'row',
    padding: Spacing.md,
    gap: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  retakeBtn: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    alignItems: 'center',
    minHeight: 52,
    justifyContent: 'center',
  },
  retakeBtnText: {
    ...Typography.bodyLarge,
    color: Colors.primary,
    fontWeight: '600',
  },
  analyseBtn: {
    flex: 2,
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    minHeight: 52,
    justifyContent: 'center',
    ...Shadow.md,
  },
  disabledBtn: { opacity: 0.6 },
  analyseBtnText: {
    ...Typography.bodyLarge,
    color: Colors.surface,
    fontWeight: '700',
  },
});
