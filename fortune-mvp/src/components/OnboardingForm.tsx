// src/components/OnboardingForm.tsx
import { useState } from 'react'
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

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
    <div className="bg-gray-900 border-2 border-green-500 p-8 max-w-md w-full">
      <PixelText className="text-2xl text-green-500 mb-6 text-center">
        생년월일 입력
      </PixelText>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 생년월일 */}
        <div>
          <label className="block text-green-500 text-sm mb-2 font-pixel">
            생년월일
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="년 (1990)"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="flex-1 bg-black border border-green-500 text-green-500 px-3 py-2 font-pixel"
              required
              min={1900}
              max={2024}
            />
            <input
              type="number"
              placeholder="월"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="w-20 bg-black border border-green-500 text-green-500 px-3 py-2 font-pixel"
              required
              min={1}
              max={12}
            />
            <input
              type="number"
              placeholder="일"
              value={day}
              onChange={(e) => setDay(e.target.value)}
              className="w-20 bg-black border border-green-500 text-green-500 px-3 py-2 font-pixel"
              required
              min={1}
              max={31}
            />
          </div>
        </div>

        {/* 출생 시간 (선택) */}
        <div>
          <label className="block text-green-500 text-sm mb-2 font-pixel">
            출생 시간 (선택사항)
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="시 (14)"
              value={hour}
              onChange={(e) => setHour(e.target.value)}
              className="flex-1 bg-black border border-green-500 text-green-500 px-3 py-2 font-pixel"
              min={0}
              max={23}
            />
            <input
              type="number"
              placeholder="분 (30)"
              value={minute}
              onChange={(e) => setMinute(e.target.value)}
              className="flex-1 bg-black border border-green-500 text-green-500 px-3 py-2 font-pixel"
              min={0}
              max={59}
            />
          </div>
        </div>

        {/* 성별 */}
        <div>
          <label className="block text-green-500 text-sm mb-2 font-pixel">
            성별
          </label>
          <div className="flex gap-4">
            <label className="flex items-center text-green-500 font-pixel">
              <input
                type="radio"
                value="male"
                checked={gender === 'male'}
                onChange={(e) => setGender(e.target.value as 'male')}
                className="mr-2"
              />
              남성
            </label>
            <label className="flex items-center text-green-500 font-pixel">
              <input
                type="radio"
                value="female"
                checked={gender === 'female'}
                onChange={(e) => setGender(e.target.value as 'female')}
                className="mr-2"
              />
              여성
            </label>
          </div>
        </div>

        {/* 제출 버튼 */}
        <button
          type="submit"
          className="w-full bg-green-500 text-black py-3 font-pixel hover:bg-green-400 transition-colors"
        >
          운세 확인하기
        </button>
      </form>
    </div>
  )
}


