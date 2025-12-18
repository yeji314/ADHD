// fortune-mvp-native/src/components/PixelText.tsx
import type { ReactNode } from 'react'
import { Text, type TextProps } from 'react-native'

interface PixelTextProps extends TextProps {
  children: ReactNode
}

export default function PixelText({ children, style, ...rest }: PixelTextProps) {
  return (
    <Text
      {...rest}
      style={[
        {
          fontFamily: 'Galmuri11',
        },
        style,
      ]}
    >
      {children}
    </Text>
  )
}


