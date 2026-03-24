import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Dimensions,
  RefreshControl,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeColors } from '../../hooks/useThemeColors';
import { useThemeStore } from '../../store/useThemeStore';
import { ProductCard } from '../../components/ProductCard';
import { Loader } from '../../components/ui/Loader';
import { FadeIn } from '../../components/ui/FadeIn';
import { productService } from '../../services/products';
import { categoryService } from '../../services/categories';
import { brandService } from '../../services/brands';
import { bannerService } from '../../services/banners';
import { getImageUrl } from '../../services/api';
import { Product, Category, Brand, Banner } from '../../types';
import { Sun, Moon } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const c = useThemeColors();
  const router = useRouter();
  const { theme, toggleTheme } = useThemeStore();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeBanner, setActiveBanner] = useState(0);

  const fetchData = async () => {
    try {
      const [p, cat, br, ban] = await Promise.all([
        productService.getAll(),
        categoryService.getAll(),
        brandService.getAll(),
        bannerService.getAll(),
      ]);
      setProducts(p);
      setCategories(cat);
      setBrands(br);
      setBanners(ban.filter((b) => b.active));
    } catch (e) {
      console.log('Error fetching data:', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  if (loading) return <Loader />;

  const featuredProducts = products.filter((p) => p.featured);
  const newArrivals = [...products].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ).slice(0, 6);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={c.sand} />}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.logo, { color: c.textPrimary }]}>VELCARIO</Text>
          </View>
          <TouchableOpacity onPress={toggleTheme} style={[styles.themeBtn, { backgroundColor: c.bgCard }]}>
            {theme === 'dark' ? <Sun size={20} color={c.sand} /> : <Moon size={20} color={c.obsidian} />}
          </TouchableOpacity>
        </View>

        {/* Banners */}
        {banners.length > 0 && (
          <FadeIn delay={100} style={styles.bannerSection}>
            <FlatList
              data={banners}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={(e) => {
                setActiveBanner(Math.round(e.nativeEvent.contentOffset.x / width));
              }}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.bannerItem}
                  activeOpacity={0.9}
                  onPress={() => item.link && router.push(item.link as any)}
                >
                  <Image source={{ uri: getImageUrl(item.image) }} style={styles.bannerImage} contentFit="cover" />
                  <View style={styles.bannerOverlay}>
                    <Text style={styles.bannerTitle}>{item.title}</Text>
                    {item.subtitle && <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>}
                  </View>
                </TouchableOpacity>
              )}
            />
            <View style={styles.dots}>
              {banners.map((_, i) => (
                <View
                  key={i}
                  style={[styles.dot, { backgroundColor: i === activeBanner ? c.sand : c.textMuted, opacity: i === activeBanner ? 1 : 0.3 }]}
                />
              ))}
            </View>
          </FadeIn>
        )}

        {/* Categories */}
        <FadeIn delay={200} style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: c.textPrimary }]}>CATEGORIES</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/categories')} style={styles.seeAll}>
              <Text style={[styles.seeAllText, { color: c.sand }]}>See All</Text>
              <ChevronRight size={14} color={c.sand} />
            </TouchableOpacity>
          </View>
          <FlatList
            data={categories.slice(0, 8)}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16 }}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[styles.categoryItem, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}
                onPress={() => router.push(`/category/${item.slug}`)}
              >
                {item.image && (
                  <Image source={{ uri: getImageUrl(item.image) }} style={styles.categoryImage} contentFit="cover" />
                )}
                <Text style={[styles.categoryName, { color: c.textPrimary }]} numberOfLines={1}>
                  {item.name}
                </Text>
              </TouchableOpacity>
            )}
          />
        </FadeIn>

        {/* Featured Products */}
        {featuredProducts.length > 0 && (
          <FadeIn delay={300} style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: c.textPrimary }]}>FEATURED</Text>
              <TouchableOpacity onPress={() => router.push('/products')} style={styles.seeAll}>
                <Text style={[styles.seeAllText, { color: c.sand }]}>See All</Text>
                <ChevronRight size={14} color={c.sand} />
              </TouchableOpacity>
            </View>
            <View style={styles.productGrid}>
              {featuredProducts.slice(0, 4).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </View>
          </FadeIn>
        )}

        {/* Brands */}
        <FadeIn delay={400} style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: c.textPrimary }]}>BRANDS</Text>
            <TouchableOpacity onPress={() => router.push('/brands')} style={styles.seeAll}>
              <Text style={[styles.seeAllText, { color: c.sand }]}>See All</Text>
              <ChevronRight size={14} color={c.sand} />
            </TouchableOpacity>
          </View>
          <FlatList
            data={brands}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16 }}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[styles.brandItem, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}
                onPress={() => router.push(`/brand/${item.id}`)}
              >
                {item.logo && (
                  <Image source={{ uri: getImageUrl(item.logo) }} style={styles.brandLogo} contentFit="contain" />
                )}
                <Text style={[styles.brandName, { color: c.textPrimary }]}>{item.name}</Text>
              </TouchableOpacity>
            )}
          />
        </FadeIn>

        {/* New Arrivals */}
        {newArrivals.length > 0 && (
          <FadeIn delay={500} style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: c.textPrimary }]}>NEW ARRIVALS</Text>
              <TouchableOpacity onPress={() => router.push('/new-arrivals')} style={styles.seeAll}>
                <Text style={[styles.seeAllText, { color: c.sand }]}>See All</Text>
                <ChevronRight size={14} color={c.sand} />
              </TouchableOpacity>
            </View>
            <View style={styles.productGrid}>
              {newArrivals.slice(0, 4).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </View>
          </FadeIn>
        )}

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
  logo: { fontSize: 22, fontWeight: '900', letterSpacing: 4 },
  logoSub: { fontSize: 10, fontWeight: '600', letterSpacing: 6 },
  themeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerSection: { marginBottom: 20 },
  bannerItem: { width, height: 200, position: 'relative' },
  bannerImage: { width: '100%', height: '100%' },
  bannerOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  bannerTitle: { color: '#fff', fontSize: 18, fontWeight: '700', letterSpacing: 1 },
  bannerSubtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 4 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 10 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  section: { marginBottom: 24 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 14, fontWeight: '800', letterSpacing: 3 },
  seeAll: { flexDirection: 'row', alignItems: 'center' },
  seeAllText: { fontSize: 12, fontWeight: '600' },
  categoryItem: {
    width: 90,
    alignItems: 'center',
    marginRight: 12,
    borderRadius: 12,
    borderWidth: 1,
    padding: 10,
  },
  categoryImage: { width: 50, height: 50, borderRadius: 25 },
  categoryName: { fontSize: 11, fontWeight: '600', marginTop: 6, textAlign: 'center' },
  brandItem: {
    width: 100,
    alignItems: 'center',
    marginRight: 12,
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
  },
  brandLogo: { width: 50, height: 30 },
  brandName: { fontSize: 11, fontWeight: '600', marginTop: 6, textAlign: 'center' },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
});
