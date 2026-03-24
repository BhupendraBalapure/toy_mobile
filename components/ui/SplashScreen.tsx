import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { useThemeColors } from '../../hooks/useThemeColors';

export function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const c = useThemeColors();
  const logoScale = useRef(new Animated.Value(0.3)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const subOpacity = useRef(new Animated.Value(0)).current;
  const ringRotation = useRef(new Animated.Value(0)).current;
  const ringScale = useRef(new Animated.Value(0)).current;
  const fadeOut = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Ring expand
    Animated.timing(ringScale, {
      toValue: 1,
      duration: 600,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();

    // Ring rotate
    Animated.loop(
      Animated.timing(ringRotation, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // Logo appear
    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();

    // Subtitle fade in
    Animated.timing(subOpacity, {
      toValue: 1,
      duration: 400,
      delay: 400,
      useNativeDriver: true,
    }).start();

    // Fade out and finish
    const timer = setTimeout(() => {
      Animated.timing(fadeOut, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }).start(() => onFinish());
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const spin = ringRotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View style={[styles.container, { backgroundColor: c.bgPrimary, opacity: fadeOut }]}>
      <View style={styles.center}>
        <Animated.View style={[styles.ring, {
          borderColor: c.sand,
          transform: [{ rotate: spin }, { scale: ringScale }],
        }]} />
        <Animated.View style={{ transform: [{ scale: logoScale }], opacity: logoOpacity }}>
          <Text style={[styles.logo, { color: c.textPrimary }]}>VELCARIO</Text>
        </Animated.View>
      </View>
      <Animated.Text style={[styles.tagline, { color: c.textMuted, opacity: subOpacity }]}>
        Your Premium Toy Store
      </Animated.Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 2,
    borderTopColor: 'transparent',
    borderLeftColor: 'transparent',
  },
  logo: {
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 6,
    textAlign: 'center',
  },
  hq: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 10,
    textAlign: 'center',
    marginTop: 2,
  },
  tagline: {
    fontSize: 13,
    marginTop: 40,
    letterSpacing: 1,
  },
});
