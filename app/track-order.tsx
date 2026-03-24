import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Package, Truck, CheckCircle, Clock } from 'lucide-react-native';
import { useThemeColors } from '../hooks/useThemeColors';
import { orderService } from '../services/orders';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Order } from '../types';

const ORDER_STEPS = [
  { key: 'PENDING', label: 'Order Placed', icon: Clock },
  { key: 'PROCESSING', label: 'Processing', icon: Package },
  { key: 'SHIPPED', label: 'Shipped', icon: Truck },
  { key: 'DELIVERED', label: 'Delivered', icon: CheckCircle },
];

export default function TrackOrderScreen() {
  const c = useThemeColors();
  const router = useRouter();
  const [orderId, setOrderId] = useState('');
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async () => {
    if (!orderId.trim()) return;
    setLoading(true);
    setError('');
    try {
      const o = await orderService.getById(orderId.trim());
      setOrder(o);
    } catch {
      setError('Order not found. Please check your order ID.');
      setOrder(null);
    } finally {
      setLoading(false);
    }
  };

  const currentStep = order ? ORDER_STEPS.findIndex((s) => s.key === order.status) : -1;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={22} color={c.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: c.textPrimary }]}>TRACK ORDER</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Input
          label="Order ID"
          value={orderId}
          onChangeText={setOrderId}
          placeholder="e.g. AHQ-1001"
          error={error}
        />
        <Button title="Track" onPress={handleTrack} loading={loading} />

        {order && (
          <View style={[styles.resultCard, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}>
            <Text style={[styles.orderId, { color: c.sand }]}>{order.orderId}</Text>
            <Text style={[styles.orderDate, { color: c.textMuted }]}>
              Placed on {new Date(order.createdAt).toLocaleDateString('en-IN')}
            </Text>
            <Text style={[styles.orderTotal, { color: c.textPrimary }]}>
              ₹{order.totalAmount.toLocaleString('en-IN')}
            </Text>

            <View style={styles.stepsContainer}>
              {ORDER_STEPS.map((step, index) => {
                const isActive = index <= currentStep;
                const Icon = step.icon;
                return (
                  <View key={step.key} style={styles.stepRow}>
                    <View style={styles.stepIndicator}>
                      <View style={[styles.stepDot, { backgroundColor: isActive ? c.success : c.border }]}>
                        <Icon size={14} color={isActive ? '#fff' : c.textMuted} />
                      </View>
                      {index < ORDER_STEPS.length - 1 && (
                        <View style={[styles.stepLine, { backgroundColor: index < currentStep ? c.success : c.border }]} />
                      )}
                    </View>
                    <Text style={[styles.stepLabel, { color: isActive ? c.textPrimary : c.textMuted }]}>
                      {step.label}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  title: { fontSize: 16, fontWeight: '800', letterSpacing: 3 },
  content: { padding: 16 },
  resultCard: {
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  orderId: { fontSize: 18, fontWeight: '800', letterSpacing: 2 },
  orderDate: { fontSize: 12, marginTop: 4 },
  orderTotal: { fontSize: 16, fontWeight: '700', marginTop: 8 },
  stepsContainer: { marginTop: 20 },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 14 },
  stepIndicator: { alignItems: 'center' },
  stepDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepLine: { width: 2, height: 30 },
  stepLabel: { fontSize: 14, fontWeight: '600', paddingTop: 4 },
});
