import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import React from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "@/components/Header";
import EmptyState from "@/components/EmptyState";
import CartItems from "@/components/CartItems";

export default function Cart() {
  const { cartItems, cartTotal, removeFromCart, changeQuantity } = useCart();
  const router = useRouter();
  const shipping = 35.0;
  const total = cartTotal + shipping;

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <Header title="My Cart" />

      {cartItems.length > 0 ? (
        <>
          <ScrollView
            className="flex-1 px-4 pt-3"
            showsVerticalScrollIndicator={false}
          >
            {cartItems.map((item) => (
              <CartItems
                key={`${item.id}-${item.size}`}
                item={item}
                onRemove={() => removeFromCart(item.productId, item.size)}
                onChangeQuantity={(delta) => changeQuantity(item.productId, delta, item.size)}
              />
            ))}
          </ScrollView>

          <View
            className="p-5 bg-white rounded-t-3xl"
            style={{ elevation: 8, shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 12, shadowOffset: { width: 0, height: -4 } }}
          >
            <View className="flex-row justify-between mb-2">
              <Text className="text-secondary text-base">Subtotal</Text>
              <Text className="text-base font-semibold text-primary">R{cartTotal.toFixed(2)}</Text>
            </View>

            <View className="flex-row justify-between mb-3">
              <Text className="text-secondary text-base">Shipping</Text>
              <Text className="text-base font-semibold text-primary">R{shipping.toFixed(2)}</Text>
            </View>

            <View className="border-b border-dashed border-border mb-3" />

            <View className="flex-row justify-between mb-4">
              <Text className="text-primary text-lg font-bold">Total</Text>
              <Text className="text-primary text-lg font-bold">R{total.toFixed(2)}</Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              accessibilityRole="button"
              className="w-full bg-primary h-14 items-center justify-center rounded-full"
              onPress={() => router.push("/product/checkout")}
            >
              <Text className="text-white text-base font-semibold">Checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <EmptyState
          icon="bag-outline"
          title="Your cart is empty"
          message="Looks like you haven't added anything yet. Find something you love."
          actionLabel="Start shopping"
          onAction={() => router.push("/product/shop")}
        />
      )}
    </SafeAreaView>
  );
}
