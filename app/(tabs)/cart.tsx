import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react-native';
import { useThemeColors } from '../../hooks/useThemeColors';
import { useCartStore } from '../../store/useCartStore';
import { parseImages } from '../../services/api';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';

export default function CartScreen() {
  const c = useThemeColors();
  const router = useRouter();
  const { items, incrementQuantity, decrementQuantity, removeItem, getTotalPrice, clearCart } = useCartStore();

  if (items.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
        <EmptyState
          icon={<ShoppingBag size={48} color={c.textMuted} />}
          title="Your cart is empty"
          subtitle="Add some Marvel collectibles to your cart!"
          buttonTitle="Shop Now"
          onButtonPress={() => router.push('/(tabs)')}
        />
      </SafeAreaView>
    );
  }

  const total = getTotalPrice();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: c.textPrimary }]}>MY CART</Text>
        <TouchableOpacity onPress={clearCart}>
          <Text style={[styles.clearText, { color: c.crimson }]}>Clear All</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        renderItem={({ item }) => {
          const images = parseImages(item.images);
          return (
            <View style={[styles.cartItem, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}>
              <Image source={{ uri: images[0] }} style={styles.itemImage} contentFit="cover" />
              <View style={styles.itemInfo}>
                {item.brand && <Text style={[styles.itemBrand, { color: c.textMuted }]}>{item.brand.name}</Text>}
                <Text style={[styles.itemName, { color: c.textPrimary }]} numberOfLines={2}>
                  {item.name}
                </Text>
                <Text style={[styles.itemPrice, { color: c.priceColor }]}>
                  ₹{((item.price - item.discount) * item.quantity).toLocaleString('en-IN')}
                </Text>
                <View style={styles.quantityRow}>
                  <TouchableOpacity
                    style={[styles.qtyBtn, { backgroundColor: c.bgPrimary }]}
                    onPress={() => decrementQuantity(item.id)}
                  >
                    <Minus size={14} color={c.textPrimary} />
                  </TouchableOpacity>
                  <Text style={[styles.qtyText, { color: c.textPrimary }]}>{item.quantity}</Text>
                  <TouchableOpacity
                    style={[styles.qtyBtn, { backgroundColor: c.bgPrimary }]}
                    onPress={() => incrementQuantity(item.id)}
                  >
                    <Plus size={14} color={c.textPrimary} />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.deleteBtn} onPress={() => removeItem(item.id)}>
                    <Trash2 size={16} color={c.error} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        }}
      />

      <View style={[styles.footer, { backgroundColor: c.bgCard, borderColor: c.border }]}>
        <View>
          <Text style={[styles.totalLabel, { color: c.textMuted }]}>Total</Text>
          <Text style={[styles.totalPrice, { color: c.priceColor }]}>
            ₹{total.toLocaleString('en-IN')}
          </Text>
        </View>
        <Button title="Checkout" onPress={() => router.push('/checkout')} size="lg" />
      </View>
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
    paddingVertical: 16,
  },
  title: { fontSize: 16, fontWeight: '800', letterSpacing: 4 },
  clearText: { fontSize: 13, fontWeight: '600' },
  cartItem: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 12,
  },
  itemImage: { width: 100, height: 120 },
  itemInfo: { flex: 1, padding: 12 },
  itemBrand: { fontSize: 10, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1 },
  itemName: { fontSize: 13, fontWeight: '600', marginVertical: 4 },
  itemPrice: { fontSize: 15, fontWeight: '700', marginBottom: 8 },
  quantityRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: { fontSize: 14, fontWeight: '700', minWidth: 20, textAlign: 'center' },
  deleteBtn: { marginLeft: 'auto' },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderTopWidth: 1,
  },
  totalLabel: { fontSize: 12 },
  totalPrice: { fontSize: 20, fontWeight: '800' },
});
