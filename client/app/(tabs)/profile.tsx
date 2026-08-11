import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import React from "react";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "@/components/Header";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, PROFILE_MENU } from "@/constants";

// Placeholder user data — swap this out for your own auth/user source later
const user = {
  firstName: "John",
  lastName: "Doe",
  emailAddresses: [{ emailAddress: "john.doe@example.com" }],
  imageUrl: "https://i.pravatar.cc/150?img=12",
};

export default function Profile() {
  const router = useRouter();

  const handleLogout = () => {
    console.log("Logout pressed");
  };

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <Header title="Profile" />

      <ScrollView className="flex-1 px-4" contentContainerStyle={{ paddingTop: 16 }}>
        {/* Profile */}
        <View className="items-center mt-8">
          <Image
            source={{ uri: user.imageUrl }}
            className="w-20 h-20 border-2 rounded-full"
          />

          <Text className="text-xl font-bold mt-2">
            {user.firstName} {user.lastName}
          </Text>

          <Text className="text-xs font-light mt-2 text-gray-500">
            {user.emailAddresses[0]?.emailAddress}
          </Text>
        </View>

        {/* Menu */}
        <View className="bg-secondary/40 rounded-xl border mt-5 border-gray-600 p-2 mb-4">
          {PROFILE_MENU.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              className={`flex-row items-center p-4 ${
                index !== PROFILE_MENU.length - 1
                  ? "border-b border-gray-100"
                  : ""
              }`}
              onPress={() => router.push(item.route as any)}
            >
              <View className="w-10 h-10 items-center justify-center">
                <Ionicons
                  name={item.icon as any}
                  size={20}
                  color={COLORS.background}
                />
              </View>

              <View className="flex-row items-center justify-between flex-1">
                <Text>{item.title}</Text>

                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={COLORS.primary}
                />
              </View>
            </TouchableOpacity>
          ))}

          {/* Logout */}
          <TouchableOpacity onPress={handleLogout} className="items-center mt-2">
            <Text className="bg-black px-5 py-3 rounded-full text-red-600 font-medium">
              Logout
            </Text>
          </TouchableOpacity>
               {/* <TouchableOpacity onPress={()=> router.push("/admin/")}> */}
            <Text className="bg-black px-5 py-3 rounded-full text-white font-medium">
              Logout
            </Text>
          {/* </TouchableOpacity> */}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
