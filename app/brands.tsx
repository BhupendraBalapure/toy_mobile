import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import { useThemeColors } from '../hooks/useThemeColors';
import { brandService } from '../services/brands';
import { getImageUrl } from '../services/api';
import { Brand } from '../types';
import { Loader } from '../components/ui/Loader';

export default function BrandsScreen() {
  const c = useThemeColors();
  const router = useRouter();
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    brandService.getAll().then(setBrands).catch(console.log).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={22} color={c.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: c.textPrimary }]}>ALL BRANDS</Text>
        <View style={{ width: 22 }} />
      </View>

      <FlatList
        data={brands}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}
            onPress={() => router.push(`/brand/${item.id}`)}
            activeOpacity={0.8}
          >
            {item.logo && (
              <Image source={{ uri: getImageUrl(item.logo) }} style={styles.logo} contentFit="contain" />
            )}
            <Text style={[styles.name, { color: c.textPrimary }]}>{item.name}</Text>
            {item._count && (
              <Text style={[styles.count, { color: c.textMuted }]}>{item._count.products} Products</Text>
            )}
          </TouchableOpacity>
        )}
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
  title: { fontSize: 16, fontWeight: '800', letterSpacing: 3 },
  grid: { paddingHorizontal: 16, paddingBottom: 20 },
  row: { justifyContent: 'space-between', marginBottom: 12 },
  card: {
    width: '48%',
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    alignItems: 'center',
  },
  logo: { width: 60, height: 40, marginBottom: 8 },
  name: { fontSize: 14, fontWeight: '700', textAlign: 'center' },
  count: { fontSize: 11, marginTop: 4 },
});
