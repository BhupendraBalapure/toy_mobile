import React from 'react';
import { Text, StyleSheet, ScrollView, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useThemeColors } from '../hooks/useThemeColors';

export default function TermsScreen() {
  const c = useThemeColors();
  const router = useRouter();
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={22} color={c.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: c.textPrimary }]}>TERMS & CONDITIONS</Text>
        <View style={{ width: 22 }} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.body, { color: c.textSecondary }]}>
          By using the Avengers HQ app, you agree to these terms and conditions.{'\n\n'}
          <Text style={[styles.heading, { color: c.textPrimary }]}>Products{'\n'}</Text>
          All products are subject to availability. Prices may change without notice. Images are for illustration purposes only.{'\n\n'}
          <Text style={[styles.heading, { color: c.textPrimary }]}>Orders{'\n'}</Text>
          By placing an order, you confirm that the information provided is accurate. We reserve the right to cancel orders due to pricing errors or stock issues.{'\n\n'}
          <Text style={[styles.heading, { color: c.textPrimary }]}>Intellectual Property{'\n'}</Text>
          All Marvel-related trademarks and characters are property of their respective owners. Avengers HQ is an authorized retailer of licensed merchandise.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  title: { fontSize: 14, fontWeight: '800', letterSpacing: 3 },
  content: { padding: 16 },
  heading: { fontSize: 16, fontWeight: '700' },
  body: { fontSize: 14, lineHeight: 22 },
});
