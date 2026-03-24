import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  User,
  Package,
  MapPin,
  Phone,
  Mail,
  LogOut,
  LogIn,
  ChevronRight,
  HelpCircle,
  FileText,
  Truck,
  RotateCcw,
  MessageSquare,
  ShoppingBag,
} from 'lucide-react-native';
import { useThemeColors } from '../../hooks/useThemeColors';
import { useAuthStore } from '../../store/useAuthStore';
import { Button } from '../../components/ui/Button';

export default function AccountScreen() {
  const c = useThemeColors();
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const menuItems = [
    { icon: ShoppingBag, label: 'My Orders', route: '/my-orders', authRequired: true },
    { icon: Package, label: 'Track Order', route: '/track-order' },
    { icon: MessageSquare, label: 'Contact Us', route: '/contact' },
    { icon: HelpCircle, label: 'FAQ', route: '/faq' },
    { icon: Truck, label: 'Shipping Policy', route: '/shipping' },
    { icon: RotateCcw, label: 'Returns Policy', route: '/returns' },
    { icon: FileText, label: 'Terms & Conditions', route: '/terms' },
    { icon: FileText, label: 'Privacy Policy', route: '/privacy' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, { color: c.textPrimary }]}>ACCOUNT</Text>

        {user ? (
          <View style={[styles.profileCard, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}>
            <View style={[styles.avatar, { backgroundColor: c.accent }]}>
              <User size={28} color="#fff" />
            </View>
            <View style={styles.profileInfo}>
              <Text style={[styles.profileName, { color: c.textPrimary }]}>{user.name || 'User'}</Text>
              <View style={styles.profileRow}>
                <Mail size={12} color={c.textMuted} />
                <Text style={[styles.profileText, { color: c.textMuted }]}>{user.email}</Text>
              </View>
              {user.phone && (
                <View style={styles.profileRow}>
                  <Phone size={12} color={c.textMuted} />
                  <Text style={[styles.profileText, { color: c.textMuted }]}>{user.phone}</Text>
                </View>
              )}
              {user.city && (
                <View style={styles.profileRow}>
                  <MapPin size={12} color={c.textMuted} />
                  <Text style={[styles.profileText, { color: c.textMuted }]}>
                    {user.city}, {user.state}
                  </Text>
                </View>
              )}
            </View>
          </View>
        ) : (
          <View style={[styles.loginCard, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}>
            <LogIn size={32} color={c.sand} />
            <Text style={[styles.loginTitle, { color: c.textPrimary }]}>Sign in to your account</Text>
            <Text style={[styles.loginSub, { color: c.textMuted }]}>
              Track orders, save addresses, and more
            </Text>
            <Button
              title="Login"
              onPress={() => router.push('/(auth)/login')}
              style={{ marginTop: 16, width: '100%' }}
            />
          </View>
        )}

        <View style={styles.menuSection}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.menuItem, { borderColor: c.borderLight }]}
              onPress={() => {
                if ((item as any).authRequired && !user) {
                  router.push('/(auth)/login');
                } else {
                  router.push(item.route as any);
                }
              }}
            >
              <item.icon size={18} color={c.textSecondary} />
              <Text style={[styles.menuLabel, { color: c.textPrimary }]}>{item.label}</Text>
              <ChevronRight size={16} color={c.textMuted} style={{ marginLeft: 'auto' }} />
            </TouchableOpacity>
          ))}
        </View>

        {user && (
          <TouchableOpacity
            style={[styles.logoutBtn, { borderColor: c.error }]}
            onPress={async () => {
              await logout();
              router.replace('/(tabs)');
            }}
          >
            <LogOut size={18} color={c.error} />
            <Text style={[styles.logoutText, { color: c.error }]}>Logout</Text>
          </TouchableOpacity>
        )}

        <View style={{ height: 30 }} />
      </ScrollView>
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
  profileCard: {
    flexDirection: 'row',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    gap: 14,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  profileText: { fontSize: 12 },
  loginCard: {
    margin: 16,
    marginTop: 0,
    padding: 24,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  loginTitle: { fontSize: 16, fontWeight: '700', marginTop: 12 },
  loginSub: { fontSize: 13, marginTop: 4, textAlign: 'center' },
  menuSection: { paddingHorizontal: 16, marginTop: 8 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  menuLabel: { fontSize: 14, fontWeight: '500' },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    margin: 16,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
  },
  logoutText: { fontSize: 14, fontWeight: '600' },
});
