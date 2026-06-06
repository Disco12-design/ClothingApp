import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View, ActivityIndicator} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, Link } from "expo-router";
import { useSignUp } from "@clerk/expo";
import { useAuth } from "@clerk/expo";
import { COLORS } from "@/constants";

export default function SignUpScreen() {
  const { signUp, errors, isLoaded:fetchStatus } = useSignUp();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [code, setCode] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // 👁️ new state

  // ✅ SIGN UP
  const onSignUpPress = async () => {
    if (!emailAddress || !password) {
      Toast.show({
        type: "error",
        text1: "Missing Fields",
        text2: "Please fill in all required fields",
      });
      return;
    }

    setLoading(true);

    try {
      const { error } = await signUp.password({
        emailAddress,
        password,
        firstName,
        lastName,
      });

      if (error) {
        Toast.show({
          type: "error",
          text1: "Sign up failed",
          text2: error.message ?? "Something went wrong",
        });
        return;
      }

      //verifying the email section
      await signUp.verifications.sendEmailCode();
      setPendingVerification(true);
    } catch (err: any) {
      Toast.show({
        type: "error",
        text1: "Sign up failed",
        text2: err?.message ?? "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };

// getting the code for me 
  const onVerifyPress = async () => {
    if (!code) {
      Toast.show({
        type: "error",
        text1: "Missing Code",
        text2: "Please enter the verification code",
      });
      return;
    }

    setLoading(true);

    try {
      await signUp.verifications.verifyEmailCode({ code });

      if (signUp.status === "complete") {
        await signUp.finalize({
          navigate: () => router.replace("/"),
        });
      } else {
        Toast.show({
          type: "error",
          text1: "Verification incomplete",
        });
      }
    } catch (err: any) {
      Toast.show({
        type: "error",
        text1: "Verification failed",
        text2: err?.message ?? "Invalid code",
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
      {!pendingVerification ? (
        <>
          {/* Back Button */}
          <TouchableOpacity
            onPress={() => router.push("/")}
            className="absolute top-12 z-10"
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.primary} />
          </TouchableOpacity>

          {/* Header */}
          <View className="items-center mb-8">
            <Text className="text-3xl font-bold text-primary mb-2">
              Create Account
            </Text>
            <Text className="text-secondary">Sign up to get started</Text>
          </View>

          {/* First Name */}
          <View className="mb-4">
            <Text className="text-primary font-medium mb-2">First Name</Text>
            <TextInput
              className="w-full bg-surface p-4 rounded-xl text-primary"
              placeholder="John"
              placeholderTextColor="#999"
              value={firstName}
              onChangeText={setFirstName}
            />
          </View>

          {/* Last Name */}
          <View className="mb-6">
            <Text className="text-primary font-medium mb-2">Last Name</Text>
            <TextInput
              className="w-full bg-surface p-4 rounded-xl text-primary"
              placeholder="Doe"
              placeholderTextColor="#999"
              value={lastName}
              onChangeText={setLastName}
            />
          </View>

          {/* Email */}
          <View className="mb-4">
            <Text className="text-primary font-medium mb-2">Email</Text>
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
            <Text className="text-primary font-medium mb-2">Password</Text>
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

          {/* Submit */}
          <TouchableOpacity
            className="w-full bg-primary py-4 rounded-full items-center mb-10"
            onPress={onSignUpPress}
            disabled={loading || fetchStatus === "loading"}
          >
            {loading || fetchStatus === "loading" ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white font-bold text-lg">Continue</Text>
            )}
          </TouchableOpacity>

          {/* Footer */}
          <View className="flex-row justify-center">
            <Text className="text-secondary">Already have an account? </Text>
            <Link href="/(auth)/sign-in">
              <Text className="text-primary font-bold">Login</Text>
            </Link>
          </View>
        </>
      ) : (
        <>
          <TouchableOpacity
            onPress={() => setPendingVerification(false)}
            className="absolute top-12 z-10"
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.primary} />
          </TouchableOpacity>
          

          {/* Verification Header */}
          <View className="items-center mb-8">
            <Text className="text-3xl font-bold text-primary mb-2">
              Verify Email
            </Text>
            <Text className="text-secondary text-center">
              Enter the code sent to your email
            </Text>
          </View>

          {/* Code Input */}
          <View className="mb-6">
            <TextInput
              className="w-full bg-surface p-4 rounded-xl text-primary text-center tracking-widest"
              placeholder="123456"
              placeholderTextColor="#999"
              keyboardType="number-pad"
              value={code}
              onChangeText={setCode}
            />
          </View>

          {/* Verify Button */}
          <TouchableOpacity
            className="w-full bg-primary py-4 rounded-full items-center"
            onPress={onVerifyPress}
            disabled={loading || fetchStatus === "loading"}
          >
            {loading || fetchStatus === "loading" ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white font-bold text-lg">Verify</Text>
            )}
          </TouchableOpacity>
        </>
      )}
    </SafeAreaView>
  );
}