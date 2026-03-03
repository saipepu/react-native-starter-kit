import React from 'react'
import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useAuth } from '@/base/core/providers/auth.provider'

export default function Home() {
  const { user } = useAuth()

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 p-6">
        <Text className="text-3xl font-bold mb-4">Home</Text>
        {user && (
          <Text className="text-lg text-gray-600">
            Welcome, {user.username || user.email}!
          </Text>
        )}
      </View>
    </SafeAreaView>
  )
}
