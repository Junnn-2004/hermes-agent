import { koOverrides } from './ko'
import { registerAppLocale } from './registry'

/** Register the local Korean catalog through the official app-locale registry so
 *  `isBundledLocale('ko')` stays false and upstream `Record<BundledLocale, ...>`
 *  redesign copy tables safely fall back to English without crashing. */
export function ensureKoreanLocaleRegistered(): void {
  registerAppLocale(
    'ko',
    {
      endonym: '한국어',
      englishName: 'Korean',
      rtl: false,
      translations: koOverrides
    },
    'app'
  )
}

ensureKoreanLocaleRegistered()
