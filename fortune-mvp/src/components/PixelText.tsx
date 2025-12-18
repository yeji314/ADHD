// src/components/PixelText.tsx
import type { ReactNode } from 'react'

interface PixelTextProps {
  children: ReactNode
  className?: string
}

export default function PixelText({ children, className = '' }: PixelTextProps) {
  return <span className={`font-pixel ${className}`}>{children}</span>
}


