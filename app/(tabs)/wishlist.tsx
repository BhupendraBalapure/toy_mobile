import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react-native';
import { useThemeColors } from '../../hooks/useThemeColors';
import { useWishlistStore } from '../../store/useWishlistStore';
import { useCartStore } from '../../store/useCartStore';
import { parseImages } from '../../services/api';
import { EmptyState } from '../../components/ui/EmptyState';
import Toast from 'react-native-toast-message';

export default function WishlistScreen() {
  const c = useThemeColors();
  const router = useRouter();
  const { items, removeItem } = useWishlistStore();
  const addToCart = useCartStore((s) => s.addItem);

  if (items.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
        <EmptyState
          icon={<Heart size={48} color={c.textMuted} />}
          title="Your wishlist is empty"
          subtitle="Save items you love for later"
          buttonTitle="Explore Products"
          onButtonPress={() => router.push('/products')}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <Text style={[styles.title, { color: c.textPrimary }]}>WISHLIST</Text>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        renderItem={({ item }) => {
          const images = parseImages(item.images);
          return (
            <TouchableOpacity
              style={[styles.card, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}
              activeOpacity={0.8}
              onPress={() => router.push(`/product/${item.id}`)}
            >
              <Image source={{ uri: images[0] }} style={styles.image} contentFit="cover" />
              <View style={styles.info}>
                {item.brand && <Text style={[styles.brand, { color: c.textMuted }]}>{item.brand.name}</Text>}
                <Text style={[styles.name, { color: c.textPrimary }]} numberOfLines={2}>{item.name}</Text>
                <Text style={[styles.price, { color: c.priceColor }]}>
                  ₹{(item.price - item.discount).toLocaleString('en-IN')}
                </Text>
                <View style={styles.actions}>
                  <TouchableOpacity
                    style={[styles.cartBtn, { backgroundColor: c.btnCartBg }]}
                    onPress={() => {
                      addToCart(item);
                      Toast.show({ type: 'success', text1: 'Added to cart' });
                    }}
                  >
                    <ShoppingCart size={14} color={c.btnCartText} />
                    <Text style={[styles.cartBtnText, { color: c.btnCartText }]}>Add to Cart</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => removeItem(item.id)}>
                    <Trash2 size={18} color={c.error} />
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 4,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  card: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 12,
  },
  image: { width: 110, height: 130 },
  info: { flex: 1, padding: 12 },
  brand: { fontSize: 10, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1 },
  name: { fontSize: 13, fontWeight: '600', marginVertical: 4 },
  price: { fontSize: 15, fontWeight: '700', marginBottom: 8 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  cartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  cartBtnText: { fontSize: 12, fontWeight: '600' },
});
