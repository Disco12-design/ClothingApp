import { View, Animated } from "react-native";
import React, { useEffect, useRef } from "react";

export default function ProductCardSkeleton() {
  const opacity = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.5, duration: 700, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={{ opacity }}
      className="w-[48%] mb-4 bg-white rounded-2xl overflow-hidden border border-border"
    >
      <View className="bg-surface" style={{ aspectRatio: 3 / 4 }} />
      <View className="p-3">
        <View className="h-3 w-4/5 rounded-full bg-surface" />
        <View className="h-3 w-1/3 rounded-full bg-surface mt-3" />
      </View>
    </Animated.View>
  );
}
