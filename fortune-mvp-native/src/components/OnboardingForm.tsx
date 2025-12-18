// fortune-mvp-native/src/components/OnboardingForm.tsx
import { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native'
import type { UserProfile } from '../types'
import PixelText from './PixelText'

interface OnboardingFormProps {
  onSubmit: (profile: UserProfile) => void
}

export default function OnboardingForm({ onSubmit }: OnboardingFormProps) {
  const [year, setYear] = useState('')
  const [month, setMonth] = useState('')
  const [day, setDay] = useState('')
  const [hour, setHour] = useState('')
  const [minute, setMinute] = useState('')
  const [gender, setGender] = useState<'male' | 'female'>('male')

  const handleSubmit = () => {
    const profile: UserProfile = {
      birthDate: {
        year: parseInt(year, 10),
        month: parseInt(month, 10),
        day: parseInt(day, 10),
      },
      birthTime: hour
        ? {
            hour: parseInt(hour, 10),
            minute: parseInt(minute || '0', 10),
          }
        : undefined,
      gender,
    }

    onSubmit(profile)
  }

  return (
    <View style={styles.container}>
      <PixelText style={styles.title}>생년월일 입력</PixelText>

      {/* 생년월일 */}
      <View style={styles.fieldGroup}>
        <PixelText style={styles.label}>생년월일</PixelText>
        <View style={styles.row}>
          <TextInput
            keyboardType="number-pad"
            placeholder="년 (1990)"
            placeholderTextColor="#3f3f3f"
            value={year}
            onChangeText={setYear}
            style={[styles.input, styles.flex]}
          />
          <TextInput
            keyboardType="number-pad"
            placeholder="월"
            placeholderTextColor="#3f3f3f"
            value={month}
            onChangeText={setMonth}
            style={[styles.input, styles.smallInput]}
          />
          <TextInput
            keyboardType="number-pad"
            placeholder="일"
            placeholderTextColor="#3f3f3f"
            value={day}
            onChangeText={setDay}
            style={[styles.input, styles.smallInput]}
          />
        </View>
      </View>

      {/* 출생 시간 (선택) */}
      <View style={styles.fieldGroup}>
        <PixelText style={styles.label}>출생 시간 (선택사항)</PixelText>
        <View style={styles.row}>
          <TextInput
            keyboardType="number-pad"
            placeholder="시 (14)"
            placeholderTextColor="#3f3f3f"
            value={hour}
            onChangeText={setHour}
            style={[styles.input, styles.flex]}
          />
          <TextInput
            keyboardType="number-pad"
            placeholder="분 (30)"
            placeholderTextColor="#3f3f3f"
            value={minute}
            onChangeText={setMinute}
            style={[styles.input, styles.flex]}
          />
        </View>
      </View>

      {/* 성별 */}
      <View style={styles.fieldGroup}>
        <PixelText style={styles.label}>성별</PixelText>
        <View style={styles.genderRow}>
          <TouchableOpacity
            style={[
              styles.genderButton,
              gender === 'male' && styles.genderButtonActive,
            ]}
            onPress={() => setGender('male')}
          >
            <PixelText
              style={[
                styles.genderText,
                gender === 'male' && styles.genderTextActive,
              ]}
            >
              남성
            </PixelText>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.genderButton,
              gender === 'female' && styles.genderButtonActive,
            ]}
            onPress={() => setGender('female')}
          >
            <PixelText
              style={[
                styles.genderText,
                gender === 'female' && styles.genderTextActive,
              ]}
            >
              여성
            </PixelText>
          </TouchableOpacity>
        </View>
      </View>

      {/* 제출 버튼 */}
      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <PixelText style={styles.submitText}>운세 확인하기</PixelText>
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
    width: '100%',
    maxWidth: 400,
  },
  title: {
    fontSize: 22,
    color: '#22c55e',
    textAlign: 'center',
    marginBottom: 24,
  },
  fieldGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    color: '#22c55e',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  genderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  input: {
    backgroundColor: '#000000',
    borderWidth: 1,
    borderColor: '#22c55e',
    color: '#22c55e',
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
  },
  flex: {
    flex: 1,
  },
  smallInput: {
    width: 70,
  },
  genderButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#22c55e',
    paddingVertical: 8,
    alignItems: 'center',
    backgroundColor: '#000000',
  },
  genderButtonActive: {
    backgroundColor: '#22c55e',
  },
  genderText: {
    color: '#22c55e',
    fontSize: 14,
  },
  genderTextActive: {
    color: '#000000',
  },
  submitButton: {
    marginTop: 8,
    backgroundColor: '#22c55e',
    paddingVertical: 12,
    alignItems: 'center',
  },
  submitText: {
    color: '#000000',
    fontSize: 16,
  },
})


