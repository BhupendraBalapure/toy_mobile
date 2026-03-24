import React from 'react';
import { Text, StyleSheet, ScrollView, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useThemeColors } from '../hooks/useThemeColors';

export default function PrivacyScreen() {
  const c = useThemeColors();
  const router = useRouter();
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={22} color={c.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: c.textPrimary }]}>PRIVACY POLICY</Text>
        <View style={{ width: 22 }} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.body, { color: c.textSecondary }]}>
          At Avengers HQ, we value your privacy. This policy outlines how we collect, use, and protect your personal information.{'\n\n'}
          <Text style={[styles.heading, { color: c.textPrimary }]}>Information We Collect{'\n'}</Text>
          We collect information you provide when creating an account, placing orders, or contacting us. This includes name, email, phone number, and shipping address.{'\n\n'}
          <Text style={[styles.heading, { color: c.textPrimary }]}>How We Use Your Information{'\n'}</Text>
          Your information is used to process orders, improve our services, and communicate with you about your orders and promotions.{'\n\n'}
          <Text style={[styles.heading, { color: c.textPrimary }]}>Data Protection{'\n'}</Text>
          We implement industry-standard security measures to protect your personal data. Your payment information is encrypted and never stored on our servers.{'\n\n'}
          <Text style={[styles.heading, { color: c.textPrimary }]}>Contact{'\n'}</Text>
          For privacy-related queries, contact us at privacy@avengershq.com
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
  heading: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  body: { fontSize: 14, lineHeight: 22 },
});
