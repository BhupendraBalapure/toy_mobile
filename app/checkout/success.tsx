import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { CheckCircle } from 'lucide-react-native';
import { useThemeColors } from '../../hooks/useThemeColors';
import { Button } from '../../components/ui/Button';

export default function OrderSuccessScreen() {
  const { orderId } = useLocalSearchParams<{ orderId: string }>();
  const c = useThemeColors();
  const router = useRouter();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <View style={styles.content}>
        <CheckCircle size={64} color={c.success} />
        <Text style={[styles.title, { color: c.textPrimary }]}>ORDER PLACED!</Text>
        <Text style={[styles.subtitle, { color: c.textMuted }]}>
          Your order has been placed successfully
        </Text>
        {orderId && (
          <View style={[styles.orderIdCard, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}>
            <Text style={[styles.orderIdLabel, { color: c.textMuted }]}>Order ID</Text>
            <Text style={[styles.orderId, { color: c.sand }]}>{orderId}</Text>
          </View>
        )}
        <Button
          title="Track Order"
          onPress={() => router.push('/track-order')}
          style={{ width: '100%', marginTop: 20 }}
          size="lg"
        />
        <Button
          title="Continue Shopping"
          onPress={() => router.replace('/(tabs)')}
          variant="outline"
          style={{ width: '100%', marginTop: 10 }}
          size="lg"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  title: { fontSize: 24, fontWeight: '900', letterSpacing: 4, marginTop: 20 },
  subtitle: { fontSize: 14, marginTop: 8, textAlign: 'center' },
  orderIdCard: {
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    width: '100%',
  },
  orderIdLabel: { fontSize: 12, marginBottom: 4 },
  orderId: { fontSize: 20, fontWeight: '800', letterSpacing: 2 },
});
