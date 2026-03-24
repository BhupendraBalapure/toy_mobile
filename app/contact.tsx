import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Mail, Phone, MapPin } from 'lucide-react-native';
import { useThemeColors } from '../hooks/useThemeColors';
import { api } from '../services/api';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import Toast from 'react-native-toast-message';

export default function ContactScreen() {
  const c = useThemeColors();
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!name || !email || !subject || !message) {
      Toast.show({ type: 'error', text1: 'Please fill in all fields' });
      return;
    }
    setLoading(true);
    try {
      await api.post('/api/contact', { name, email, subject, message });
      Toast.show({ type: 'success', text1: 'Message sent!', text2: "We'll get back to you soon." });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (e: any) {
      Toast.show({ type: 'error', text1: 'Failed to send message', text2: e.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={22} color={c.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: c.textPrimary }]}>CONTACT US</Text>
        <View style={{ width: 22 }} />
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={[styles.infoCard, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}>
            <View style={styles.infoRow}>
              <Mail size={16} color={c.sand} />
              <Text style={[styles.infoText, { color: c.textSecondary }]}>support@avengershq.com</Text>
            </View>
            <View style={styles.infoRow}>
              <Phone size={16} color={c.sand} />
              <Text style={[styles.infoText, { color: c.textSecondary }]}>+91 98765 43210</Text>
            </View>
            <View style={styles.infoRow}>
              <MapPin size={16} color={c.sand} />
              <Text style={[styles.infoText, { color: c.textSecondary }]}>Avengers Tower, Mumbai</Text>
            </View>
          </View>

          <Input label="Name" value={name} onChangeText={setName} placeholder="Your name" />
          <Input label="Email" value={email} onChangeText={setEmail} placeholder="your@email.com" keyboardType="email-address" autoCapitalize="none" />
          <Input label="Subject" value={subject} onChangeText={setSubject} placeholder="Subject" />
          <Input
            label="Message"
            value={message}
            onChangeText={setMessage}
            placeholder="Your message..."
            multiline
            numberOfLines={4}
            style={{ height: 100, textAlignVertical: 'top' }}
          />
          <Button title="Send Message" onPress={handleSubmit} loading={loading} size="lg" />
        </ScrollView>
      </KeyboardAvoidingView>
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
  content: { padding: 16 },
  infoCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
    gap: 12,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  infoText: { fontSize: 13 },
});
