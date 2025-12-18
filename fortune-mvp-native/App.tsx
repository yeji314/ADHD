import { useEffect, useState } from 'react'
import { Alert, SafeAreaView, StatusBar, StyleSheet, View } from 'react-native'
import { useFonts } from 'expo-font'
import { StatusBar as ExpoStatusBar } from 'expo-status-bar'

import type { UserProfile, Fortune } from './src/types'
import { storageService } from './src/services/storageService'
import { fortuneService } from './src/services/fortuneService'
import OnboardingForm from './src/components/OnboardingForm'
import FortuneCard from './src/components/FortuneCard'

export default function App() {
  const [fontsLoaded] = useFonts({
    Galmuri11: require('./assets/fonts/Galmuri11.ttf'),
  })

  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [fortune, setFortune] = useState<Fortune | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isInitializing, setIsInitializing] = useState(true)

  useEffect(() => {
    const init = async () => {
      const savedProfile = await storageService.getProfile()
      const savedFortune = await storageService.getTodayFortune()
      setProfile(savedProfile)
      setFortune(savedFortune)
      setIsInitializing(false)
    }

    void init()
  }, [])

  const generateFortune = async (userProfile: UserProfile) => {
    setIsLoading(true)
    try {
      const newFortune = await fortuneService.generate(userProfile)
      setFortune(newFortune)
      await storageService.saveTodayFortune(newFortune)
    } catch (error) {
      console.error('운세 생성 실패:', error)
      Alert.alert('오류', '운세 생성에 실패했습니다. 다시 시도해주세요.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleProfileSubmit = async (newProfile: UserProfile) => {
    setProfile(newProfile)
    await storageService.saveProfile(newProfile)
    await generateFortune(newProfile)
  }

  if (!fontsLoaded || isInitializing) {
    return null
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ExpoStatusBar style="light" />
      <View style={styles.root}>
        <View style={styles.content}>
          {profile ? (
            <FortuneCard
              fortune={fortune}
              isLoading={isLoading}
              onRefresh={() => profile && void generateFortune(profile)}
            />
          ) : (
            <OnboardingForm onSubmit={handleProfileSubmit} />
          )}
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000000',
  },
  root: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    width: '100%',
    maxWidth: 400,
    paddingHorizontal: 16,
  },
})


