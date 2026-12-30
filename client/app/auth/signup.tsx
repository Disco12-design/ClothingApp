import { Pressable, Text, View } from "react-native";
import React, { useState } from "react";
import { useRouter } from "expo-router";
import { useSignUp } from "@clerk/expo";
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

export default function Signup() {
  const router = useRouter();
  const { signUp, fetchStatus } = useSignUp();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);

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
      const [firstName, ...rest] = fullName.trim().split(/\s+/);
      const lastName = rest.join(" ");

      const { error } = await signUp.password({
        emailAddress: email.trim(),
        password,
        ...(firstName ? { firstName } : {}),
        ...(lastName ? { lastName } : {}),
      });

      if (error) {
        Toast.show({
          type: "error",
          text1: "Sign up failed",
          text2: error.longMessage || error.message || "Could not create account",
        });
        return;
      }

      if (signUp.status === "complete") {
        await signUp.finalize({
          navigate: () => {
            markEnteredApp();
            router.replace("/(tabs)");
          },
        });
        return;
      }

      if (signUp.unverifiedFields.includes("email_address")) {
        await signUp.verifications.sendEmailCode();
        setPendingVerification(true);
        Toast.show({
          type: "info",
          text1: "Verify your email",
          text2: "We sent a verification code to your email",
        });
      }
    } catch (err: any) {
      Toast.show({
        type: "error",
        text1: "Sign up failed",
        text2: err?.errors?.[0]?.longMessage || err?.message || "Something went wrong",
      });
    }
  };

  const verifyCode = async () => {
    if (!code.trim()) {
      Toast.show({
        type: "error",
        text1: "Missing code",
        text2: "Enter the verification code from your email",
      });
      return;
    }

    if (fetchStatus === "fetching") return;

    try {
      const { error } = await signUp.verifications.verifyEmailCode({
        code: code.trim(),
      });

      if (error) {
        Toast.show({
          type: "error",
          text1: "Verification failed",
          text2: error.longMessage || error.message || "Invalid verification code",
        });
        return;
      }

      if (signUp.status === "complete") {
        await signUp.finalize({
          navigate: () => {
            markEnteredApp();
            router.replace("/(tabs)");
          },
        });
      }
    } catch (err: any) {
      Toast.show({
        type: "error",
        text1: "Verification failed",
        text2: err?.errors?.[0]?.longMessage || err?.message || "Something went wrong",
      });
    }
  };

  if (pendingVerification) {
    return (
      <AuthLayout
        eyebrow="Verify email"
        title={"Check your\ninbox."}
        subtitle={`Enter the 6-digit code we sent to ${email.trim()}.`}
      >
        <AuthField
          label="Verification code"
          icon="key-outline"
          placeholder="123456"
          keyboardType="number-pad"
          value={code}
          onChangeText={setCode}
        />

        <PrimaryButton
          label={fetchStatus === "fetching" ? "Verifying..." : "Verify email"}
          onPress={verifyCode}
        />

        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            gap: 6,
            marginTop: 24,
          }}
        >
          <Pressable
            accessibilityRole="button"
            onPress={() => signUp.verifications.sendEmailCode()}
          >
            <Text style={{ color: COLORS.accent, fontWeight: "700" }}>
              Resend code
            </Text>
          </Pressable>
        </View>
      </AuthLayout>
    );
  }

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
        value={fullName}
        onChangeText={setFullName}
      />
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
        placeholder="At least 8 characters"
        secure
        textContentType="newPassword"
        value={password}
        onChangeText={setPassword}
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

      <PrimaryButton
        label={fetchStatus === "fetching" ? "Creating account..." : "Create account"}
        onPress={enter}
      />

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
