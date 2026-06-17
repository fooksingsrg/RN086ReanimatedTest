import React, { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

export default function App() {
  const translateX = useSharedValue(0);
  const rotate = useSharedValue(0);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  useEffect(() => {
    translateX.value = withRepeat(
      withTiming(220, {
        duration: 2500,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true,
    );

    rotate.value = withRepeat(
      withTiming(360, {
        duration: 2000,
        easing: Easing.linear,
      }),
      -1,
      false,
    );

    scale.value = withRepeat(
      withSequence(
        withTiming(1.4, {
          duration: 800,
          easing: Easing.inOut(Easing.ease),
        }),
        withTiming(1, {
          duration: 800,
          easing: Easing.inOut(Easing.ease),
        }),
      ),
      -1,
      false,
    );

    opacity.value = withRepeat(
      withSequence(
        withTiming(0.3, {
          duration: 800,
        }),
        withTiming(1, {
          duration: 800,
        }),
      ),
      -1,
      false,
    );
  }, [translateX, rotate, scale, opacity]);

  const movingBoxStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const rotatingBoxStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotate.value}deg` }],
  }));

  const pulseBoxStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.movingBox, movingBoxStyle]} />

      <Animated.View style={[styles.rotatingBox, rotatingBoxStyle]}>
        <Text style={styles.boxText}>R</Text>
      </Animated.View>

      <Animated.View style={[styles.pulseBox, pulseBoxStyle]}>
        <Text style={styles.boxText}>P</Text>
      </Animated.View>

      <Pressable
        style={styles.touchLayer}
        onPress={() => {
          console.log('tap');
        }}
      >
        <Text style={styles.title}>RN 0.86 Reanimated Test</Text>
        <Text style={styles.text}>Tap anywhere</Text>
        <Text style={styles.text}>No React state update</Text>
        <Text style={styles.note}>
          Check if moving, rotating, and pulsing all freeze
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101827',
    overflow: 'hidden',
  },
  movingBox: {
    position: 'absolute',
    top: 120,
    left: 60,
    width: 90,
    height: 90,
    borderRadius: 20,
    backgroundColor: '#22c55e',
  },
  rotatingBox: {
    position: 'absolute',
    top: 280,
    alignSelf: 'center',
    width: 100,
    height: 100,
    borderRadius: 18,
    backgroundColor: '#f97316',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseBox: {
    position: 'absolute',
    bottom: 180,
    alignSelf: 'center',
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#3b82f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  touchLayer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  text: {
    color: '#ffffff',
    fontSize: 20,
    marginTop: 8,
    textAlign: 'center',
  },
  note: {
    color: '#cbd5e1',
    fontSize: 16,
    marginTop: 18,
    textAlign: 'center',
  },
  boxText: {
    color: '#ffffff',
    fontSize: 36,
    fontWeight: '800',
  },
});