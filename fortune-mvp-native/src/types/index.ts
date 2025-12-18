// fortune-mvp-native/src/types/index.ts

// 웹 프로젝트와 동일한 타입 정의

export interface UserProfile {
  birthDate: {
    year: number
    month: number
    day: number
  }
  birthTime?: {
    hour: number
    minute: number
  }
  gender: 'male' | 'female'
}

export interface Fortune {
  text: string
  date: string // YYYY-MM-DD
  createdAt: number // timestamp
}

export interface FortuneResponse {
  success: boolean
  fortune?: Fortune
  error?: string
}


