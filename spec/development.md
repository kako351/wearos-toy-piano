# toy piano – 技術仕様 & 採用ライブラリまとめ

## 1. アーキテクチャ方針

### 🎯 コンセプト
- 小さいが責務分離はする
- Redux等の外部状態管理は使わない
- React標準Hooksのみ採用
- 外部依存（音再生）はEngine層で隔離

---

## 2. 採用アーキテクチャ

### レイヤ構成（最小）

UI (React Components)
↓
UseCase (custom hook)
↓
Engine (外部依存)


### 役割

#### UI
- 描画
- タップイベント発火
- 副作用禁止

#### UseCase（usePiano）
- dispatch管理
- 音再生のトリガー
- 状態制御

#### Engine（SoundEngine）
- 音再生実装
- ライブラリ依存を隔離

---

## 3. 状態管理

### 採用

- `useReducer`
- `useCallback`
- `useMemo`
- `useEffect`

外部状態管理ライブラリは使用しない。

---

## 4. Action設計（as constパターン）

```ts
export const ActionTypes = {
  ToggleSound: "ToggleSound",
  PressKey: "PressKey",
  ReleaseKey: "ReleaseKey",
} as const
```

### Action型

```ts
export type Action =
  | { type: typeof ActionTypes.ToggleSound }
  | { type: typeof ActionTypes.PressKey; noteId: NoteId }
  | { type: typeof ActionTypes.ReleaseKey }
```

### Reducer安全化
```ts
function assertNever(x: never): never {
  throw new Error("Unexpected action")
}
```

文字列直書きなし

typo防止

case漏れでコンパイルエラー

## 6. SoundEngine設計

### Interface

```
export interface SoundEngine {
  preload(soundType: SoundType): Promise<void>
  play(soundType: SoundType, noteId: NoteId, durationMs: number): void
  stopAll(): void
}
```

### 実装
```ts
class RNSoundEngine implements SoundEngine {
  // react-native-soundを内部利用
}
```

UIやUseCaseは直接ライブラリに依存しない。

## 7. 採用ライブラリ
### 必須

react-native

react-native-sound

react-native-gesture-handler

react-native-reanimated

Wear OS基盤

@d4l/react-native-wear-connectivity

### 将来スマホ連携用

MVPでは通信未使用


## 9. ディレクトリ構成
```
src/
  app/
    App.tsx
    store.ts
  features/
    piano/
      PianoScreen.tsx
      pianoActions.ts
      pianoReducer.ts
      pianoUseCase.ts
      pianoTypes.ts
      components/
        Keyboard.tsx
        Key.tsx
  engines/
    sound/
      SoundEngine.ts
      RNSoundEngine.ts
  assets/
    sounds/
      toy/*.wav
      piano/*.wav
```

### 10. 完成条件（Definition of Done）

12音が正しく再生される

音色2種切替可能

鍵盤ハイライト動作

Wear OS実機動作確認済み

クラッシュなし

見た目がポートフォリオ提出可能レベル

### 11. 将来拡張

ポリフォニック対応

スマホ連携（演奏データ送信）

オクターブ切替

MIDI拡張

最終まとめ

小さい

過剰設計でない

でも拡張可能

ポートフォリオとして説明できる

「最小だが思想のある構成」
