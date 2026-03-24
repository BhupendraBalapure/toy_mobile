import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react-native';
import { useThemeColors } from '../hooks/useThemeColors';

const FAQS = [
  { q: 'What payment methods do you accept?', a: 'We accept Cash on Delivery (COD) and UPI payments. More payment options coming soon!' },
  { q: 'How long does delivery take?', a: 'Standard delivery takes 5-7 business days. Express delivery is available for select locations.' },
  { q: 'Can I return or exchange a product?', a: 'Yes, we offer a 7-day return policy. Products must be in original packaging and unused condition.' },
  { q: 'Are all products authentic?', a: 'Yes, all products sold on Avengers HQ are 100% authentic and officially licensed merchandise.' },
  { q: 'How do I track my order?', a: 'You can track your order using the Track Order feature in the app. Just enter your order ID.' },
  { q: 'Do you ship internationally?', a: 'Currently, we only ship within India. International shipping will be available soon.' },
];

export default function FAQScreen() {
  const c = useThemeColors();
  const router = useRouter();
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={22} color={c.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: c.textPrimary }]}>FAQ</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {FAQS.map((faq, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.faqItem, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}
            onPress={() => setExpanded(expanded === index ? null : index)}
            activeOpacity={0.8}
          >
            <View style={styles.faqHeader}>
              <Text style={[styles.question, { color: c.textPrimary }]}>{faq.q}</Text>
              {expanded === index ? (
                <ChevronUp size={18} color={c.textMuted} />
              ) : (
                <ChevronDown size={18} color={c.textMuted} />
              )}
            </View>
            {expanded === index && (
              <Text style={[styles.answer, { color: c.textSecondary }]}>{faq.a}</Text>
            )}
          </TouchableOpacity>
        ))}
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
  title: { fontSize: 16, fontWeight: '800', letterSpacing: 3 },
  content: { padding: 16, gap: 10 },
  faqItem: { borderRadius: 12, borderWidth: 1, padding: 14 },
  faqHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  question: { fontSize: 14, fontWeight: '600', flex: 1, marginRight: 10 },
  answer: { fontSize: 13, lineHeight: 20, marginTop: 10 },
});
