import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { goBack } from "@/lib/navigation";
import { COLORS } from "@/constants";

const INK = "#0B0B0C";

type AuthLayoutProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

export function AuthLayout({ eyebrow, title, subtitle, children }: AuthLayoutProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const sheet = useRef(new Animated.Value(0)).current;
  const hero = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.stagger(120, [
      Animated.timing(hero, {
        toValue: 1,
        duration: 600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(sheet, {
        toValue: 1,
        duration: 700,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [hero, sheet]);

  return (
    <View style={{ flex: 1, backgroundColor: INK }}>
      {/* Decorative glow shapes */}
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          top: -90,
          right: -70,
          width: 280,
          height: 280,
          borderRadius: 140,
          backgroundColor: COLORS.accent,
          opacity: 0.9,
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          top: 70,
          right: 60,
          width: 150,
          height: 150,
          borderRadius: 75,
          backgroundColor: INK,
          opacity: 0.35,
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          top: 120,
          left: -60,
          width: 160,
          height: 160,
          borderRadius: 80,
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.18)",
        }}
      />

      <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ flexGrow: 1 }}
          >
            <Animated.View
              style={{
                paddingHorizontal: 24,
                paddingTop: 12,
                paddingBottom: 36,
                opacity: hero,
                transform: [
                  {
                    translateY: hero.interpolate({
                      inputRange: [0, 1],
                      outputRange: [16, 0],
                    }),
                  },
                ],
              }}
            >
              <View className="flex-row items-center justify-between">
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Go back"
                  onPress={() => goBack(router)}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 22,
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "rgba(255,255,255,0.12)",
                    borderWidth: 1,
                    borderColor: "rgba(255,255,255,0.2)",
                  }}
                >
                  <Ionicons name="arrow-back" size={20} color="#fff" />
                </Pressable>

                <Image
                  source={require("@/assets/logo.png")}
                  style={{
                    width: 120,
                    height: 24,
                    tintColor: "#fff",
                  }}
                  resizeMode="contain"
                  accessibilityLabel="Forever"
                />
              </View>

              <Text
                style={{
                  color: "rgba(255,255,255,0.6)",
                  fontSize: 12,
                  fontWeight: "700",
                  letterSpacing: 3,
                  marginTop: 36,
                }}
              >
                {eyebrow.toUpperCase()}
              </Text>
              <Text
                style={{
                  color: "#fff",
                  fontSize: 40,
                  lineHeight: 44,
                  fontWeight: "800",
                  letterSpacing: -1.5,
                  marginTop: 10,
                }}
              >
                {title}
              </Text>
              <Text
                style={{
                  color: "rgba(255,255,255,0.7)",
                  fontSize: 15,
                  marginTop: 10,
                  maxWidth: 300,
                }}
              >
                {subtitle}
              </Text>
            </Animated.View>

            <Animated.View
              style={{
                flex: 1,
                backgroundColor: COLORS.background,
                borderTopLeftRadius: 36,
                borderTopRightRadius: 36,
                paddingHorizontal: 24,
                paddingTop: 30,
                paddingBottom: Math.max(40, insets.bottom + 16),
                opacity: sheet,
                transform: [
                  {
                    translateY: sheet.interpolate({
                      inputRange: [0, 1],
                      outputRange: [60, 0],
                    }),
                  },
                ],
              }}
            >
              <View style={{ width: "100%", maxWidth: 480, alignSelf: "center" }}>
                {children}
              </View>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

type AuthFieldProps = TextInputProps & {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  secure?: boolean;
};

export function AuthField({ label, icon, secure, ...props }: AuthFieldProps) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(true);

  return (
    <View style={{ marginBottom: 16 }}>
      <Text
        style={{
          fontSize: 12,
          fontWeight: "700",
          letterSpacing: 1,
          color: focused ? COLORS.accent : COLORS.secondary,
          marginBottom: 8,
        }}
      >
        {label.toUpperCase()}
      </Text>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          height: 56,
          paddingHorizontal: 16,
          borderRadius: 18,
          borderWidth: 1.5,
          borderColor: focused ? COLORS.accent : COLORS.border,
          backgroundColor: focused ? "#FFF6F5" : COLORS.surface,
        }}
      >
        <Ionicons
          name={icon}
          size={20}
          color={focused ? COLORS.accent : COLORS.muted}
        />
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor={COLORS.muted}
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry={secure ? hidden : false}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[
            {
              flex: 1,
              marginLeft: 12,
              fontSize: 16,
              color: COLORS.primary,
              height: "100%",
            },
            Platform.OS === "web" ? ({ outlineStyle: "none" } as object) : null,
          ]}
          {...props}
        />
        {secure ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={hidden ? "Show password" : "Hide password"}
            onPress={() => setHidden((v) => !v)}
            hitSlop={10}
          >
            <Ionicons
              name={hidden ? "eye-outline" : "eye-off-outline"}
              size={20}
              color={COLORS.muted}
            />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

export function PrimaryButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        height: 60,
        paddingLeft: 24,
        paddingRight: 8,
        borderRadius: 30,
        backgroundColor: INK,
        opacity: pressed ? 0.9 : 1,
        transform: [{ scale: pressed ? 0.98 : 1 }],
        marginTop: 8,
      })}
    >
      <Text style={{ color: "#fff", fontSize: 16, fontWeight: "700" }}>{label}</Text>
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: 22,
          backgroundColor: COLORS.accent,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Ionicons name="arrow-forward" size={20} color="#fff" />
      </View>
    </Pressable>
  );
}

export function Divider({ label }: { label: string }) {
  return (
    <View className="flex-row items-center" style={{ marginVertical: 22 }}>
      <View style={{ flex: 1, height: 1, backgroundColor: COLORS.border }} />
      <Text
        style={{
          marginHorizontal: 12,
          fontSize: 12,
          color: COLORS.muted,
          fontWeight: "600",
        }}
      >
        {label}
      </Text>
      <View style={{ flex: 1, height: 1, backgroundColor: COLORS.border }} />
    </View>
  );
}

export function SocialRow() {
  const items: { icon: keyof typeof Ionicons.glyphMap; label: string }[] = [
    { icon: "logo-google", label: "Google" },
    { icon: "logo-apple", label: "Apple" },
  ];
  return (
    <View style={{ flexDirection: "row", gap: 12 }}>
      {items.map((item) => (
        <Pressable
          key={item.label}
          accessibilityRole="button"
          accessibilityLabel={`Continue with ${item.label}`}
          style={({ pressed }) => ({
            flex: 1,
            height: 54,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            borderRadius: 27,
            borderWidth: 1.5,
            borderColor: COLORS.border,
            backgroundColor: pressed ? COLORS.surface : COLORS.background,
          })}
        >
          <Ionicons name={item.icon} size={20} color={COLORS.primary} />
          <Text style={{ fontWeight: "600", color: COLORS.primary }}>{item.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}
