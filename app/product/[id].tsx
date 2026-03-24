import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  FlatList,
} from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Heart, Minus, Plus, ShoppingCart, Share2 } from 'lucide-react-native';
import { useThemeColors } from '../../hooks/useThemeColors';
import { useCartStore } from '../../store/useCartStore';
import { useWishlistStore } from '../../store/useWishlistStore';
import { productService } from '../../services/products';
import { parseImages } from '../../services/api';
import { Product } from '../../types';
import { Loader } from '../../components/ui/Loader';
import { Button } from '../../components/ui/Button';
import Toast from 'react-native-toast-message';

const { width } = Dimensions.get('window');

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const c = useThemeColors();
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const wishlistItems = useWishlistStore((s) => s.items);

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (id) {
      productService.getById(id).then(setProduct).catch(console.log).finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) return <Loader />;
  if (!product) return null;

  const images = parseImages(product.images);
  const inWishlist = wishlistItems.some((i) => i.id === product.id);
  const finalPrice = product.price - product.discount;
  const discountPercent = product.discount > 0 ? Math.round((product.discount / product.price) * 100) : 0;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        discount: product.discount,
        images: product.images,
        brand: product.brand ? { name: product.brand.name } : undefined,
      });
    }
    Toast.show({ type: 'success', text1: 'Added to cart', text2: `${quantity}x ${product.name}` });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={[styles.headerBtn, { backgroundColor: c.bgCard }]}>
          <ArrowLeft size={20} color={c.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={[styles.headerBtn, { backgroundColor: c.bgCard }]}
            onPress={() => {
              const was = inWishlist;
              toggleWishlist({
                id: product.id,
                name: product.name,
                price: product.price,
                discount: product.discount,
                images: product.images,
                brand: product.brand ? { name: product.brand.name } : undefined,
              });
              Toast.show({
                type: was ? 'info' : 'success',
                text1: was ? 'Removed from wishlist' : 'Added to wishlist',
                text2: product.name,
              });
            }}
          >
            <Heart size={20} color={inWishlist ? '#ef4444' : c.textPrimary} fill={inWishlist ? '#ef4444' : 'none'} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Gallery */}
        <FlatList
          data={images}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => setActiveImage(Math.round(e.nativeEvent.contentOffset.x / width))}
          keyExtractor={(_, i) => String(i)}
          renderItem={({ item }) => (
            <Image source={{ uri: item }} style={styles.productImage} contentFit="cover" />
          )}
        />
        {images.length > 1 && (
          <View style={styles.dots}>
            {images.map((_, i) => (
              <View
                key={i}
                style={[styles.dot, { backgroundColor: i === activeImage ? c.sand : c.textMuted, opacity: i === activeImage ? 1 : 0.3 }]}
              />
            ))}
          </View>
        )}

        <View style={styles.details}>
          {/* Brand & Category */}
          <View style={styles.tagRow}>
            {product.brand && (
              <View style={[styles.tag, { backgroundColor: c.accentLight }]}>
                <Text style={[styles.tagText, { color: c.accent }]}>{product.brand.name}</Text>
              </View>
            )}
            {product.category && (
              <View style={[styles.tag, { backgroundColor: c.crimsonLight }]}>
                <Text style={[styles.tagText, { color: c.crimson }]}>{product.category.name}</Text>
              </View>
            )}
          </View>

          <Text style={[styles.productName, { color: c.textPrimary }]}>{product.name}</Text>

          {/* Price */}
          <View style={styles.priceRow}>
            <Text style={[styles.finalPrice, { color: c.priceColor }]}>
              ₹{finalPrice.toLocaleString('en-IN')}
            </Text>
            {product.discount > 0 && (
              <>
                <Text style={[styles.originalPrice, { color: c.textMuted }]}>
                  ₹{product.price.toLocaleString('en-IN')}
                </Text>
                <View style={[styles.discountTag, { backgroundColor: c.crimson }]}>
                  <Text style={styles.discountText}>{discountPercent}% OFF</Text>
                </View>
              </>
            )}
          </View>

          {/* Stock */}
          <Text style={{ color: product.stock > 0 ? c.success : c.error, fontSize: 13, fontWeight: '600', marginTop: 8 }}>
            {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
          </Text>

          {/* Quantity */}
          <View style={styles.quantitySection}>
            <Text style={[styles.sectionLabel, { color: c.textSecondary }]}>Quantity</Text>
            <View style={styles.quantityRow}>
              <TouchableOpacity
                style={[styles.qtyBtn, { backgroundColor: c.bgCard, borderColor: c.border }]}
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus size={16} color={c.textPrimary} />
              </TouchableOpacity>
              <Text style={[styles.qtyText, { color: c.textPrimary }]}>{quantity}</Text>
              <TouchableOpacity
                style={[styles.qtyBtn, { backgroundColor: c.bgCard, borderColor: c.border }]}
                onPress={() => setQuantity(Math.min(product.stock, quantity + 1))}
              >
                <Plus size={16} color={c.textPrimary} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Description */}
          <Text style={[styles.sectionLabel, { color: c.textSecondary, marginTop: 20 }]}>Description</Text>
          <Text style={[styles.description, { color: c.textSecondary }]}>{product.description}</Text>

          {/* Details */}
          <View style={[styles.detailsCard, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}>
            <View style={styles.detailRow}>
              <Text style={[styles.detailLabel, { color: c.textMuted }]}>Age Group</Text>
              <Text style={[styles.detailValue, { color: c.textPrimary }]}>{product.ageGroup}</Text>
            </View>
            {product.safetyInfo && (
              <View style={styles.detailRow}>
                <Text style={[styles.detailLabel, { color: c.textMuted }]}>Safety Info</Text>
                <Text style={[styles.detailValue, { color: c.textPrimary }]}>{product.safetyInfo}</Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={[styles.bottomBar, { backgroundColor: c.bgCard, borderColor: c.border }]}>
        <View>
          <Text style={[styles.bottomLabel, { color: c.textMuted }]}>Total</Text>
          <Text style={[styles.bottomPrice, { color: c.priceColor }]}>
            ₹{(finalPrice * quantity).toLocaleString('en-IN')}
          </Text>
        </View>
        <Button
          title="Add to Cart"
          onPress={handleAddToCart}
          disabled={product.stock === 0}
          size="lg"
          icon={<ShoppingCart size={18} color={c.btnCartText} />}
        />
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
    paddingVertical: 8,
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  headerBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  headerRight: { flexDirection: 'row', gap: 10 },
  productImage: { width, height: width },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 10 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  details: { padding: 16 },
  tagRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  tag: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  tagText: { fontSize: 11, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  productName: { fontSize: 20, fontWeight: '800', letterSpacing: 0.5, lineHeight: 28 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 },
  finalPrice: { fontSize: 24, fontWeight: '800' },
  originalPrice: { fontSize: 16, textDecorationLine: 'line-through' },
  discountTag: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 4 },
  discountText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  quantitySection: { marginTop: 20 },
  sectionLabel: { fontSize: 13, fontWeight: '600', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 },
  quantityRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  qtyBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: { fontSize: 16, fontWeight: '700', minWidth: 24, textAlign: 'center' },
  description: { fontSize: 14, lineHeight: 22 },
  detailsCard: { marginTop: 16, borderRadius: 12, borderWidth: 1, padding: 14 },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  detailLabel: { fontSize: 13 },
  detailValue: { fontSize: 13, fontWeight: '600' },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderTopWidth: 1,
  },
  bottomLabel: { fontSize: 12 },
  bottomPrice: { fontSize: 20, fontWeight: '800' },
});
