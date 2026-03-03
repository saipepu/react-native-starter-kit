import React from 'react'
import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Button } from '@/base/ui/components'
import { useAuth } from '@/base/core/providers/auth.provider'
import { router } from 'expo-router'

export default function Profile() {
  const { user, logout } = useAuth()

  const handleLogout = async () => {
    await logout()
    router.replace('/(auth)/sign-in')
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 p-6">
        <Text className="text-3xl font-bold mb-6">Profile</Text>
        
        {user && (
          <View className="mb-8">
            <Text className="text-lg mb-2">Email: {user.email}</Text>
            <Text className="text-lg mb-2">Username: {user.username}</Text>
          </View>
        )}
        
        <Button title="Logout" onPress={handleLogout} variant="outline" />
      </View>
    </SafeAreaView>
  )
}
