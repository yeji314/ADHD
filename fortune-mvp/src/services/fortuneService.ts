// src/services/fortuneService.ts
// 프로토타입용: 외부 AI 호출 없이, 미리 정의된 운세 풀에서 선택
import type { UserProfile, Fortune } from '../types'
import { PRESET_FORTUNES } from '../data/fortunes'

class FortuneService {
  async generate(profile: UserProfile): Promise<Fortune> {
    // 현재 프로토타입에서는 profile은 사용하지 않고,
    // 미리 준비된 운세 리스트에서 하나를 랜덤 선택합니다.
    const fortuneText = this.pickRandomFortune()

    const fortune: Fortune = {
      text: fortuneText,
      date: new Date().toISOString().split('T')[0],
      createdAt: Date.now(),
    }

    return fortune
  }

  private pickRandomFortune(): string {
    if (!PRESET_FORTUNES.length) {
      return '오늘은 좋은 일이 생길 거예요'
    }

    const index = Math.floor(Math.random() * PRESET_FORTUNES.length)
    const text = PRESET_FORTUNES[index]

    // 40자 제한 보장 (데이터도 40자 내로 작성했지만 안전망)
    return text.length > 40 ? text.substring(0, 40) : text
  }
}

export const fortuneService = new FortuneService()


