import { View, Text } from "react-native";
import React from "react";
import { Tabs } from "expo-router";
import { Feather, Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants"; // constance is the folder that has are colors it acts as templates  of different colors
import { useCart } from "@/context/CartContext";

export default function TabLayout() {

  const {cartItems} = useCart()
  return (
    <Tabs
      screenOptions={{ 
        headerShown: false, // it hides the top text for the page
        tabBarActiveTintColor: COLORS.primary, // it changes  the colors if selected
        tabBarInactiveTintColor: "#D3D3D3",
        tabBarShowLabel: false ,// it removes the words from the navigation bar
        tabBarStyle: { // it used to style the navigation of the below info
            backgroundColor: '#949494',
            borderTopWidth:1,
            borderTopColor: '#EBECF0',
            height:70, 
            paddingTop: 8 // it moves the icons low
        }
      }} 
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={26}
              color={color}
            />
          ),
        }}
      />
      

      <Tabs.Screen
        name="cart"
        options={{
          tabBarIcon: ({ color, focused }) => (
           <View className="relative">
             <Feather 
              name={focused ? "shopping-cart" : "shopping-cart"}
              size={26}
              color={color}
            />
            { cartItems.length > 0 &&
            <View className="absolute -top-2 -right-2 size-3 bg-accent rounded-full items-center justify-center">
              <Ionicons name="ellipse" color={COLORS.background} size={6}/>
            </View>
        }
           </View>
          ),
        }}
      />

      <Tabs.Screen
        name="favorites"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "heart" : "heart-outline"}
              size={26}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "person" : "person-outline"}
              size={26}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
