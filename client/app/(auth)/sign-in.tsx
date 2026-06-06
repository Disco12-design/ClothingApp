import { useState } from "react";
import {Text,TextInput,TouchableOpacity,View,ActivityIndicator,} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, Link } from "expo-router";
import { useSignIn } from "@clerk/expo";
import { COLORS } from "@/constants";

export default function SignInScreen() {
  const { signIn, fetchStatus } = useSignIn();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); 

  const onSignInPress = async () => {
    if (!emailAddress || !password) {
      Toast.show({
        type: "error",
        text1: "Missing Fields",
        text2: "Please enter your email and password",
      });
      return;
    }

    setLoading(true);

    try {
      const { error } = await signIn.create({
        identifier: emailAddress,
        password,
      });

      if (error) {
        Toast.show({
          type: "error",
          text1: "Login Failed",
          text2: error.message ?? "Invalid credentials",
        });
        return;
      }

      Toast.show({
        type: "success",
        text1: "Welcome Back!",
      });

      router.replace("/");
    } catch (err: any) {
      Toast.show({
        type: "error",
        text1: "Login Failed",
        text2: err?.message ?? "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView
      className="flex-1 bg-white justify-center"
      style={{ padding: 28 }}
    >
      {/* Back Button */}
      <TouchableOpacity
        onPress={() => router.push("/")}
        className="absolute top-12 z-10"
      >
        <Ionicons
          name="arrow-back"
          size={24}
          color={COLORS.primary}
        />
      </TouchableOpacity>

      {/* Header */}
      <View className="items-center mb-8">
        <Text className="text-3xl font-bold text-primary mb-2">
          Welcome Back
        </Text>
        <Text className="text-secondary">
          Sign in to continue
        </Text>
      </View>

      {/* Email */}
      <View className="mb-4">
        <Text className="text-primary font-medium mb-2">
          Email
        </Text>
        <TextInput
          className="w-full bg-surface p-4 rounded-xl text-primary"
          placeholder="user@example.com"
          placeholderTextColor="#999"
          autoCapitalize="none"
          keyboardType="email-address"
          value={emailAddress}
          onChangeText={setEmailAddress}
        />
      </View>

      {/* Password */}
      <View className="mb-6">
        <Text className="text-primary font-medium mb-2">
          Password
        </Text>
        <View className="w-full bg-surface rounded-xl flex-row items-center pr-4">
          <TextInput
            className="flex-1 p-4 text-primary"
            placeholder="********"
            placeholderTextColor="#999"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword((prev) => !prev)}>
            <Ionicons
              name={showPassword ? "eye-off-outline" : "eye-outline"}
              size={22}
              color="#999"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Login Button */}
      <TouchableOpacity
        className="w-full bg-primary py-4 rounded-full items-center mb-10"
        onPress={onSignInPress}
        disabled={loading || fetchStatus === "loading"}
      >
        {loading || fetchStatus === "loading" ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-white font-bold text-lg">
            Login
          </Text>
        )}
      </TouchableOpacity>

      {/* Footer */}
      <View className="flex-row justify-center">
        <Text className="text-secondary">
          Don't have an account?{" "}
        </Text>

        <Link href="/(auth)/sign-up">
          <Text className="text-primary font-bold">
            Sign Up
          </Text>
        </Link>
      </View>
    </SafeAreaView>
  );
}