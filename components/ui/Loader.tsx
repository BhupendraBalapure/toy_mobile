import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Text, Easing } from 'react-native';
import { useThemeColors } from '../../hooks/useThemeColors';

export function Loader({ size = 'large' }: { size?: 'small' | 'large' }) {
  const c = useThemeColors();
  const isSmall = size === 'small';

  const rotation = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.8)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();

    Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 1800,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1,
          duration: 800,
          easing: Easing.bezier(0.25, 0.1, 0.25, 1),
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 0.8,
          duration: 800,
          easing: Easing.bezier(0.25, 0.1, 0.25, 1),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const spin = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const ringSize = isSmall ? 40 : 120;
  const borderW = isSmall ? 2 : 3;
  const logoSize = isSmall ? 10 : 18;

  if (isSmall) {
    return (
      <View style={[styles.container, { backgroundColor: c.bgPrimary }]}>
        <Animated.View style={{
          width: ringSize,
          height: ringSize,
          borderRadius: ringSize / 2,
          borderWidth: borderW,
          borderColor: c.border,
          borderTopColor: c.sand,
          transform: [{ rotate: spin }],
        }} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: c.bgPrimary }]}>
      <Animated.View style={[styles.wrapper, { transform: [{ scale }], opacity }]}>
        <Animated.View style={[styles.ring, {
          width: ringSize,
          height: ringSize,
          borderRadius: ringSize / 2,
          borderWidth: borderW,
          borderColor: c.border,
          borderTopColor: c.sand,
          borderRightColor: c.sand,
          transform: [{ rotate: spin }],
        }]} />
        <View style={styles.logoContainer}>
          <Text style={[styles.logo, { color: c.sand, fontSize: logoSize }]}>Velcario</Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    fontWeight: '800',
    letterSpacing: 3,
  },
});
