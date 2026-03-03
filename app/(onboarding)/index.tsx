import React from 'react'
import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Button } from '@/base/ui/components'
import { router } from 'expo-router'

export default function Onboarding() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 justify-center items-center px-6">
        <Text className="text-3xl font-bold mb-4">Welcome!</Text>
        <Text className="text-lg text-gray-600 text-center mb-8">
          Get started with your awesome app
        </Text>
        
        <Button
          title="Get Started"
          onPress={() => router.replace('/(auth)/sign-in')}
          className="w-full"
        />
      </View>
    </SafeAreaView>
  )
}
