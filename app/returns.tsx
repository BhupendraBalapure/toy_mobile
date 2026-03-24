import React from 'react';
import { Text, StyleSheet, ScrollView, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useThemeColors } from '../hooks/useThemeColors';

export default function ReturnsScreen() {
  const c = useThemeColors();
  const router = useRouter();
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={22} color={c.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: c.textPrimary }]}>RETURNS POLICY</Text>
        <View style={{ width: 22 }} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.body, { color: c.textSecondary }]}>
          <Text style={[styles.heading, { color: c.textPrimary }]}>Return Window{'\n'}</Text>
          You can return products within 7 days of delivery. Products must be in original, unopened packaging.{'\n\n'}
          <Text style={[styles.heading, { color: c.textPrimary }]}>How to Return{'\n'}</Text>
          1. Contact our support team with your order ID{'\n'}
          2. We'll arrange a pickup from your address{'\n'}
          3. Refund will be processed within 5-7 business days{'\n\n'}
          <Text style={[styles.heading, { color: c.textPrimary }]}>Non-Returnable Items{'\n'}</Text>
          Opened collectibles, customized items, and clearance sale products are non-returnable.{'\n\n'}
          <Text style={[styles.heading, { color: c.textPrimary }]}>Damaged Products{'\n'}</Text>
          If you receive a damaged product, please contact us within 48 hours with photos. We'll send a replacement immediately.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  title: { fontSize: 14, fontWeight: '800', letterSpacing: 3 },
  content: { padding: 16 },
  heading: { fontSize: 16, fontWeight: '700' },
  body: { fontSize: 14, lineHeight: 22 },
});
