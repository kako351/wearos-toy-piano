# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

Wear OS向けのシンプルなトイピアノアプリ。React Native 0.84.0 + TypeScript で構築し、12音（C〜B）の鍵盤を2種類の音色（Toy/Piano）で演奏できる。

## よく使うコマンド

```bash
# 開発サーバー起動
npm start

# Android（Wear OS）向けビルド＆インストール
npm run android

# 型チェック
npm run typecheck

# Lint
npm run lint
npm run lint:fix

# フォーマット
npm run format
npm run format:check

# 音声ファイル生成（android/app/src/main/assets/sounds/ に WAV を出力）
npm run generate-sounds
```

初回セットアップ時は `npm install` → `npm run generate-sounds` の順で実行すること。

## アーキテクチャ

3層レイヤー構成:

```
UI Layer       src/features/piano/components/   (Key.tsx, Keyboard.tsx)
                src/features/piano/PianoScreen.tsx
      ↓
UseCase Layer  src/features/piano/pianoUseCase.ts  (カスタムフック)
               src/features/piano/pianoReducer.ts  (useReducer パターン)
      ↓
Engine Layer   src/engines/sound/SoundEngine.ts    (インターフェース)
               src/engines/sound/RNSoundEngine.ts  (react-native-sound 実装)
```

**依存注入**: `App.tsx` で `RNSoundEngine` をインスタンス化し、`PianoScreen` へ props として渡す。

### 状態管理

外部ライブラリなし。`useReducer` のみで管理:

```typescript
state: { soundType: 'toy' | 'piano', pressedKey: NoteId | null }
```

アクションは `src/features/piano/pianoActions.ts` に定義（`ToggleSound`, `PressKey`, `ReleaseKey`）。

### 音声エンジン

`SoundEngine` インターフェース:
- `preload(soundType)`: 12音 × 2音色をあらかじめロード
- `play(soundType, noteId, durationMs)`: 再生（700ms 後に自動停止）
- `stopAll()`: 全音停止

音声ファイルは `android/app/src/main/assets/sounds/{toy,piano}/` 以下の WAV（16-bit PCM mono、44,100Hz）。

### コンポーネント

- `Keyboard.tsx`: `ScrollView` で横スクロール対応。白鍵を `flex row` で並べ、黒鍵は `absolute` で重ねる
- `Key.tsx`: `React.memo` でメモ化。`Animated.View` でスケールアニメーション（白鍵: scaleY、黒鍵: scale 2D）

### パスエイリアス

`tsconfig.json` で `@/*` → `src/*` のエイリアスを設定済み。

## Android ビルドの注意点

- `android/app/build.gradle` で macOS と Linux（devcontainer）の両環境の Hermes コンパイラパスを切り替えている
- 対応アーキテクチャ: `arm64-v8a`, `armeabi-v7a`
- minSdk 30（Wear OS 3以上）
