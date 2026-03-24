import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { Heart, ShoppingCart } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useThemeColors } from '../hooks/useThemeColors';
import { useCartStore } from '../store/useCartStore';
import { useWishlistStore } from '../store/useWishlistStore';
import { Product } from '../types';
import { parseImages } from '../services/api';
import Toast from 'react-native-toast-message';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

export function ProductCard({ product }: { product: Product }) {
  const c = useThemeColors();
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const wishlistItems = useWishlistStore((s) => s.items);

  const images = parseImages(product.images);
  const inWishlist = wishlistItems.some((i) => i.id === product.id);
  const discountPercent = product.discount > 0
    ? Math.round((product.discount / product.price) * 100)
    : 0;

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      discount: product.discount,
      images: product.images,
      brand: product.brand ? { name: product.brand.name } : undefined,
    });
    Toast.show({ type: 'success', text1: 'Added to cart', text2: product.name });
  };

  const handleToggleWishlist = () => {
    const wasInWishlist = inWishlist;
    toggleWishlist({
      id: product.id,
      name: product.name,
      price: product.price,
      discount: product.discount,
      images: product.images,
      brand: product.brand ? { name: product.brand.name } : undefined,
    });
    Toast.show({
      type: wasInWishlist ? 'info' : 'success',
      text1: wasInWishlist ? 'Removed from wishlist' : 'Added to wishlist',
      text2: product.name,
    });
  };

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}
      activeOpacity={0.8}
      onPress={() => router.push(`/product/${product.id}`)}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: images[0] }} style={styles.image} contentFit="cover" />
        {discountPercent > 0 && (
          <View style={[styles.discountBadge, { backgroundColor: c.crimson }]}>
            <Text style={styles.discountText}>{discountPercent}% OFF</Text>
          </View>
        )}
        <TouchableOpacity
          style={[styles.wishlistBtn, { backgroundColor: c.bgCard }]}
          onPress={handleToggleWishlist}
        >
          <Heart
            size={16}
            color={inWishlist ? '#ef4444' : c.textMuted}
            fill={inWishlist ? '#ef4444' : 'none'}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.info}>
        {product.brand && (
          <Text style={[styles.brand, { color: c.textMuted }]}>{product.brand.name}</Text>
        )}
        <Text style={[styles.name, { color: c.textPrimary }]} numberOfLines={2}>
          {product.name}
        </Text>
        <View style={styles.priceRow}>
          <Text style={[styles.price, { color: c.priceColor }]}>
            ₹{(product.price - product.discount).toLocaleString('en-IN')}
          </Text>
          {product.discount > 0 && (
            <Text style={[styles.originalPrice, { color: c.textMuted }]}>
              ₹{product.price.toLocaleString('en-IN')}
            </Text>
          )}
        </View>

        <TouchableOpacity
          style={[styles.addToCartBtn, { backgroundColor: c.btnCartBg }]}
          onPress={handleAddToCart}
          activeOpacity={0.7}
        >
          <ShoppingCart size={14} color={c.btnCartText} />
          <Text style={[styles.addToCartText, { color: c.btnCartText }]}>Add</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 16,
  },
  imageContainer: {
    position: 'relative',
    height: CARD_WIDTH * 1.1,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
  },
  discountText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
  wishlistBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  info: {
    padding: 10,
  },
  brand: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 2,
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
    lineHeight: 18,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
  },
  originalPrice: {
    fontSize: 12,
    textDecorationLine: 'line-through',
  },
  addToCartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addToCartText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
