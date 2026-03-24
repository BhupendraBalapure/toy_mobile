import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, CreditCard, Banknote, MapPin } from 'lucide-react-native';
import * as Location from 'expo-location';
import { useThemeColors } from '../hooks/useThemeColors';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { api } from '../services/api';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import Toast from 'react-native-toast-message';

export default function CheckoutScreen() {
  const c = useThemeColors();
  const router = useRouter();
  const { items, getTotalPrice, clearCart } = useCartStore();
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    if (!user) {
      Toast.show({ type: 'info', text1: 'Please login first', text2: 'Login required to place an order' });
      router.replace('/(auth)/login');
    }
  }, [user]);

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');
  const [city, setCity] = useState(user?.city || '');
  const [state, setState] = useState(user?.state || '');
  const [pincode, setPincode] = useState(user?.pincode || '');
  const [paymentMode, setPaymentMode] = useState('COD');
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);

  const total = getTotalPrice();

  const handleUseLocation = async () => {
    setLocationLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Toast.show({ type: 'error', text1: 'Location permission denied', text2: 'Please enable location from settings' });
        return;
      }

      const location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const [geo] = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      if (geo) {
        const street = [geo.name, geo.street, geo.streetNumber].filter(Boolean).join(', ');
        if (street) setAddress(street);
        if (geo.city) setCity(geo.city);
        if (geo.region) setState(geo.region);
        if (geo.postalCode) setPincode(geo.postalCode);
        Toast.show({ type: 'success', text1: 'Location fetched', text2: 'Address fields updated' });
      }
    } catch (e: any) {
      Toast.show({ type: 'error', text1: 'Failed to get location', text2: e.message });
    } finally {
      setLocationLoading(false);
    }
  };

  const handleOrder = async () => {
    if (!name || !email || !phone || !address || !city || !state || !pincode) {
      Toast.show({ type: 'error', text1: 'Please fill in all fields' });
      return;
    }
    setLoading(true);
    try {
      const order = await api.post<any>('/api/orders', {
        name,
        email,
        phone,
        address,
        city,
        state,
        pincode,
        paymentMode,
        items: items.map((item) => ({
          id: item.id,
          quantity: item.quantity,
          price: item.price,
          discount: item.discount,
        })),
      });
      clearCart();
      router.replace(`/checkout/success?orderId=${order.orderId}`);
    } catch (e: any) {
      Toast.show({ type: 'error', text1: 'Order failed', text2: e.message });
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
        <Text style={[styles.title, { color: c.textPrimary }]}>CHECKOUT</Text>
        <View style={{ width: 22 }} />
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: c.textPrimary }]}>Shipping Information</Text>
            <TouchableOpacity
              style={[styles.locationBtn, { borderColor: c.sand }]}
              onPress={handleUseLocation}
              disabled={locationLoading}
              activeOpacity={0.7}
            >
              <MapPin size={14} color={c.sand} />
              <Text style={[styles.locationText, { color: c.sand }]}>
                {locationLoading ? 'Fetching...' : 'Use My Location'}
              </Text>
            </TouchableOpacity>
          </View>

          <Input label="Full Name" value={name} onChangeText={setName} placeholder="Your name" />
          <Input label="Email" value={email} onChangeText={setEmail} placeholder="your@email.com" keyboardType="email-address" autoCapitalize="none" />
          <Input label="Phone" value={phone} onChangeText={setPhone} placeholder="Phone number" keyboardType="phone-pad" />
          <Input label="Address" value={address} onChangeText={setAddress} placeholder="Street address" multiline />
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Input label="City" value={city} onChangeText={setCity} placeholder="City" />
            </View>
            <View style={{ flex: 1 }}>
              <Input label="State" value={state} onChangeText={setState} placeholder="State" />
            </View>
          </View>
          <Input label="Pincode" value={pincode} onChangeText={setPincode} placeholder="Pincode" keyboardType="number-pad" />

          <Text style={[styles.sectionTitle, { color: c.textPrimary, marginTop: 8 }]}>Payment Method</Text>
          <View style={styles.paymentOptions}>
            <TouchableOpacity
              style={[
                styles.paymentOption,
                { borderColor: paymentMode === 'COD' ? c.sand : c.border, backgroundColor: c.bgCard },
              ]}
              onPress={() => setPaymentMode('COD')}
            >
              <Banknote size={20} color={paymentMode === 'COD' ? c.sand : c.textMuted} />
              <Text style={[styles.paymentLabel, { color: paymentMode === 'COD' ? c.sand : c.textSecondary }]}>
                Cash on Delivery
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.paymentOption,
                { borderColor: paymentMode === 'UPI' ? c.sand : c.border, backgroundColor: c.bgCard },
              ]}
              onPress={() => setPaymentMode('UPI')}
            >
              <CreditCard size={20} color={paymentMode === 'UPI' ? c.sand : c.textMuted} />
              <Text style={[styles.paymentLabel, { color: paymentMode === 'UPI' ? c.sand : c.textSecondary }]}>
                UPI Payment
              </Text>
            </TouchableOpacity>
          </View>

          {/* Order Summary */}
          <View style={[styles.summaryCard, { backgroundColor: c.bgCard, borderColor: c.borderLight }]}>
            <Text style={[styles.sectionTitle, { color: c.textPrimary }]}>Order Summary</Text>
            {items.map((item) => (
              <View key={item.id} style={styles.summaryRow}>
                <Text style={[styles.summaryItem, { color: c.textSecondary }]} numberOfLines={1}>
                  {item.name} x{item.quantity}
                </Text>
                <Text style={[styles.summaryPrice, { color: c.textPrimary }]}>
                  ₹{((item.price - item.discount) * item.quantity).toLocaleString('en-IN')}
                </Text>
              </View>
            ))}
            <View style={[styles.totalRow, { borderColor: c.border }]}>
              <Text style={[styles.totalLabel, { color: c.textPrimary }]}>Total</Text>
              <Text style={[styles.totalPrice, { color: c.priceColor }]}>
                ₹{total.toLocaleString('en-IN')}
              </Text>
            </View>
          </View>

          <Button title="Place Order" onPress={handleOrder} loading={loading} size="lg" style={{ marginTop: 8 }} />
          <View style={{ height: 30 }} />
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 14, fontWeight: '700', letterSpacing: 1, marginBottom: 12 },
  locationBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
  },
  locationText: {
    fontSize: 11,
    fontWeight: '600',
  },
  row: { flexDirection: 'row', gap: 12 },
  paymentOptions: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  paymentOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1.5,
  },
  paymentLabel: { fontSize: 12, fontWeight: '600' },
  summaryCard: { borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 16 },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  summaryItem: { fontSize: 13, flex: 1, marginRight: 10 },
  summaryPrice: { fontSize: 13, fontWeight: '600' },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    marginTop: 8,
    paddingTop: 10,
  },
  totalLabel: { fontSize: 15, fontWeight: '700' },
  totalPrice: { fontSize: 18, fontWeight: '800' },
});
