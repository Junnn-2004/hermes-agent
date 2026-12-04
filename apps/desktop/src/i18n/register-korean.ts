import { mergeTranslations } from '@hermes/shared/i18n'

import type { TranslationOverrides } from './define-locale'
import { introKo } from './intro-ko'
import { koOverrides } from './ko'
import { koExtGeneral } from './ko_ext_general'
import { koExtSettings } from './ko_ext_settings'
import { koRedesign } from './redesign/ko'
import { registerAppLocale } from './registry'

export const koAllOverrides: TranslationOverrides = mergeTranslations<TranslationOverrides>(
  mergeTranslations<TranslationOverrides>(
    mergeTranslations<TranslationOverrides>(koOverrides, koExtGeneral),
    koExtSettings
  ),
  { intro: introKo }
)

/** Register the local Korean catalog (base + extended + intro + redesign overlay)
 *  through the official app-locale registry so `isBundledLocale('ko')` stays false
 *  and any future upstream `Record<BundledLocale, ...>` tables safely fall back to
 *  English without crashing. */
export function ensureKoreanLocaleRegistered(): void {
  registerAppLocale(
    'ko',
    {
      endonym: '한국어',
      englishName: 'Korean',
      rtl: false,
      translations: koAllOverrides,
      redesignTranslations: koRedesign
    },
    'app'
  )
}

ensureKoreanLocaleRegistered()
