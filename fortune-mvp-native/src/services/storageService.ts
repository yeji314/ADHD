// fortune-mvp-native/src/services/storageService.ts
// React Native용 AsyncStorage 기반 저장소

import AsyncStorage from '@react-native-async-storage/async-storage'
import type { UserProfile, Fortune } from '../types'

const STORAGE_KEYS = {
  USER_PROFILE: 'fortune_user_profile',
  TODAY_FORTUNE: 'fortune_today',
} as const

class StorageService {
  async saveProfile(profile: UserProfile): Promise<void> {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.USER_PROFILE,
        JSON.stringify(profile),
      )
    } catch (error) {
      console.error('프로필 저장 실패:', error)
    }
  }

  async getProfile(): Promise<UserProfile | null> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.USER_PROFILE)
      return data ? (JSON.parse(data) as UserProfile) : null
    } catch (error) {
      console.error('프로필 불러오기 실패:', error)
      return null
    }
  }

  async saveTodayFortune(fortune: Fortune): Promise<void> {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.TODAY_FORTUNE,
        JSON.stringify(fortune),
      )
    } catch (error) {
      console.error('운세 저장 실패:', error)
    }
  }

  async getTodayFortune(): Promise<Fortune | null> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.TODAY_FORTUNE)
      if (!data) return null

      const fortune = JSON.parse(data) as Fortune
      const today = new Date().toISOString().split('T')[0]

      if (fortune.date !== today) {
        return null
      }

      return fortune
    } catch (error) {
      console.error('운세 불러오기 실패:', error)
      return null
    }
  }

  async clear(): Promise<void> {
    await AsyncStorage.removeItem(STORAGE_KEYS.USER_PROFILE)
    await AsyncStorage.removeItem(STORAGE_KEYS.TODAY_FORTUNE)
  }
}

export const storageService = new StorageService()


