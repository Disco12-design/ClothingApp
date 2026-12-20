import {
  Animated,
  Easing,
  Image,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import React, { useEffect, useRef } from "react";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS } from "@/constants";
import { markEnteredApp } from "@/lib/session";

export default function Welcome() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const logo = useRef(new Animated.Value(0)).current;
  const copy = useRef(new Animated.Value(0)).current;
  const hero = useRef(new Animated.Value(0)).current;
  const actions = useRef(new Animated.Value(0)).current;
  const float = useRef(new Animated.Value(0)).current;

  const browseAsGuest = () => {
    markEnteredApp();
    router.replace("/(tabs)");
  };

  useEffect(() => {
    const entrance = Animated.stagger(130, [
      Animated.timing(logo, {
        toValue: 1,
        duration: 700,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(copy, {
        toValue: 1,
        duration: 650,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(hero, {
        toValue: 1,
        duration: 750,
        easing: Easing.out(Easing.back(1.15)),
        useNativeDriver: true,
      }),
      Animated.timing(actions, {
        toValue: 1,
        duration: 600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]);

    const floating = Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: 1,
          duration: 2600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 2600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );
    entrance.start();
    floating.start();
    return () => {
      entrance.stop();
      floating.stop();
    };
  }, [actions, copy, float, hero, logo]);

  return (
    <View
      className="flex-1"
      style={{ backgroundColor: "#F1EEE8", overflow: "hidden" }}
    >
      <StatusBar barStyle="dark-content" />

      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          top: -100,
          right: -120,
          width: 260,
          height: 260,
          borderRadius: 130,
          backgroundColor: COLORS.accent,
          opacity: 0.95,
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          top: height * 0.31,
          left: -90,
          width: 180,
          height: 180,
          borderRadius: 90,
          borderWidth: 1,
          borderColor: "rgba(17,17,17,0.12)",
        }}
      />

      <SafeAreaView style={{ flex: 1 }} edges={["top", "bottom"]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            flexGrow: 1,
            paddingHorizontal: 24,
            paddingTop: 12,
            paddingBottom: 24,
          }}
        >
          <Animated.View
            className="items-center"
            style={{
              opacity: logo,
              transform: [
                {
                  translateY: logo.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-12, 0],
                  }),
                },
              ],
            }}
          >
            <Image
              source={require("../assets/logo.png")}
              style={{ width: 150, height: 30 }}
              resizeMode="contain"
            />
          </Animated.View>

          <Animated.View
            style={{
              marginTop: 28,
              zIndex: 3,
              opacity: copy,
              transform: [
                {
                  translateX: copy.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-24, 0],
                  }),
                },
              ],
            }}
          >
            <Text
              style={{
                color: COLORS.accent,
                fontSize: 12,
                fontWeight: "800",
                letterSpacing: 3,
                marginBottom: 8,
              }}
            >
              YOUR EDIT / 2026
            </Text>
            <Text
              style={{
                color: COLORS.primary,
                fontSize: 48,
                lineHeight: 48,
                fontWeight: "900",
                letterSpacing: -2.5,
                maxWidth: 290,
              }}
            >
              Dress for{"\n"}the moment.
            </Text>
          </Animated.View>

          <Animated.View
            style={{
              alignSelf: "flex-end",
              marginTop: -8,
              marginRight: -width * 0.03,
              width: Math.min(width * 0.68, 340),
              height: Math.max(180, Math.min(390, height * 0.37)),
              zIndex: 2,
              opacity: hero,
              transform: [
                {
                  translateX: hero.interpolate({
                    inputRange: [0, 1],
                    outputRange: [70, 0],
                  }),
                },
                {
                  translateY: float.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, -8],
                  }),
                },
                { rotate: "3deg" },
                {
                  scale: hero.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.92, 1],
                  }),
                },
              ],
            }}
          >
            <View
              style={{
                flex: 1,
                backgroundColor: COLORS.background,
                borderRadius: 28,
                overflow: "hidden",
                borderWidth: 6,
                borderColor: COLORS.background,
                shadowColor: "#000",
                shadowOpacity: 0.16,
                shadowRadius: 24,
                shadowOffset: { width: 0, height: 14 },
                elevation: 12,
              }}
            >
              <Image
                source={require("../assets/products-images/welcomePic.jpeg")}
                style={{ width: "100%", height: "100%" }}
                resizeMode="cover"
              />
              <View
                style={{
                  position: "absolute",
                  left: 14,
                  bottom: 14,
                  paddingHorizontal: 12,
                  height: 34,
                  borderRadius: 17,
                  backgroundColor: COLORS.primary,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ color: "#fff", fontSize: 11, fontWeight: "800" }}>
                  NEW LOOK
                </Text>
              </View>
            </View>
          </Animated.View>

          <Animated.View
            style={{
              marginTop: "auto",
              paddingTop: 18,
              zIndex: 4,
              opacity: actions,
              transform: [
                {
                  translateY: actions.interpolate({
                    inputRange: [0, 1],
                    outputRange: [30, 0],
                  }),
                },
              ],
            }}
          >
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Log in"
              onPress={() => router.push("/auth/login")}
              activeOpacity={0.86}
              style={{
                minHeight: 56,
                paddingVertical: 12,
                borderRadius: 18,
                backgroundColor: COLORS.primary,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ color: "#fff", fontSize: 16, fontWeight: "800" }}>
                Log in
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Create account"
              onPress={() => router.push("/auth/signup")}
              activeOpacity={0.86}
              style={{
                minHeight: 56,
                paddingVertical: 12,
                marginTop: 10,
                borderRadius: 18,
                borderWidth: 1.5,
                borderColor: COLORS.primary,
                backgroundColor: "rgba(241,238,232,0.92)",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ color: COLORS.primary, fontSize: 16, fontWeight: "800" }}>
                Create account
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Browse shop as guest"
              onPress={browseAsGuest}
              hitSlop={8}
              style={{ alignItems: "center", marginTop: 14 }}
            >
              <Text style={{ color: COLORS.primary, fontSize: 13, fontWeight: "700" }}>
                Browse as guest
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
