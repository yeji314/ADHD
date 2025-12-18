// fortune-mvp-native/src/components/FortuneCard.tsx
import { View, TouchableOpacity, StyleSheet } from 'react-native'
import type { Fortune } from '../types'
import PixelText from './PixelText'

interface FortuneCardProps {
  fortune: Fortune | null
  isLoading: boolean
  onRefresh: () => void
}

export default function FortuneCard({
  fortune,
  isLoading,
  onRefresh,
}: FortuneCardProps) {
  if (isLoading) {
    return (
      <View style={styles.container}>
        <PixelText style={styles.loadingText}>운세 생성 중...</PixelText>
      </View>
    )
  }

  if (!fortune) {
    return (
      <View style={styles.container}>
        <PixelText style={styles.errorText}>운세를 불러올 수 없습니다</PixelText>
        <TouchableOpacity style={styles.retryButton} onPress={onRefresh}>
          <PixelText style={styles.retryText}>다시 시도</PixelText>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <PixelText style={styles.title}>오늘의 운세</PixelText>

      <View style={styles.card}>
        <PixelText style={styles.fortuneText}>{fortune.text}</PixelText>
      </View>

      <PixelText style={styles.dateText}>{fortune.date}</PixelText>

      <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
        <PixelText style={styles.refreshText}>운세 다시 받기</PixelText>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#111827',
    borderWidth: 2,
    borderColor: '#22c55e',
    padding: 24,
  },
  title: {
    fontSize: 20,
    color: '#22c55e',
    textAlign: 'center',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#000000',
    borderWidth: 1,
    borderColor: '#22c55e',
    padding: 24,
    marginBottom: 16,
  },
  fortuneText: {
    fontSize: 18,
    color: '#4ade80',
    textAlign: 'center',
    lineHeight: 26,
  },
  dateText: {
    fontSize: 12,
    color: '#16a34a',
    textAlign: 'center',
    marginBottom: 12,
  },
  refreshButton: {
    backgroundColor: '#22c55e',
    paddingVertical: 10,
    alignItems: 'center',
  },
  refreshText: {
    fontSize: 16,
    color: '#000000',
  },
  loadingText: {
    fontSize: 16,
    color: '#22c55e',
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#22c55e',
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: '#22c55e',
    paddingVertical: 10,
    alignItems: 'center',
  },
  retryText: {
    fontSize: 16,
    color: '#000000',
  },
})


