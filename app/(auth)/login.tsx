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

export default function LoginScreen() {
  const c = useThemeColors();
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Toast.show({ type: 'error', text1: 'Please fill in all fields' });
      return;
    }
    setLoading(true);
    try {
      const { user, token } = await authService.login(email, password);
      await setAuth(user, token);
      Toast.show({ type: 'success', text1: 'Welcome back!' });
      router.replace('/(tabs)');
    } catch (e: any) {
      Toast.show({ type: 'error', text1: 'Login failed', text2: e.message });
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

          <Text style={[styles.logo, { color: c.textPrimary }]}>AVENGERS</Text>
          <Text style={[styles.logoSub, { color: c.sand }]}>HEADQUARTERS</Text>
          <Text style={[styles.subtitle, { color: c.textMuted }]}>Sign in to your account</Text>

          <View style={styles.form}>
            <Input
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <Input
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry
            />
            <Button title="Sign In" onPress={handleLogin} loading={loading} size="lg" />
          </View>

          <TouchableOpacity onPress={() => router.push('/(auth)/register')} style={styles.switchRow}>
            <Text style={[styles.switchText, { color: c.textMuted }]}>
              Don't have an account?{' '}
            </Text>
            <Text style={[styles.switchLink, { color: c.sand }]}>Sign Up</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 24, paddingTop: 16 },
  logo: { fontSize: 28, fontWeight: '900', letterSpacing: 6, textAlign: 'center', marginTop: 20 },
  logoSub: { fontSize: 11, fontWeight: '600', letterSpacing: 8, textAlign: 'center', marginBottom: 8 },
  subtitle: { fontSize: 14, textAlign: 'center', marginBottom: 32 },
  form: { marginTop: 10 },
  switchRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  switchText: { fontSize: 14 },
  switchLink: { fontSize: 14, fontWeight: '700' },
});
