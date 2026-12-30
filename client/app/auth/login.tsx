import { Pressable, Text, View } from "react-native";
import React, { useState } from "react";
import { useRouter } from "expo-router";
import { useSignIn } from "@clerk/expo";
import Toast from "react-native-toast-message";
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
  const { signIn, fetchStatus } = useSignIn();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const enter = async () => {
    if (!email.trim() || !password) {
      Toast.show({
        type: "error",
        text1: "Missing fields",
        text2: "Please enter your email and password",
      });
      return;
    }

    if (fetchStatus === "fetching") return;

    try {
      const { error } = await signIn.password({
        emailAddress: email.trim(),
        password,
      });

      if (error) {
        Toast.show({
          type: "error",
          text1: "Login failed",
          text2: error.longMessage || error.message || "Invalid credentials",
        });
        return;
      }

      if (signIn.status === "complete") {
        await signIn.finalize({
          navigate: () => {
            markEnteredApp();
            router.replace("/(tabs)");
          },
        });
      } else {
        Toast.show({
          type: "info",
          text1: "Additional verification required",
          text2: `Sign-in status: ${signIn.status}`,
        });
      }
    } catch (err: any) {
      Toast.show({
        type: "error",
        text1: "Login failed",
        text2: err?.errors?.[0]?.longMessage || err?.message || "Something went wrong",
      });
    }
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
        value={email}
        onChangeText={setEmail}
      />
      <AuthField
        label="Password"
        icon="lock-closed-outline"
        placeholder="Enter your password"
        secure
        textContentType="password"
        value={password}
        onChangeText={setPassword}
      />

      <View style={{ alignItems: "flex-end", marginBottom: 12 }}>
        <Pressable accessibilityRole="button">
          <Text style={{ color: COLORS.accent, fontWeight: "600" }}>
            Forgot password?
          </Text>
        </Pressable>
      </View>

      <PrimaryButton
        label={fetchStatus === "fetching" ? "Logging in..." : "Log in"}
        onPress={enter}
      />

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
