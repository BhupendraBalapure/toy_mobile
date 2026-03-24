import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  ArrowLeft,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  Package,
  MapPin,
  CreditCard,
  Calendar,
} from 'lucide-react-native';
import { useThemeColors } from '../hooks/useThemeColors';
import { orderService } from '../services/orders';
import { parseImages } from '../services/api';
import { Order } from '../types';
import { Loader } from '../components/ui/Loader';

const statusConfig: Record<string, { icon: any; color: string; label: string }> = {
  PENDING: { icon: Clock, color: '#eab308', label: 'Pending' },
  CONFIRMED: { icon: CheckCircle, color: '#3b82f6', label: 'Confirmed' },
  SHIPPED: { icon: Truck, color: '#8b5cf6', label: 'Shipped' },
  DELIVERED: { icon: CheckCircle, color: '#22c55e', label: 'Delivered' },
  CANCELLED: { icon: XCircle, color: '#ef4444', label: 'Cancelled' },
};

const ORDER_STEPS = [
  { key: 'PENDING', label: 'Order Placed', icon: Clock },
  { key: 'CONFIRMED', label: 'Confirmed', icon: CheckCircle },
  { key: 'SHIPPED', label: 'Shipped', icon: Truck },
  { key: 'DELIVERED', label: 'Delivered', icon: Package },
];

export default function OrderDetailScreen() {
  const c = useThemeColors();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      orderService.getById(id).then(setOrder).catch(() => {}).finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) return <Loader />;
  if (!order) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft size={22} color={c.textPrimary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: c.textPrimary }]}>ORDER DETAILS</Text>
          <View style={{ width: 22 }} />
        </View>
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: c.textMuted }]}>Order not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const st = statusConfig[order.status] || statusConfig.PENDING;
  const StatusIcon = st.icon;
  const currentStep = ORDER_STEPS.findIndex((s) => s.key === order.status);

  let shippingAddress = '';
  try {
    const addr = typeof order.shippingAddress === 'string' ? JSON.parse(order.shippingAddress) : order.shippingAddress;
    if (addr && typeof addr === 'object') {
      shippingAddress = [addr.address, addr.city, addr.state, addr.pincode].filter(Boolean).join(', ');
    } else {
      shippingAddress = String(order.shippingAddress || '');
    }
  } catch {
    shippingAddress = String(order.shippingAddress || '');
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={22} color={c.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: c.textPrimary }]}>ORDER DETAILS</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Order ID & Status */}
        <View style={[styles.card, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}>
          <View style={styles.orderIdRow}>
            <Text style={[styles.orderId, { color: c.sand }]}>#{order.orderId}</Text>
            <View style={[styles.statusBadge, { backgroundColor: st.color + '18' }]}>
              <StatusIcon size={14} color={st.color} />
              <Text style={[styles.statusText, { color: st.color }]}>{st.label}</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Calendar size={14} color={c.textMuted} />
            <Text style={[styles.infoText, { color: c.textMuted }]}>
              {new Date(order.createdAt).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <CreditCard size={14} color={c.textMuted} />
            <Text style={[styles.infoText, { color: c.textMuted }]}>{order.paymentMode}</Text>
          </View>

          {shippingAddress ? (
            <View style={styles.infoRow}>
              <MapPin size={14} color={c.textMuted} />
              <Text style={[styles.infoText, { color: c.textMuted }]}>{shippingAddress}</Text>
            </View>
          ) : null}
        </View>

        {/* Order Tracking */}
        {order.status !== 'CANCELLED' && (
          <View style={[styles.card, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}>
            <Text style={[styles.sectionTitle, { color: c.textPrimary }]}>Order Tracking</Text>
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

        {/* Order Items */}
        <View style={[styles.card, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}>
          <Text style={[styles.sectionTitle, { color: c.textPrimary }]}>
            Items ({order.items?.length || 0})
          </Text>
          {order.items?.map((item) => {
            const images = item.product ? parseImages(item.product.images) : [];
            return (
              <View key={item.id} style={[styles.itemRow, { borderColor: c.borderLight }]}>
                {images[0] && (
                  <Image source={{ uri: images[0] }} style={styles.itemImage} contentFit="cover" />
                )}
                <View style={styles.itemInfo}>
                  <Text style={[styles.itemName, { color: c.textPrimary }]} numberOfLines={2}>
                    {item.product?.name || 'Product'}
                  </Text>
                  <Text style={[styles.itemQty, { color: c.textMuted }]}>Qty: {item.quantity}</Text>
                  <Text style={[styles.itemPrice, { color: c.priceColor }]}>
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Price Summary */}
        <View style={[styles.card, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}>
          <Text style={[styles.sectionTitle, { color: c.textPrimary }]}>Price Summary</Text>
          <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, { color: c.textMuted }]}>Subtotal</Text>
            <Text style={[styles.priceValue, { color: c.textPrimary }]}>
              ₹{order.totalAmount?.toLocaleString('en-IN')}
            </Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, { color: c.textMuted }]}>Shipping</Text>
            <Text style={[styles.priceValue, { color: c.success }]}>Free</Text>
          </View>
          <View style={[styles.totalRow, { borderColor: c.border }]}>
            <Text style={[styles.totalLabel, { color: c.textPrimary }]}>Total</Text>
            <Text style={[styles.totalValue, { color: c.priceColor }]}>
              ₹{order.totalAmount?.toLocaleString('en-IN')}
            </Text>
          </View>
        </View>

        <View style={{ height: 30 }} />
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
  headerTitle: { fontSize: 16, fontWeight: '800', letterSpacing: 3 },
  content: { padding: 16 },
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: { fontSize: 16 },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
  },
  orderIdRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderId: { fontSize: 18, fontWeight: '800', letterSpacing: 1 },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: { fontSize: 12, fontWeight: '600' },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 8,
  },
  infoText: { fontSize: 13, flex: 1 },
  sectionTitle: { fontSize: 14, fontWeight: '700', letterSpacing: 0.5, marginBottom: 12 },
  stepsContainer: { marginTop: 4 },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 14 },
  stepIndicator: { alignItems: 'center' },
  stepDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepLine: { width: 2, height: 24 },
  stepLabel: { fontSize: 13, fontWeight: '600', paddingTop: 4 },
  itemRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    gap: 12,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  itemInfo: { flex: 1, justifyContent: 'center' },
  itemName: { fontSize: 13, fontWeight: '600' },
  itemQty: { fontSize: 12, marginTop: 2 },
  itemPrice: { fontSize: 14, fontWeight: '700', marginTop: 4 },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  priceLabel: { fontSize: 13 },
  priceValue: { fontSize: 13, fontWeight: '600' },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    paddingTop: 10,
    marginTop: 4,
  },
  totalLabel: { fontSize: 15, fontWeight: '700' },
  totalValue: { fontSize: 18, fontWeight: '800' },
});
