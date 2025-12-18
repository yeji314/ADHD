// src/App.tsx
import { useEffect, useState } from 'react'
import OnboardingForm from './components/OnboardingForm'
import FortuneCard from './components/FortuneCard'
import type { UserProfile, Fortune } from './types'
import { storageService } from './services/storageService'
import { fortuneService } from './services/fortuneService'

export default function App() {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [fortune, setFortune] = useState<Fortune | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // 초기 로드
  useEffect(() => {
    const savedProfile = storageService.getProfile()
    const savedFortune = storageService.getTodayFortune()

    setProfile(savedProfile)
    setFortune(savedFortune)
  }, [])

  // 운세 생성
  const generateFortune = async (userProfile: UserProfile) => {
    setIsLoading(true)
    try {
      const newFortune = await fortuneService.generate(userProfile)
      setFortune(newFortune)
      storageService.saveTodayFortune(newFortune)
    } catch (error) {
      console.error('운세 생성 실패:', error)
      alert('운세 생성에 실패했습니다. 다시 시도해주세요.')
    } finally {
      setIsLoading(false)
    }
  }

  // 프로필 저장 & 운세 생성
  const handleProfileSubmit = async (newProfile: UserProfile) => {
    setProfile(newProfile)
    storageService.saveProfile(newProfile)

    await generateFortune(newProfile)
  }

  // 프로필이 없으면 온보딩 표시
  if (!profile) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <OnboardingForm onSubmit={handleProfileSubmit} />
      </div>
    )
  }

  // 운세 표시
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <FortuneCard
          fortune={fortune}
          isLoading={isLoading}
          onRefresh={() => generateFortune(profile)}
        />
      </div>
    </div>
  )
}


