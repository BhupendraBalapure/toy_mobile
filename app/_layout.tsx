import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Toast from 'react-native-toast-message';
import { useThemeStore } from '../store/useThemeStore';
import { useThemeColors } from '../hooks/useThemeColors';
import { toastConfig } from '../components/ui/ToastConfig';

export default function RootLayout() {
  const theme = useThemeStore((s) => s.theme);
  const c = useThemeColors();

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: c.bgPrimary }}>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: c.bgPrimary },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="product/[id]" />
        <Stack.Screen name="category/[slug]" />
        <Stack.Screen name="brand/[slug]" />
        <Stack.Screen name="products" />
        <Stack.Screen name="brands" />
        <Stack.Screen name="new-arrivals" />
        <Stack.Screen name="checkout" />
        <Stack.Screen name="track-order" />
        <Stack.Screen name="my-orders" />
        <Stack.Screen name="order-detail" />
        <Stack.Screen name="contact" />
        <Stack.Screen name="faq" />
      </Stack>
      <Toast config={toastConfig} position="bottom" bottomOffset={80} />
    </GestureHandlerRootView>
  );
}
