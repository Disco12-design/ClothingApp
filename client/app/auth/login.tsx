import { Pressable, Text, View } from "react-native";
import React from "react";
import { useRouter } from "expo-router";
import { COLORS } from "@/constants";
import { markEnteredApp } from "@/lib/session";
import {
  AuthField,
  AuthLayout,
  Divider,
  PrimaryButton,
  SocialRow,
} from "@/components/AuthKit";

export default function Login() {
  const router = useRouter();

  const enter = () => {
    markEnteredApp();
    router.replace("/(tabs)");
  };

  return (
    <AuthLayout
      eyebrow="Welcome back"
      title={"Your style,\nwaiting for you."}
      subtitle="Log in to pick up right where you left off."
    >
      <AuthField
        label="Email"
        icon="mail-outline"
        placeholder="you@example.com"
        keyboardType="email-address"
        textContentType="emailAddress"
      />
      <AuthField
        label="Password"
        icon="lock-closed-outline"
        placeholder="Enter your password"
        secure
        textContentType="password"
      />

      <View style={{ alignItems: "flex-end", marginBottom: 12 }}>
        <Pressable accessibilityRole="button">
          <Text style={{ color: COLORS.accent, fontWeight: "600" }}>
            Forgot password?
          </Text>
        </Pressable>
      </View>

      <PrimaryButton label="Log in" onPress={enter} />

      <Divider label="OR CONTINUE WITH" />
      <SocialRow />

      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          gap: 6,
          marginTop: 28,
        }}
      >
        <Text style={{ color: COLORS.secondary }}>New to Forever?</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.replace("/auth/signup")}
        >
          <Text style={{ color: COLORS.accent, fontWeight: "800" }}>
            Create account
          </Text>
        </Pressable>
      </View>
    </AuthLayout>
  );
}
