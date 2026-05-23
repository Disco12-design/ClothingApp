import { View, Text, ScrollView, TouchableOpacity,  } from 'react-native'
import React from 'react'
import { useWishlist } from '@/context/WishlistContext'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '@/components/Header'
import { Ionicons } from '@expo/vector-icons'
import { COLORS } from '@/constants'
import ProductCard from '@/components/ProductCard'

export default function Favorites() {

  const {wishlist} = useWishlist()
  const router = useRouter()
  return (
    <SafeAreaView className='flex-1 bg-surface' edges={['top']}>
      <Header title='Wishlist' showBack showCart/>
      {wishlist.length > 0 ? (
        <ScrollView className='flex-1 px-4 mt-4' showsVerticalScrollIndicator={false}>
          <View className='flex-row flex-wrap justify-between'>
            {wishlist.map((product)=>(
              <ProductCard key={product._id} product={product}/>
            ))}

          </View>

        </ScrollView>
      ): (
           <View className="flex-1 items-center justify-center ">
          <Text className="text-gray-600 text-xl">Your wishlist is empty</Text>
          <TouchableOpacity
            className="bg-black  rounded-full flex-row mt-4"
            onPress={() => router.push("/product/shop")}>
            <View className="flex-row gap-4  py-2 px-5 justify-center items-center">
              <Ionicons
                name="basket-outline"
                size={24}
                color={COLORS.background}
              />
              <Text className="text-white">View shop</Text>
            </View>
          </TouchableOpacity>
        </View>
      ) }
    </SafeAreaView>
  )
}