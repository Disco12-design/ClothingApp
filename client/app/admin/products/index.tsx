import { useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  RefreshControl,
  Image,
  Alert,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants";
import adminApi from "@/lib/adminApi";
import Toast from "react-native-toast-message";

export default function AdminProducts() {
  const pageSize = 20;
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const fetchProducts = async (pageToLoad = page) => {
    try {
      const response = await adminApi.get("/products", {
        params: { page: pageToLoad, limit: pageSize },
      });
      setProducts(response.data.data);
      setTotalProducts(response.data.pagination.total);
      setTotalPages(response.data.pagination.pages || 1);
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Could not load products",
        text2:
          error.response?.data?.message ||
          error.message ||
          "Check the server connection and admin token.",
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      void fetchProducts(page);
    }, [page]),
  );

  const onRefresh = () => {
    setRefreshing(true);
    void fetchProducts(page);
  };

  const performDelete = async (id: string) => {
    try {
      await adminApi.delete(`/products/${id}`);
      setProducts((current: any) =>
        current.filter((product: any) => product._id !== id),
      );
      setTotalProducts((total) => Math.max(0, total - 1));
      if (products.length === 1 && page > 1) setPage((current) => current - 1);
      Toast.show({ type: "success", text1: "Product deleted" });
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Could not delete product",
        text2:
          error.response?.data?.message ||
          error.message ||
          "Check the server connection and admin token.",
      });
    }
  };

  const deleteProduct = async (id: string) => {
    if (Platform.OS === "web") {
      if (globalThis.confirm("Are you sure you want to delete this product?")) {
        void performDelete(id);
      }
      return;
    }

    Alert.alert(
      "Delete Product",
      "Are you sure you want to delete this product?",
      [
        { text: "Cancel", style: "cancel" as const },
        {
          text: "Delete",
          style: "destructive" as const,
          onPress: () => performDelete(id),
        },
      ],
    );
  };

  if (loading && !refreshing) {
    return (
      <View className="flex-1 justify-center items-center bg-surface">
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-surface">
      <View className="p-4 bg-white border border-gray-100 flex-row justify-between items-center">
        <Text className="text-lg font-semibold text-primary">
          Total Products ({totalProducts})
        </Text>
        <TouchableOpacity
          onPress={() => router.push("/admin/products/add")}
          className="bg-gray-800 px-4 py-2 rounded-full flex-row items-center"
        >
          <Ionicons name="add" size={20} color="white" />
          <Text className="text-white font-medium ml-1">Add Product</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        className="flex-1 p-2"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {products.length === 0 ? (
          <View className="flex-1 justify-center items-center mt-20 px-6">
            <View className="w-16 h-16 rounded-full bg-white items-center justify-center mb-4">
              <Ionicons name="cube-outline" size={28} color={COLORS.muted} />
            </View>
            <Text className="text-primary text-lg font-semibold">
              No products yet
            </Text>
            <Text className="text-secondary text-center mt-2 mb-5">
              Add your first product to see it here.
            </Text>
            <TouchableOpacity
              accessibilityRole="button"
              onPress={() => router.push("/admin/products/add" as any)}
              className="bg-primary px-6 py-3 rounded-full flex-row items-center"
            >
              <Ionicons name="add" size={20} color="white" />
              <Text className="text-white font-semibold ml-2">
                Add your first product
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          products.map((product: any) => (
            <View
              key={product._id}
              className="bg-white p-3 rounded-lg border border-gray-100 mb-3 flex-row items-center"
            >
              <Image
                source={{
                  uri:
                    product.images && product.images.length > 0
                      ? product.images[0]
                      : "https://via.placeholder.com/150",
                }}
                className="w-16 h-16 rounded-lg bg-gray-100 mr-3"
                resizeMode="cover"
              />

              <View className="flex-1">
                <Text
                  className="font-bold text-primary text-base"
                  numberOfLines={1}
                >
                  {product.name}
                </Text>
                <Text className="text-secondary text-xs mb-1" numberOfLines={1}>
                  Category : {product.category || "Others"}
                </Text>
                <Text className="text-secondary text-xs mb-1" numberOfLines={1}>
                  Stock : {product.stock}
                </Text>
                <Text className="text-secondary text-xs mb-1" numberOfLines={1}>
                  Sizes : {(product.sizes || []).join(", ")}
                </Text>
                <Text className="text-primary font-bold">
                  R{product.price.toFixed(2)}
                </Text>
              </View>

              <View className="flex-row items-center">
                <TouchableOpacity
                  onPress={() =>
                    router.push(`/admin/products/edit/${product._id}` as any)
                  }
                  className="p-2 bg-slate-50 rounded-full mr-2"
                >
                  <Ionicons name="create-outline" size={18} color="#333333" />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => deleteProduct(product._id)}
                  className="p-2 bg-gray-50 rounded-full"
                >
                  <Ionicons name="trash-outline" size={18} color="#333333" />
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
        {totalPages > 1 && (
          <View className="flex-row items-center justify-center gap-5 py-5">
            <TouchableOpacity
              disabled={page <= 1}
              onPress={() => setPage((current) => current - 1)}
            >
              <Text
                className={
                  page <= 1 ? "text-muted" : "text-primary font-semibold"
                }
              >
                Previous
              </Text>
            </TouchableOpacity>
            <Text className="text-secondary">
              Page {page} of {totalPages}
            </Text>
            <TouchableOpacity
              disabled={page >= totalPages}
              onPress={() => setPage((current) => current + 1)}
            >
              <Text
                className={
                  page >= totalPages
                    ? "text-muted"
                    : "text-primary font-semibold"
                }
              >
                Next
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
