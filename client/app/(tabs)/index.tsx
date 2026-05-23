import { View, Text, ScrollView, Image, Dimensions, TouchableOpacity, ActivityIndicator } from 'react-native'
import React, { useState, useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '@/components/Header'
import { BANNERS } from '@/assets'
import { useRouter } from 'expo-router'
import { CATEGORIES } from '@/constants'
import CategoryItems from '@/components/CategoryItems'
import { Product } from '@/constants/types'
import { dummyProducts } from '@/assets/assets'
import ProductCard from '@/components/ProductCard'

export default function Home() {
  const { width } = Dimensions.get('window')

  const [activeBannerIndex, setActiveBannerIndex] = useState(0)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  const router = useRouter()

  const categories = [
    { id: 'all', name: 'All', icon: 'grid' },
    ...CATEGORIES,
  ]

  const fetchProducts = async () => {
    setProducts(dummyProducts)
    setLoading(false)
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  return (
    <SafeAreaView className='flex-1' edges={['top']}>
      <Header title='Forever' showMenu showCart showLogo />

      <ScrollView className='flex-1 px-4' showsVerticalScrollIndicator={false}>

        {/* Banner */}
        <ScrollView
          className='w-full h-48 rounded-xl'
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          onScroll={(e) => {
            const scrollX = e.nativeEvent.contentOffset.x
            const index = Math.round(scrollX / (width - 32))
            setActiveBannerIndex(index)
          }}
        >
          {BANNERS.map((banner, index) => (
            <View
              key={index}
              className='relative h-50 overflow-hidden mt-6'
              style={{ width: width - 32 }}
            >
              <Image
                source={{ uri: banner.image }}
                className='w-full h-full'
                resizeMode='cover'
              />

              <View className='absolute inset-0 bg-black/40' />

              <View className='absolute bottom-4 left-4 z-10'>
                <Text className='text-white text-2xl font-bold'>
                  {banner.title}
                </Text>

                <Text className='text-white text-sm font-bold'>
                  {banner.subtitle}
                </Text>

                <TouchableOpacity className='mt-6 bg-slate-100 px-3 py-3 rounded-full self-start'>
                  <Text className='text-primary font-bold'>Get now</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Dot indicators */}
        <View className='flex-row justify-center mt-4 gap-2'>
          {BANNERS.map((_, index) => (
            <View
              key={index}
              className={`h-2 rounded-full ${
                index === activeBannerIndex
                  ? 'w-6 bg-black'
                  : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </View>

        {/* category section */}
        <View className='mb-6'>
          <View className='flex-row justify-between items-center mb-4'>
            <Text className='text-xl font-bold text-primary'>
              Categories
            </Text>
          </View>
        </View>

        {/* category scroll */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((cat: any) => (
            <CategoryItems
              key={cat.id}
              item={cat}
              isSelected={false}
              onPress={() =>
                router.push({
                  pathname: '/product/shop',
                  params: {
                    category: cat.id === 'all' ? '' : cat.name,
                  },
                })
              }
            />
          ))}
        </ScrollView>

        {/* Popular products */}
        <View className='mb-10'>
          <View className='flex-row justify-between mt-8'>
            <Text className='text-xl font-bold text-primary'>
              Popular
            </Text>

            <TouchableOpacity onPress={() => router.push('/product/shop')}>
              <Text className='text-secondary text-sm'>
                See all
              </Text>
            </TouchableOpacity>
          </View>

          {loading ? (
            <ActivityIndicator size={'large'} />
          ) : (
            <View className='mt-5 flex-row flex-wrap justify-between'>
              {products.slice(0, 4).map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                />
              ))}
            </View>
          )}
        </View>

        {/* Newsletter */}
        <View className='flex-1 items-center mb-10'>
          <Text className='font-bold text-2xl'>
            Join the revolution
          </Text>

          <Text className='text-center font-light mt-4'>
            Subscribe to our newsletter and get 10% off your first purchase.
          </Text>

          <TouchableOpacity className='bg-black rounded-full py-3 items-center w-2/4 mt-5'>
            <Text className='text-yellow-50'>
              Subscribe Now
            </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  )
}