import React, { useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Platform } from 'react-native';
import { AppProvider } from '@/context/AppContext';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { AppSplashScreen } from '@/components/ui/SplashScreen';
import { WebShell } from '@/components/ui/WebShell';
import '@/i18n';

// Inject mobile-friendly viewport meta on web
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  // Viewport — prevents zoom on input focus, ensures proper mobile scaling
  let viewport = document.querySelector('meta[name="viewport"]');
  if (!viewport) {
    viewport = document.createElement('meta');
    viewport.setAttribute('name', 'viewport');
    document.head.appendChild(viewport);
  }
  viewport.setAttribute(
    'content',
    'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
  );

  // Theme color
  let themeColor = document.querySelector('meta[name="theme-color"]');
  if (!themeColor) {
    themeColor = document.createElement('meta');
    themeColor.setAttribute('name', 'theme-color');
    document.head.appendChild(themeColor);
  }
  themeColor.setAttribute('content', '#2D6A4F');

  // Page title
  document.title = 'WasteWise AI';

  // Prevent pull-to-refresh on mobile web
  document.body.style.overscrollBehavior = 'none';
}

export default function RootLayout() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ErrorBoundary>
          <WebShell>
            <AppProvider>
              <StatusBar style="dark" />
              {!splashDone && (
                <AppSplashScreen onFinish={() => setSplashDone(true)} />
              )}
              <Stack
                screenOptions={{
                  headerShown: false,
                  contentStyle: { backgroundColor: '#F8FFFE' },
                  animation: Platform.OS === 'web' ? 'none' : 'slide_from_right',
                }}
              >
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen
                  name="result"
                  options={{
                    headerShown: false,
                    presentation: 'modal',
                    animation: Platform.OS === 'web' ? 'fade' : 'slide_from_bottom',
                  }}
                />
                <Stack.Screen
                  name="settings"
                  options={{
                    headerShown: false,
                    presentation: 'modal',
                    animation: Platform.OS === 'web' ? 'fade' : 'slide_from_bottom',
                  }}
                />
              </Stack>
            </AppProvider>
          </WebShell>
        </ErrorBoundary>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
