import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CheckCircle, AlertCircle, Info } from 'lucide-react-native';
import { BaseToast, BaseToastProps, ToastConfig } from 'react-native-toast-message';

const toastColors = {
  success: { bg: '#0d1f12', border: '#22c55e', icon: '#22c55e' },
  error: { bg: '#1f0d0d', border: '#ef4444', icon: '#ef4444' },
  info: { bg: '#0d141f', border: '#3b82f6', icon: '#3b82f6' },
};

function CustomToast({ type, text1, text2 }: { type: 'success' | 'error' | 'info'; text1?: string; text2?: string }) {
  const colors = toastColors[type];
  const Icon = type === 'success' ? CheckCircle : type === 'error' ? AlertCircle : Info;

  return (
    <View style={[styles.container, { backgroundColor: colors.bg, borderLeftColor: colors.border }]}>
      <Icon size={18} color={colors.icon} />
      <View style={styles.textContainer}>
        {text1 && <Text style={styles.title}>{text1}</Text>}
        {text2 && <Text style={styles.subtitle}>{text2}</Text>}
      </View>
    </View>
  );
}

export const toastConfig: ToastConfig = {
  success: ({ text1, text2 }: BaseToastProps) => (
    <CustomToast type="success" text1={text1} text2={text2} />
  ),
  error: ({ text1, text2 }: BaseToastProps) => (
    <CustomToast type="error" text1={text1} text2={text2} />
  ),
  info: ({ text1, text2 }: BaseToastProps) => (
    <CustomToast type="info" text1={text1} text2={text2} />
  ),
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
    borderLeftWidth: 3,
    marginHorizontal: 16,
    minWidth: 200,
    maxWidth: 340,
    alignSelf: 'flex-end',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    marginTop: 2,
  },
});
