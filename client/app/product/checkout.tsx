import { View,Text,ActivityIndicator,ScrollView,TouchableOpacity,} from "react-native";
import React, { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCart } from "@/context/CartContext";
import { useRouter } from "expo-router";
import { Address } from "@/constants/types";
import axios from "axios";
import { API_URL } from "@/constants/api";
import { getApiAuthHeaders } from "@/lib/api";
import Toast from "react-native-toast-message";
import { COLORS } from "@/constants";
import Header from "@/components/Header";
import { Ionicons } from "@expo/vector-icons";

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const router = useRouter();
  const [pageLoading, setPageLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const shipping = 35.0;
  const total = cartTotal + shipping;

  const fetchAddress = async () => {
    try {
      const response = await axios.get(`${API_URL}/addresses`, {
        headers: getApiAuthHeaders(),
      });
      const addressList: Address[] = response.data.data;
      setSelectedAddress(addressList.find((address) => address.isDefault) || addressList[0] || null);
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Could not load shipping address",
        text2: error.response?.data?.message || error.message || "Check your connection and sign-in.",
      });
      setSelectedAddress(null);
    } finally {
      setPageLoading(false);
    }
  };

  useFocusEffect(useCallback(() => {
    setPageLoading(true);
    void fetchAddress();
  }, []));

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      Toast.show({ type: "error", text1: "Add a shipping address first" });
      return;
    }
    if (cartItems.length === 0) {
      Toast.show({ type: "error", text1: "Your cart is empty" });
      return;
    }

    setPlacingOrder(true);
    try {
      const headers = getApiAuthHeaders();
      // CartContext is local, so sync its current contents before creating an order.
      await axios.delete(`${API_URL}/cart`, { headers });
      for (const item of cartItems) {
        await axios.post(`${API_URL}/cart/add`, {
          productId: item.productId,
          quantity: item.quantity,
          size: item.size,
        }, { headers });
      }

      const response = await axios.post(`${API_URL}/orders`, {
        shippingAddress: selectedAddress,
        paymentMethod: "cash",
      }, { headers });
      await clearCart();
      Toast.show({ type: "success", text1: "Order placed" });
      router.replace(`/orders/${response.data.data._id}`);
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Could not place order",
        text2: error.response?.data?.message || error.message || "Please try again.",
      });
    } finally {
      setPlacingOrder(false);
    }
  };

  if (pageLoading) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center">
        <ActivityIndicator size={"large"} color={COLORS.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <Header title="Checkout" showBack />
      <ScrollView className="flex-1 px-4 pt-4" showsVerticalScrollIndicator={false}>
        {/*Address section*/}
        <Text className="font-bold text-lg text-primary">Shipping address</Text>
        {selectedAddress ? (
          <View className="bg-white mt-3 mb-6 rounded-2xl border border-border p-4">
            <View className="flex-row justify-between items-center mb-2">
              <View className="flex-row items-center">
                <Ionicons name="location-outline" size={18} color={COLORS.primary} />
                <Text className="font-bold ml-2 text-primary">
                  {selectedAddress.type}
                </Text>
              </View>
              <TouchableOpacity
                activeOpacity={0.7}
                accessibilityRole="button"
                hitSlop={8}
                onPress={() => router.push("/addresses")}
              >
                <Text className="text-accent font-medium">Change</Text>
              </TouchableOpacity>
            </View>
            <Text className="text-secondary leading-5">
              {selectedAddress.street}, {selectedAddress.city}
              {"\n"}
              {selectedAddress.province}, {selectedAddress.zipCode}
              {"\n"}
              {selectedAddress.country}
            </Text>
          </View>
        ) : (
          <TouchableOpacity
            activeOpacity={0.8}
            accessibilityRole="button"
            onPress={() => router.push("/addresses")}
            className="bg-white items-center mt-3 mb-6 h-14 justify-center rounded-2xl border border-dashed border-border"
          >
            <Text className="font-semibold text-primary">Add address</Text>
          </TouchableOpacity>
        )}

        {/*payment on delivery */}
        <Text className="font-bold text-lg text-primary">Payment</Text>

        <View className="bg-white p-4 rounded-2xl mt-3 flex-row items-center border border-primary gap-3">
          <Ionicons name="cash-outline" size={22} color={COLORS.primary} />
          <View className="flex-1">
            <Text className="text-base font-semibold text-primary">Cash on delivery</Text>
            <Text className="text-xs text-secondary mt-0.5">
              Pay when you receive your order
            </Text>
          </View>
          <Ionicons name="checkmark-circle" size={24} color={COLORS.primary} />
        </View>

        {/*card detail section*/}
        <View className="bg-white p-4 rounded-2xl mt-3 mb-6 flex-row items-center border border-border gap-3 opacity-60">
          <Ionicons name="card-outline" size={22} color={COLORS.muted} />
          <View className="flex-1">
            <Text className="text-base font-semibold text-secondary">Pay with card</Text>
            <Text className="text-xs text-secondary mt-0.5">Coming soon</Text>
          </View>
        </View>

        {/*order summary*/}
        <View className="bg-white p-4 rounded-2xl border border-border mb-8">
          <Text className="font-bold text-lg text-primary mb-3">Order summary</Text>

          <View className="flex-row justify-between mb-2">
            <Text className="text-secondary">Subtotal</Text>
            <Text className="font-semibold text-primary">R{cartTotal.toFixed(2)}</Text>
          </View>

          <View className="flex-row justify-between mb-3">
            <Text className="text-secondary">Shipping</Text>
            <Text className="font-semibold text-primary">R{shipping.toFixed(2)}</Text>
          </View>

          <View className="border-b border-dashed border-border mb-3" />

          <View className="flex-row justify-between mb-4">
            <Text className="font-bold text-lg text-primary">Total</Text>
            <Text className="font-bold text-lg text-primary">R{total.toFixed(2)}</Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            accessibilityRole="button"
            className="h-14 items-center justify-center rounded-full bg-primary"
            onPress={handlePlaceOrder}
            disabled={placingOrder}
          >
            <Text className="text-white text-base font-semibold">
              {placingOrder ? "Placing order..." : "Place order"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
