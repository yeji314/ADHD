// src/types/index.ts

// 사용자 프로필
export interface UserProfile {
  birthDate: {
    year: number;
    month: number;
    day: number;
  };
  birthTime?: {
    hour: number;
    minute: number;
  };
  gender: 'male' | 'female';
}

// 운세
export interface Fortune {
  text: string;
  date: string;        // YYYY-MM-DD
  createdAt: number;   // timestamp
}

// API 응답
export interface FortuneResponse {
  success: boolean;
  fortune?: Fortune;
  error?: string;
}


