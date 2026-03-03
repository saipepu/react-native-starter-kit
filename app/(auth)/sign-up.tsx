import React from 'react'
import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function SignUp() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 justify-center items-center">
        <Text className="text-2xl font-bold">Sign Up</Text>
        <Text className="mt-4 text-gray-600">Implement your sign up flow here</Text>
      </View>
    </SafeAreaView>
  )
}
