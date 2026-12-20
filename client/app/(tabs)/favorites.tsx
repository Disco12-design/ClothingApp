import { View, ScrollView } from 'react-native'
import React from 'react'
import { useWishlist } from '@/context/WishlistContext'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '@/components/Header'
import EmptyState from '@/components/EmptyState'
import ProductCard from '@/components/ProductCard'

export default function Favorites() {
  const { wishlist } = useWishlist()
  const router = useRouter()

  return (
    <SafeAreaView className='flex-1 bg-surface' edges={['top']}>
      <Header title='Wishlist' showCart />
      {wishlist.length > 0 ? (
        <ScrollView
          className='flex-1 px-4 pt-3'
          showsVerticalScrollIndicator={false}
        >
          <View className='flex-row flex-wrap justify-between'>
            {wishlist.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </View>
        </ScrollView>
      ) : (
        <EmptyState
          icon='heart-outline'
          title='Your wishlist is empty'
          message='Tap the heart on any product to save it for later.'
          actionLabel='Browse the shop'
          onAction={() => router.push('/product/shop')}
        />
      )}
    </SafeAreaView>
  )
}
