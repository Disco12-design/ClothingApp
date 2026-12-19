import { View,Text,ActivityIndicator,ScrollView,TouchableOpacity,} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCart } from "@/context/CartContext";
import { useRouter } from "expo-router";
import { Address } from "@/constants/types";
import { dummyAddress } from "@/assets/assets";
import Toast from "react-native-toast-message";
import { COLORS } from "@/constants";
import Header from "@/components/Header";
import { Ionicons } from "@expo/vector-icons";

export default function Checkout() {
  const { cartTotal } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "stripe">("cash");
  const shipping = 35.0;
  const total = cartTotal + shipping;

  const fetchAddress = async () => {
    const addressList = dummyAddress;

    if (addressList.length > 0) {
      // find default address
      const def = addressList.find((a: any) => a.isDefault) || addressList[0];
      setSelectedAddress(def as Address);
    }
    setPageLoading(false);
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      Toast.show({
        type: "error",
        text1: "error",
        text2: "Please add shipping address ",
      });

      return;
    }

    if (paymentMethod === "stripe")
      return Toast.show({
        type: "error",
        text1: "error",
        text2: "Stripe not implemented yet ",
      });

    //cash on delivery

    router.replace("/orders");
  };

  useEffect(() => {
    fetchAddress();
  }, []);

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

        <TouchableOpacity
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityState={{ selected: paymentMethod === "cash" }}
          onPress={() => setPaymentMethod("cash")}
          className={`bg-white p-4 rounded-2xl mt-3 flex-row items-center border gap-3 ${paymentMethod === "cash" ? "border-primary" : "border-border"}`}
        >
          <Ionicons name="cash-outline" size={22} color={COLORS.primary} />
          <View className="flex-1">
            <Text className="text-base font-semibold text-primary">Cash on delivery</Text>
            <Text className="text-xs text-secondary mt-0.5">
              Pay when you receive your order
            </Text>
          </View>
          {paymentMethod === "cash" && (
            <Ionicons name="checkmark-circle" size={24} color={COLORS.primary} />
          )}
        </TouchableOpacity>

        {/*card detail section*/}
        <TouchableOpacity
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityState={{ selected: paymentMethod === "stripe" }}
          onPress={() => setPaymentMethod("stripe")}
          className={`bg-white p-4 rounded-2xl mt-3 mb-6 flex-row items-center border gap-3 ${paymentMethod === "stripe" ? "border-primary" : "border-border"}`}
        >
          <Ionicons name="card-outline" size={22} color={COLORS.primary} />
          <View className="flex-1">
            <Text className="text-base font-semibold text-primary">Pay with card</Text>
            <Text className="text-xs text-secondary mt-0.5">Credit or debit card</Text>
          </View>
          {paymentMethod === "stripe" && (
            <Ionicons name="checkmark-circle" size={24} color={COLORS.primary} />
          )}
        </TouchableOpacity>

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
            className={`h-14 items-center justify-center rounded-full ${loading ? "bg-muted" : "bg-primary"}`}
            onPress={handlePlaceOrder}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={"white"} />
            ) : (
              <Text className="text-white text-base font-semibold">Place order</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
