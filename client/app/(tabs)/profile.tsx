import { Alert, View, Text, ScrollView, TouchableOpacity } from "react-native";
import { clearSession } from "@/lib/session";
import React from "react";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "@/components/Header";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, PROFILE_MENU } from "@/constants";

const user = {
  firstName: "Guest",
  lastName: "",
  emailAddresses: [{ emailAddress: "Not signed in" }],
  imageUrl: "https://i.pravatar.cc/150?img=12",
};

export default function Profile() {
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert("Log out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log out",
        style: "destructive",
        onPress: () => {
          clearSession();
          router.replace("/welcome");
        },
      },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <Header title="Profile" />

      <ScrollView
        className="flex-1 px-4"
        contentContainerStyle={{ paddingTop: 8, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile */}
        <View className="items-center mt-6">
          <View>
            <Image
              source={{ uri: user?.imageUrl || "https://i.pravatar.cc/150?img=12" }}
              style={{ width: 96, height: 96, borderRadius: 48 }}
              contentFit="cover"
              transition={200}
            />
            <TouchableOpacity
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel="Edit profile photo"
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary items-center justify-center border-2 border-surface"
            >
              <Ionicons name="pencil" size={14} color={COLORS.background} />
            </TouchableOpacity>
          </View>

          <Text className="text-xl font-bold text-primary mt-3">
            {user?.firstName || user?.lastName
              ? `${user?.firstName ?? ""} ${user?.lastName ?? ""}`.trim()
              : "Guest"}
          </Text>

          <Text className="text-sm text-secondary mt-1">
            {user?.emailAddresses?.[0]?.emailAddress || "Not signed in"}
          </Text>
        </View>

        {/* Menu */}
        <View className="bg-white rounded-2xl border border-border mt-8 px-2">
          {PROFILE_MENU.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.7}
              accessibilityRole="button"
              className={`flex-row items-center p-3 ${
                index !== PROFILE_MENU.length - 1 ? "border-b border-border" : ""
              }`}
              onPress={() => router.push(item.route as any)}
            >
              <View className="w-10 h-10 rounded-full bg-surface items-center justify-center">
                <Ionicons name={item.icon as any} size={20} color={COLORS.primary} />
              </View>

              <Text className="flex-1 ml-3 text-base font-medium text-primary">
                {item.title}
              </Text>

              <Ionicons name="chevron-forward" size={20} color={COLORS.muted} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          accessibilityRole="button"
          onPress={() => router.push("/admin" as any)}
          className="flex-row items-center h-12 px-4 rounded-full border border-border mt-5"
        >
          <Ionicons name="shield-checkmark-outline" size={20} color={COLORS.primary} />
          <Text className="flex-1 ml-3 text-primary font-semibold">Admin sign in</Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.muted} />
        </TouchableOpacity>

        {/* Logout */}
        <TouchableOpacity
          activeOpacity={0.8}
          accessibilityRole="button"
          onPress={handleLogout}
          className="flex-row items-center justify-center h-12 rounded-full border border-error mt-6"
        >
          <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
          <Text className="text-error font-semibold ml-2">Log out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
