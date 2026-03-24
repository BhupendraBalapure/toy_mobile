import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useThemeColors } from '../../hooks/useThemeColors';
import { productService } from '../../services/products';
import { categoryService } from '../../services/categories';
import { Product, Category } from '../../types';
import { ProductCard } from '../../components/ProductCard';
import { Loader } from '../../components/ui/Loader';

export default function CategoryScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const c = useThemeColors();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([productService.getAll(), categoryService.getAll()])
      .then(([p, cats]) => {
        setProducts(p);
        setCategories(cats);
      })
      .catch(console.log)
      .finally(() => setLoading(false));
  }, []);

  const category = categories.find((c) => c.slug === slug);
  const filtered = useMemo(
    () => (category ? products.filter((p) => p.categoryId === category.id) : []),
    [products, category]
  );

  if (loading) return <Loader />;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={22} color={c.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: c.textPrimary }]}>
          {category?.name?.toUpperCase() || 'CATEGORY'}
        </Text>
        <View style={{ width: 22 }} />
      </View>

      <FlatList
        data={filtered}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard product={item} />}
        ListEmptyComponent={
          <Text style={[styles.emptyText, { color: c.textMuted }]}>No products in this category</Text>
        }
      />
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
  title: { fontSize: 14, fontWeight: '800', letterSpacing: 3 },
  grid: { paddingHorizontal: 16, paddingBottom: 20 },
  row: { justifyContent: 'space-between' },
  emptyText: { textAlign: 'center', marginTop: 40, fontSize: 14 },
});
