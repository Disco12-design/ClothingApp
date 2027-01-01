import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  useWindowDimensions,
} from 'react-native'
import React, { useState, useCallback } from 'react'
import { useFocusEffect } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import Toast from 'react-native-toast-message'
import Header from '@/components/Header'
import { BANNERS } from '@/assets'
import { useRouter } from 'expo-router'
import { CATEGORIES, COLORS } from '@/constants'
import CategoryItems from '@/components/CategoryItems'
import { Product } from '@/constants/types'
import ProductCard from '@/components/ProductCard'
import ProductCardSkeleton from '@/components/ProductCardSkeleton'
import { getProducts } from '@/lib/products'

const SCREEN_PADDING = 16

export default function Home() {
  const { width } = useWindowDimensions()
  const bannerWidth = width - SCREEN_PADDING * 2

  const [activeBannerIndex, setActiveBannerIndex] = useState(0)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState('')

  const router = useRouter()

  const categories = [
    { id: 'all', name: 'All', icon: 'grid' },
    ...CATEGORIES,
  ]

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

  const handleSubscribe = () => {
    if (!email.includes('@')) {
      Toast.show({ type: 'info', text1: 'Enter a valid email', text2: 'We need it to send your 10% off code' })
      return
    }
    Toast.show({
      type: 'info',
      text1: 'Newsletter signup is coming soon',
      text2: "Your email hasn't been saved yet.",
    })
  }

  return (
    <SafeAreaView className='flex-1 bg-white' edges={['top']}>
      <Header title='Forever' showMenu showCart showLogo />

      <ScrollView
        className='flex-1'
        contentContainerStyle={{ paddingHorizontal: SCREEN_PADDING, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Banner */}
        <ScrollView
          className='mt-2 rounded-2xl'
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          onScroll={(e) => {
            const scrollX = e.nativeEvent.contentOffset.x
            setActiveBannerIndex(Math.round(scrollX / bannerWidth))
          }}
        >
          {BANNERS.map((banner) => (
            <View
              key={banner.id}
              className='relative overflow-hidden rounded-2xl'
              style={{ width: bannerWidth, height: 190 }}
            >
              <Image
                source={{ uri: banner.image }}
                style={{ width: '100%', height: '100%' }}
                resizeMode='cover'
              />

              <View className='absolute inset-0 bg-black/35' />

              <View className='absolute bottom-5 left-5 right-5'>
                <Text className='text-white text-3xl font-bold'>{banner.title}</Text>
                <Text className='text-white/90 text-sm mt-1'>{banner.subtitle}</Text>

                <TouchableOpacity
                  activeOpacity={0.85}
                  accessibilityRole='button'
                  onPress={() => router.push('/product/shop')}
                  className='mt-4 bg-white px-5 h-10 rounded-full self-start items-center justify-center'
                >
                  <Text className='text-primary font-semibold'>Shop now</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Dot indicators */}
        <View className='flex-row justify-center mt-4 gap-1.5'>
          {BANNERS.map((banner, index) => (
            <View
              key={banner.id}
              className={`h-1.5 rounded-full ${
                index === activeBannerIndex ? 'w-5 bg-primary' : 'w-1.5 bg-border'
              }`}
            />
          ))}
        </View>

        {/* Categories */}
        <Text className='text-xl font-bold text-primary mt-8 mb-4'>Categories</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((cat: any) => (
            <CategoryItems
              key={cat.id}
              item={cat}
              isSelected={false}
              onPress={() =>
                router.push({
                  pathname: '/product/shop',
                  params: { category: cat.id === 'all' ? '' : cat.name },
                })
              }
            />
          ))}
        </ScrollView>

        {/* Popular products */}
        <View className='flex-row justify-between items-center mt-8 mb-4'>
          <Text className='text-xl font-bold text-primary'>Popular</Text>

          <TouchableOpacity
            activeOpacity={0.7}
            accessibilityRole='button'
            hitSlop={8}
            onPress={() => router.push('/product/shop')}
          >
            <Text className='text-secondary text-sm font-medium'>See all</Text>
          </TouchableOpacity>
        </View>

        <View className='flex-row flex-wrap justify-between'>
          {loading
            ? [0, 1, 2, 3].map((i) => <ProductCardSkeleton key={i} />)
            : products.slice(0, 6).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
          {!loading && products.length === 0 && (
            <Text className='text-secondary py-4'>No products available yet.</Text>
          )}
        </View>

        {/* Newsletter */}
        <View className='bg-surface rounded-2xl p-6 items-center mt-4'>
          <Text className='font-bold text-2xl text-primary text-center'>
            Join the revolution
          </Text>

          <Text className='text-center text-secondary leading-5 mt-2'>
            Newsletter signup is coming soon. Join once it is available for updates and offers.
          </Text>

          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder='Your email address'
            placeholderTextColor={COLORS.muted}
            keyboardType='email-address'
            autoCapitalize='none'
            autoCorrect={false}
            className='bg-white border border-border rounded-full px-5 h-12 w-full mt-5 text-primary'
          />

          <TouchableOpacity
            activeOpacity={0.85}
            accessibilityRole='button'
            onPress={handleSubscribe}
            className='bg-primary rounded-full h-12 items-center justify-center w-full mt-3'
          >
            <Text className='text-white font-semibold'>Subscribe now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
