import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { CategoryItemProps } from '@/constants/types'
import { Ionicons } from '@expo/vector-icons'
import { COLORS } from '@/constants'

export default function CategoryItems({ item, isSelected, onPress }: CategoryItemProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      accessibilityRole='button'
      accessibilityLabel={item.name}
      className='mr-4 items-center'
      onPress={onPress}
    >
      <View
        className={`w-16 h-16 rounded-full items-center justify-center mb-2 ${
          isSelected ? 'bg-primary' : 'bg-surface'
        }`}
      >
        <Ionicons
          name={item.icon as keyof typeof Ionicons.glyphMap}
          size={24}
          color={isSelected ? '#FFF' : COLORS.primary}
        />
      </View>

      <Text className={`text-xs ${isSelected ? 'font-bold text-primary' : 'font-medium text-secondary'}`}>
        {item.name}
      </Text>
    </TouchableOpacity>
  )
}
