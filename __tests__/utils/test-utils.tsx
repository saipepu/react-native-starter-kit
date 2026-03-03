import React from 'react'
import { render, RenderOptions } from '@testing-library/react-native'
import { AuthProvider } from '@/base/core/providers/auth.provider'

// Custom render with providers
const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  return <AuthProvider>{children}</AuthProvider>
}

const customRender = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: AllTheProviders, ...options })

export * from '@testing-library/react-native'
export { customRender as render }
