import React, { useState } from 'react'
import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Button, Input } from '@/base/ui/components'
import { useAuth } from '@/base/core/providers/auth.provider'
import { router } from 'expo-router'
import { AuthMethod } from '@/base/core/models/auth.models'

export default function SignIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuth()

  const handleSignIn = async () => {
    try {
      await login({
        provider: AuthMethod.LOCAL,
        local_login_dto: {
          email,
          password,
        },
      })
      router.replace('/(tabs)/home')
    } catch (error) {
      console.error('Sign in error:', error)
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 justify-center px-6">
        <Text className="text-3xl font-bold mb-8">Sign In</Text>
        
        <Input
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="email@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          className="mb-4"
        />
        
        <Input
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="••••••••"
          secureTextEntry
          className="mb-6"
        />
        
        <Button title="Sign In" onPress={handleSignIn} />
      </View>
    </SafeAreaView>
  )
}
