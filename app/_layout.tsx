import { AuthProvider, useAuth } from "@/base/core/providers/auth.provider"
import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native"
import { SplashScreen, Stack } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { useEffect } from "react"
import { useColorScheme } from "react-native"
import "react-native-reanimated"
import "../global.css"

SplashScreen.preventAutoHideAsync()

export const unstable_settings = {
  anchor: "(tabs)",
}

const RootLayoutNav = () => {
  const { status } = useAuth()

  useEffect(() => {
    if (status !== "loading") {
      SplashScreen.hideAsync()
    }
  }, [status])
  return (
    <Stack>
      <Stack.Screen name="(onboarding)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen
        name="modal"
        options={{ presentation: "containedTransparentModal", title: "Modal" }}
      />
    </Stack>
  )
}

export default function RootLayout() {
  const colorScheme = useColorScheme()

  return (
    <AuthProvider>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <RootLayoutNav />
        <StatusBar style="auto" />
      </ThemeProvider>
    </AuthProvider>
  )
}
