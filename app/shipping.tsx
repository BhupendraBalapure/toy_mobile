import React from 'react';
import { Text, StyleSheet, ScrollView, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useThemeColors } from '../hooks/useThemeColors';

export default function ShippingScreen() {
  const c = useThemeColors();
  const router = useRouter();
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={22} color={c.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: c.textPrimary }]}>SHIPPING POLICY</Text>
        <View style={{ width: 22 }} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.body, { color: c.textSecondary }]}>
          <Text style={[styles.heading, { color: c.textPrimary }]}>Delivery Times{'\n'}</Text>
          Standard delivery: 5-7 business days{'\n'}
          Express delivery: 2-3 business days (select cities){'\n\n'}
          <Text style={[styles.heading, { color: c.textPrimary }]}>Shipping Charges{'\n'}</Text>
          Free shipping on orders above ₹999{'\n'}
          Standard shipping: ₹99{'\n'}
          Express shipping: ₹199{'\n\n'}
          <Text style={[styles.heading, { color: c.textPrimary }]}>Tracking{'\n'}</Text>
          Once your order is shipped, you will receive a tracking ID via email. You can also track your order in the app using the Track Order feature.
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
