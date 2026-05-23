import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import React from "react";
import { dummyUser } from "@/assets/assets";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "@/components/Header";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, PROFILE_MENU } from "@/constants";

export default function Profile() {
  const { user } = { user: dummyUser };
  const router = useRouter();
  const handleLogout = async () => {
    router.replace('/sign-in')
  }
  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <Header title="Profile" />
      <ScrollView
        className="flex-1 px-4"
        contentContainerStyle={
          !user
            ? { flex: 1, justifyContent: "center", alignItems: "center" }
            : {
                paddingTop: 16,
              }
        }
      >
        {/*the info showing before you create your account*/}
        {!user ? (
          <View className="items-center">
            <View className="bg-secondary/40  w-24 h-24 items-center justify-center rounded-full">
              <Ionicons name="person" size={26} color={COLORS.primary} />
            </View>
            <Text className="mt-2 text-xl font-semibold">Guest User</Text>
            <Text className="font-light text-">
              Log in to your profile, orders and addresses.
            </Text>
            <TouchableOpacity
              onPress={() => router.push("/sign-in")}
              className="mt-5 bg-black py-3 px-8 rounded-full"
            >
              <Text className="text-white font-medium">Login / Sign Up</Text>
            </TouchableOpacity>
          </View>
        ) : (
          // {/*profile section */}
          <>
            <View className="items-center mt-8">
              <View className="mt-3">
                <Image
                  source={{ uri: user.imageUrl }}
                  className="size-20 border-2 rounded-full shadow-sm"
                />
              </View>
              <Text className="text-xl font-bold mt-2">
                {user.firstName + "" + user.lastName}
              </Text>
              <Text className="text-x font-light mt-2">
                {user.emailAddresses[0].emailAddress}
              </Text>
            </View>

            {/*admin panel for the app */}

            {user.publicMetadata?.role === 'admin' && (
              <TouchableOpacity onPress={()=>router.push('/admin')} className="mt-5 items-center">
                <Text className="bg-black text-background py-3 px-4 rounded-full font-medium">Admin Panel</Text>
              </TouchableOpacity>
            )}

            <View className="bg-secondary/40 rounded-xl border mt-5 border-gray-600 p-2 mb-4">
              {PROFILE_MENU.map((item,index)=> (
                <TouchableOpacity key={item.id} className={`flex-row items-center p-4 ${index !== PROFILE_MENU.length -1 ? "border-b border-gray-100" : ""}`}>
                  <View className="w-10 h-10">
                    <Ionicons name={item.icon as any} size={20} color={COLORS.background}/>
                  </View>

                  <View className="flex-row items-center justify-between flex-1">
                    <Text>{item.title}</Text>
                    <Ionicons name='chevron-forward' size={20} color={COLORS.primary}/>
                  </View>
                  
                </TouchableOpacity>
              ))}

              <TouchableOpacity onPress={()=> router.push(handleLogout)} className=" items-center mt-2">
                <Text className="bg-black px-5 py-3 rounded-full text-accent font-light">Logout</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
