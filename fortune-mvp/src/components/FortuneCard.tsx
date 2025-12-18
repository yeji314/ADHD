// src/components/FortuneCard.tsx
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
      <div className="bg-gray-900 border-2 border-green-500 p-8 text-center">
        <PixelText className="text-green-500 text-lg animate-pulse">
          운세 생성 중...
        </PixelText>
      </div>
    )
  }

  if (!fortune) {
    return (
      <div className="bg-gray-900 border-2 border-green-500 p-8 text-center">
        <PixelText className="text-green-500 text-lg mb-4">
          운세를 불러올 수 없습니다
        </PixelText>
        <button
          type="button"
          onClick={onRefresh}
          className="bg-green-500 text-black px-6 py-2 font-pixel hover:bg-green-400"
        >
          다시 시도
        </button>
      </div>
    )
  }

  return (
    <div className="bg-gray-900 border-2 border-green-500 p-8">
      {/* 제목 */}
      <PixelText className="text-green-500 text-xl text-center mb-8">
        오늘의 운세
      </PixelText>

      {/* 운세 내용 */}
      <div className="bg-black border border-green-500 p-6 mb-6 transition-opacity duration-500 ease-out opacity-100">
        <PixelText className="text-green-400 text-lg leading-relaxed text-center">
          {fortune.text}
        </PixelText>
      </div>

      {/* 날짜 */}
      <PixelText className="text-green-600 text-sm text-center mb-4">
        {fortune.date}
      </PixelText>

      {/* 새로고침 버튼 */}
      <button
        type="button"
        onClick={onRefresh}
        className="w-full bg-green-500 text-black py-2 font-pixel hover:bg-green-400 transition-colors"
      >
        운세 다시 받기
      </button>
    </div>
  )
}


