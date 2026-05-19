import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Product } from '@/constants/types'
import { dummyProducts } from '@/assets/assets'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '@/components/Header'
import { Ionicons } from '@expo/vector-icons'
import { FlatList, TextInput } from 'react-native-gesture-handler'
import { COLORS } from '@/constants'
import ProductCard from '@/components/ProductCard'

export default function Shop() {

    // in the shop page we get  all our products for our app

    const [products, setProducts] = useState<Product[]>([]) 
    const [loading, setLoading] = useState(true)
    const [loadingMore, setLoadingMore] = useState(false)
    const [page, setPage] = useState(1)
    const [hasMore, setHasMore] = useState(true)


      const fetchProducts = async (pageNumber = 1) => {
        if(pageNumber === 1){
            setLoading(true)
        }else{
            setLoadingMore(true)
        }

        try {
            const start = (pageNumber - 1) *10
            const end = start + 10
            const paginatedData = dummyProducts.slice(start, end)

            if(pageNumber === 1){
                setProducts(paginatedData)
            }else{
                setProducts(prev => [...prev, ...paginatedData] )
            }

            setHasMore(end < dummyProducts.length)
            setPage(pageNumber)

        } catch (error) {
            console.error("Pagination error:", error)
        }finally{
            setLoading(false)
            setLoadingMore(false)
        }
      };

      const  loadMore = () => {
        if(!loadingMore && !loading &&  hasMore )
            fetchProducts(page + 1)
      }

      useEffect(()=> {
        fetchProducts(1)
      },[])

  return (
   <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
  <Header title="Shop" showBack showCart />

  <View className="px-4 mt-4">
   {/*the search section*/} 
    <View className="flex-row items-center bg-white rounded-2xl px-4 py-3 shadow-sm border border-black">
      
      <Ionicons 
        name="search" 
        size={20} 
        color="#64748B" 
      />

      <TextInput
        placeholder="Search products..."
        placeholderTextColor="#121111"
        className="flex-1 ml-3 text-slate-800 text-base"
      />
 {/*filter section */}
      <TouchableOpacity className='bg-gray-600 w-12 h-12 rounded-full items-center justify-center'>
        <Ionicons name='options-outline' size={24} color={COLORS.background} />
      </TouchableOpacity>
    </View>

        {loading ? (
            <View className='flex-1 justify-center items-center'>
                <ActivityIndicator/>
            </View>
        ):(

            // {/*we are showing all the products from below */}
            <FlatList data={products} keyExtractor={(item)=>
                item._id} numColumns={2} contentContainerStyle={{padding:16, paddingBottom:100}}
                columnWrapperStyle={{justifyContent:'space-between'}} renderItem={({item})=> (
                    <ProductCard product={item}/>
                )}
                

                onEndReached={loadMore} onEndReachedThreshold={0.5} ListFooterComponent = {
                    loadingMore ? (
                        <View className='py-4'>
                            <ActivityIndicator size={'small'} color={COLORS.primary}/>
                        </View>
                    ): null
                }
                ListEmptyComponent={
                    !loading && (
                        <View className='flex-1 items-center justify-center py-20'>
                            <Text>No Product Found</Text>

                        </View>
                    )
                }

          />
        )}
  </View>
</SafeAreaView>
  )
}