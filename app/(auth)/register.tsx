import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useThemeColors } from '../../hooks/useThemeColors';
import { useAuthStore } from '../../store/useAuthStore';
import { authService } from '../../services/auth';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import Toast from 'react-native-toast-message';

export default function RegisterScreen() {
  const c = useThemeColors();
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Toast.show({ type: 'error', text1: 'Please fill in all required fields' });
      return;
    }
    setLoading(true);
    try {
      const { user, token } = await authService.register({ name, email, password, phone });
      await setAuth(user, token);
      Toast.show({ type: 'success', text1: 'Account created!' });
      router.replace('/(tabs)');
    } catch (e: any) {
      Toast.show({ type: 'error', text1: 'Registration failed', text2: e.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          <TouchableOpacity onPress={() => router.back()} style={{ marginBottom: 20 }}>
            <ArrowLeft size={22} color={c.textPrimary} />
          </TouchableOpacity>

          <Text style={[styles.title, { color: c.textPrimary }]}>CREATE ACCOUNT</Text>
          <Text style={[styles.subtitle, { color: c.textMuted }]}>Join the Avengers HQ</Text>

          <View style={styles.form}>
            <Input label="Full Name *" value={name} onChangeText={setName} placeholder="Enter your name" />
            <Input
              label="Email *"
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <Input
              label="Phone"
              value={phone}
              onChangeText={setPhone}
              placeholder="Enter your phone"
              keyboardType="phone-pad"
            />
            <Input
              label="Password *"
              value={password}
              onChangeText={setPassword}
              placeholder="Create a password"
              secureTextEntry
            />
            <Button title="Create Account" onPress={handleRegister} loading={loading} size="lg" />
          </View>

          <TouchableOpacity onPress={() => router.push('/(auth)/login')} style={styles.switchRow}>
            <Text style={[styles.switchText, { color: c.textMuted }]}>Already have an account? </Text>
            <Text style={[styles.switchLink, { color: c.sand }]}>Sign In</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 24, paddingTop: 16 },
  title: { fontSize: 22, fontWeight: '900', letterSpacing: 4, textAlign: 'center', marginTop: 10 },
  subtitle: { fontSize: 14, textAlign: 'center', marginBottom: 32 },
  form: { marginTop: 10 },
  switchRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  switchText: { fontSize: 14 },
  switchLink: { fontSize: 14, fontWeight: '700' },
});
