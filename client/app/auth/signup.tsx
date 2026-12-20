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

export default function Signup() {
  const router = useRouter();

  const enter = () => {
    markEnteredApp();
    router.replace("/(tabs)");
  };

  return (
    <AuthLayout
      eyebrow="Join the club"
      title={"Dress like\nyou mean it."}
      subtitle="Create your account and unlock new arrivals, wishlists and faster checkout."
    >
      <AuthField
        label="Full name"
        icon="person-outline"
        placeholder="Your full name"
        autoCapitalize="words"
        textContentType="name"
      />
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
        placeholder="At least 8 characters"
        secure
        textContentType="newPassword"
      />

      <Text
        style={{
          color: COLORS.muted,
          fontSize: 12,
          marginBottom: 12,
          lineHeight: 18,
        }}
      >
        By creating an account you agree to our Terms and Privacy Policy.
      </Text>

      <PrimaryButton label="Create account" onPress={enter} />

      <Divider label="OR SIGN UP WITH" />
      <SocialRow />

      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          gap: 6,
          marginTop: 28,
        }}
      >
        <Text style={{ color: COLORS.secondary }}>Already a member?</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.replace("/auth/login")}
        >
          <Text style={{ color: COLORS.accent, fontWeight: "800" }}>Log in</Text>
        </Pressable>
      </View>
    </AuthLayout>
  );
}
