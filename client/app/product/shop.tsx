import { View, Text, TouchableOpacity, FlatList, TextInput, ScrollView } from 'react-native'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useFocusEffect, useLocalSearchParams } from 'expo-router'
import { Product } from '@/constants/types'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '@/components/Header'
import { Ionicons } from '@expo/vector-icons'
import { CATEGORIES, COLORS } from '@/constants'
import ProductCard from '@/components/ProductCard'
import ProductCardSkeleton from '@/components/ProductCardSkeleton'
import { getProducts } from '@/lib/products'
import Toast from 'react-native-toast-message'

const PAGE_SIZE = 10
const FILTERS = ['All', ...CATEGORIES.map((c) => c.name)]

const SORT_OPTIONS = [
    { key: 'default', label: 'Featured' },
    { key: 'low', label: 'Price: Low to High' },
    { key: 'high', label: 'Price: High to Low' },
] as const

const categoryName = (product: Product) =>
    typeof product.category === 'string' ? product.category : product.category?.name

export default function Shop() {
    const params = useLocalSearchParams<{ category?: string }>()

    const [loading, setLoading] = useState(true)
    const [products, setProducts] = useState<Product[]>([])
    const [query, setQuery] = useState('')
    const [category, setCategory] = useState(
        params.category && FILTERS.includes(params.category) ? params.category : 'All',
    )
    const [sortIndex, setSortIndex] = useState(0)
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

    useFocusEffect(useCallback(() => {
        let active = true
        setLoading(true)
        getProducts()
            .then((items) => { if (active) setProducts(items) })
            .catch((error) => {
                if (active) Toast.show({ type: 'error', text1: 'Could not load products', text2: error.response?.data?.message || error.message })
            })
            .finally(() => { if (active) setLoading(false) })
        return () => { active = false }
    }, []))

    useEffect(() => {
        setVisibleCount(PAGE_SIZE)
    }, [query, category, sortIndex])

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase()
        const list = products.filter(
            (p) =>
                (category === 'All' || categoryName(p) === category) &&
                (!q || p.name.toLowerCase().includes(q)),
        )
        const sort = SORT_OPTIONS[sortIndex].key
        if (sort === 'low') return [...list].sort((a, b) => a.price - b.price)
        if (sort === 'high') return [...list].sort((a, b) => b.price - a.price)
        return list
    }, [products, query, category, sortIndex])

    const visible = filtered.slice(0, visibleCount)

    const loadMore = () => {
        if (visibleCount < filtered.length) setVisibleCount((c) => c + PAGE_SIZE)
    }

    return (
        <SafeAreaView className="flex-1 bg-surface" edges={['top']}>
            <Header title="Shop" showBack showCart />

            <View className="bg-white pb-3">
                {/* search */}
                <View className="px-4 mt-1">
                    <View className="flex-row items-center bg-surface rounded-full px-4 h-12 border border-border">
                        <Ionicons name="search" size={20} color={COLORS.muted} />
                        <TextInput
                            value={query}
                            onChangeText={setQuery}
                            placeholder="Search products..."
                            placeholderTextColor={COLORS.muted}
                            returnKeyType="search"
                            className="flex-1 ml-3 text-primary text-base"
                        />
                        {query.length > 0 && (
                            <TouchableOpacity
                                activeOpacity={0.7}
                                accessibilityRole="button"
                                accessibilityLabel="Clear search"
                                hitSlop={8}
                                onPress={() => setQuery('')}
                            >
                                <Ionicons name="close-circle" size={20} color={COLORS.muted} />
                            </TouchableOpacity>
                        )}
                    </View>
                </View>

                {/* category chips */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    className="mt-3 flex-grow-0"
                    contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
                >
                    {FILTERS.map((name) => {
                        const selected = name === category
                        return (
                            <TouchableOpacity
                                key={name}
                                activeOpacity={0.8}
                                accessibilityRole="button"
                                accessibilityState={{ selected }}
                                onPress={() => setCategory(name)}
                                className={`px-4 h-9 rounded-full items-center justify-center border ${
                                    selected ? 'bg-primary border-primary' : 'bg-white border-border'
                                }`}
                            >
                                <Text className={`text-sm font-medium ${selected ? 'text-white' : 'text-primary'}`}>
                                    {name}
                                </Text>
                            </TouchableOpacity>
                        )
                    })}
                </ScrollView>
            </View>

            {/* result count + sort */}
            <View className="flex-row items-center justify-between px-4 pt-3 pb-1">
                <Text className="text-secondary text-sm">
                    {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
                </Text>
                <TouchableOpacity
                    activeOpacity={0.7}
                    accessibilityRole="button"
                    accessibilityLabel="Change sort order"
                    hitSlop={8}
                    className="flex-row items-center"
                    onPress={() => setSortIndex((i) => (i + 1) % SORT_OPTIONS.length)}
                >
                    <Ionicons name="swap-vertical" size={16} color={COLORS.primary} />
                    <Text className="text-primary text-sm font-medium ml-1">
                        {SORT_OPTIONS[sortIndex].label}
                    </Text>
                </TouchableOpacity>
            </View>

            {loading ? (
                <View className="flex-row flex-wrap justify-between px-4 pt-3">
                    {[0, 1, 2, 3].map((i) => (
                        <ProductCardSkeleton key={i} />
                    ))}
                </View>
            ) : (
                <FlatList
                    data={visible}
                    keyExtractor={(item) => item._id}
                    numColumns={2}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 24 }}
                    columnWrapperStyle={{ justifyContent: 'space-between' }}
                    renderItem={({ item }) => <ProductCard product={item} />}
                    onEndReached={loadMore}
                    onEndReachedThreshold={0.5}
                    ListEmptyComponent={
                        <View className="items-center justify-center py-20">
                            <Ionicons name="search-outline" size={40} color={COLORS.muted} />
                            <Text className="text-primary font-semibold text-lg mt-3">No products found</Text>
                            <Text className="text-secondary mt-1">Try a different search or category.</Text>
                        </View>
                    }
                />
            )}
        </SafeAreaView>
    )
}
