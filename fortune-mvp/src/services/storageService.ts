// src/services/storageService.ts
import type { UserProfile, Fortune } from '../types'

const STORAGE_KEYS = {
  USER_PROFILE: 'fortune_user_profile',
  TODAY_FORTUNE: 'fortune_today',
} as const

class StorageService {
  // 프로필 저장
  saveProfile(profile: UserProfile): void {
    try {
      localStorage.setItem(
        STORAGE_KEYS.USER_PROFILE,
        JSON.stringify(profile),
      )
    } catch (error) {
      console.error('프로필 저장 실패:', error)
    }
  }

  // 프로필 불러오기
  getProfile(): UserProfile | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER_PROFILE)
      return data ? (JSON.parse(data) as UserProfile) : null
    } catch (error) {
      console.error('프로필 불러오기 실패:', error)
      return null
    }
  }

  // 오늘 운세 저장
  saveTodayFortune(fortune: Fortune): void {
    try {
      localStorage.setItem(
        STORAGE_KEYS.TODAY_FORTUNE,
        JSON.stringify(fortune),
      )
    } catch (error) {
      console.error('운세 저장 실패:', error)
    }
  }

  // 오늘 운세 불러오기
  getTodayFortune(): Fortune | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.TODAY_FORTUNE)
      if (!data) return null

      const fortune = JSON.parse(data) as Fortune
      const today = new Date().toISOString().split('T')[0]

      // 날짜가 오늘이 아니면 null 반환
      if (fortune.date !== today) {
        return null
      }

      return fortune
    } catch (error) {
      console.error('운세 불러오기 실패:', error)
      return null
    }
  }

  // 모든 데이터 삭제 (리셋용)
  clear(): void {
    localStorage.removeItem(STORAGE_KEYS.USER_PROFILE)
    localStorage.removeItem(STORAGE_KEYS.TODAY_FORTUNE)
  }
}

export const storageService = new StorageService()


