import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  ShoppingBag,
  ChevronRight,
} from 'lucide-react-native';
import { useThemeColors } from '../hooks/useThemeColors';
import { useAuthStore } from '../store/useAuthStore';
import { orderService } from '../services/orders';
import { Order } from '../types';
import { Loader } from '../components/ui/Loader';
import { EmptyState } from '../components/ui/EmptyState';

const statusConfig: Record<string, { icon: any; color: string; label: string }> = {
  PENDING: { icon: Clock, color: '#eab308', label: 'Pending' },
  CONFIRMED: { icon: CheckCircle, color: '#3b82f6', label: 'Confirmed' },
  SHIPPED: { icon: Truck, color: '#8b5cf6', label: 'Shipped' },
  DELIVERED: { icon: CheckCircle, color: '#22c55e', label: 'Delivered' },
  CANCELLED: { icon: XCircle, color: '#ef4444', label: 'Cancelled' },
};

export default function MyOrdersScreen() {
  const c = useThemeColors();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (!user) {
      router.replace('/(auth)/login');
      return;
    }
  }, [user]);

  const fetchOrders = useCallback(async () => {
    if (!user) return;
    try {
      // Try user-specific endpoint first, fallback to filtering all orders
      let data: Order[];
      try {
        data = await orderService.getMyOrders();
      } catch {
        const all = await orderService.getAll();
        data = all.filter((o) => o.userId === user.id);
      }
      setOrders(data);
    } catch {}
  }, [user]);

  useEffect(() => {
    if (user) fetchOrders().finally(() => setLoading(false));
  }, [user]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchOrders();
    setRefreshing(false);
  }, [fetchOrders]);

  const getStatus = (status: string) => statusConfig[status] || statusConfig.PENDING;

  if (!user) return null;
  if (loading) return <Loader />;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={22} color={c.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: c.textPrimary }]}>MY ORDERS</Text>
        <View style={{ width: 22 }} />
      </View>

      {orders.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag size={48} color={c.textMuted} />}
          title="No orders yet"
          subtitle="Your order history will appear here"
          buttonTitle="Shop Now"
          onButtonPress={() => router.push('/(tabs)')}
        />
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16 }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={c.sand} colors={[c.sand]} />}
          renderItem={({ item: order }) => {
            const st = getStatus(order.status);
            const StatusIcon = st.icon;
            return (
              <TouchableOpacity
                style={[styles.orderCard, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}
                onPress={() => router.push(`/order-detail?id=${order.id}`)}
                activeOpacity={0.7}
              >
                <View style={styles.orderTop}>
                  <Text style={[styles.orderId, { color: c.textPrimary }]}>#{order.orderId}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: st.color + '18' }]}>
                    <StatusIcon size={12} color={st.color} />
                    <Text style={[styles.statusText, { color: st.color }]}>{st.label}</Text>
                  </View>
                </View>
                <View style={styles.orderBottom}>
                  <View>
                    <Text style={[styles.orderDate, { color: c.textMuted }]}>
                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </Text>
                    {order.items && order.items.length > 0 && (
                      <Text style={[styles.orderItems, { color: c.textMuted }]}>
                        {order.items.length} item{order.items.length > 1 ? 's' : ''}
                      </Text>
                    )}
                  </View>
                  <View style={styles.orderRight}>
                    <Text style={[styles.orderTotal, { color: c.priceColor }]}>
                      ₹{order.totalAmount?.toLocaleString('en-IN')}
                    </Text>
                    <ChevronRight size={16} color={c.textMuted} />
                  </View>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      )}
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
  orderCard: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
  },
  orderTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderId: {
    fontSize: 14,
    fontWeight: '700',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  orderBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  orderDate: {
    fontSize: 12,
  },
  orderItems: {
    fontSize: 11,
    marginTop: 2,
  },
  orderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: '700',
  },
});
