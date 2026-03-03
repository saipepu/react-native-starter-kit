import React from 'react'
import { Text, TouchableOpacity, TouchableOpacityProps } from 'react-native'

interface ButtonProps extends TouchableOpacityProps {
  title: string
  variant?: 'primary' | 'secondary' | 'outline'
}

export const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  className,
  ...props
}) => {
  const variantClasses = {
    primary: 'bg-blue-600 active:bg-blue-700',
    secondary: 'bg-gray-600 active:bg-gray-700',
    outline: 'bg-transparent border-2 border-blue-600',
  }

  const textVariantClasses = {
    primary: 'text-white',
    secondary: 'text-white',
    outline: 'text-blue-600',
  }

  return (
    <TouchableOpacity
      className={`px-6 py-3 rounded-lg ${variantClasses[variant]} ${className || ''}`}
      {...props}
    >
      <Text className={`text-center font-semibold ${textVariantClasses[variant]}`}>
        {title}
      </Text>
    </TouchableOpacity>
  )
}
