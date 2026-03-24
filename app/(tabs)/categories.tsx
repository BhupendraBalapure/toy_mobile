import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeColors } from '../../hooks/useThemeColors';
import { categoryService } from '../../services/categories';
import { getImageUrl } from '../../services/api';
import { Category } from '../../types';
import { Loader } from '../../components/ui/Loader';

export default function CategoriesScreen() {
  const c = useThemeColors();
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    categoryService.getAll().then(setCategories).catch(console.log).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <Text style={[styles.title, { color: c.textPrimary }]}>CATEGORIES</Text>
      <FlatList
        data={categories}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}
            onPress={() => router.push(`/category/${item.slug}`)}
            activeOpacity={0.8}
          >
            {item.image && (
              <Image source={{ uri: getImageUrl(item.image) }} style={styles.image} contentFit="cover" />
            )}
            <Text style={[styles.name, { color: c.textPrimary }]}>{item.name}</Text>
            {item._count && (
              <Text style={[styles.count, { color: c.textMuted }]}>
                {item._count.products} Products
              </Text>
            )}
          </TouchableOpacity>
        )}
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
  grid: { paddingHorizontal: 16, paddingBottom: 20 },
  row: { justifyContent: 'space-between', marginBottom: 12 },
  card: {
    width: '48%',
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
  },
  image: { width: '100%', height: 120 },
  name: {
    fontSize: 14,
    fontWeight: '700',
    padding: 10,
    letterSpacing: 0.5,
  },
  count: { fontSize: 11, paddingHorizontal: 10, paddingBottom: 10 },
});
