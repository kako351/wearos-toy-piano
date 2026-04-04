<p align="center"><img src="images/icon.png" width=150px /></p>

<p align="center"><a href="https://play.google.com/store/apps/details?id=com.kako351.toypiano.wear&pcampaignid=web_share" target="_blank" rel="noopener noreferrer"><img src="images/GetItOnGooglePlay_Badge_Web_color_Japanese.png" width=250px /></a></p>

# Wear OS Toy Piano

Wear OS 向けのシンプルなトイピアノアプリです。React Native で構築されており、スマートウォッチのタッチディスプレイで1オクターブの鍵盤を演奏できます。

## 機能

- **12音の鍵盤** — C〜B（1オクターブ）の白鍵・黒鍵を搭載
- **2種類の音色** — Toy（トイピアノ風）と Piano（通常ピアノ風）をワンタップで切り替え
- **タッチフィードバック** — 押下時に色変化とスケールアニメーションで応答
- **横スクロール対応** — 小さい画面でも全鍵盤にアクセス可能
- **オフライン動作** — 完全スタンドアロン、通信・ログイン・課金なし

## 技術スタック

| 項目 | 詳細 |
|------|------|
| フレームワーク | React Native 0.84.0 |
| 言語 | TypeScript 5.8.3 |
| 音声再生 | react-native-sound 0.13.0 |
| ジェスチャ | react-native-gesture-handler 2.30.0 |
| 状態管理 | useReducer（外部ライブラリなし） |
| ターゲット OS | Wear OS 3+ |

## アーキテクチャ

3層構造で責務を分離しています。

```
UI Layer        — React コンポーネント（描画・タップイベント）
    ↓
UseCase Layer   — usePiano カスタムフック（状態管理）
    ↓
Engine Layer    — SoundEngine インターフェース（音声ライブラリを隠蔽）
```

- **UI** は副作用を持たず、描画とイベント通知のみ担当
- **UseCase** は `useReducer` + `useCallback` で状態を管理
- **Engine** は `SoundEngine` インターフェース経由で `react-native-sound` への依存を隔離

## プロジェクト構成

```
src/
  app/
    App.tsx                  # アプリエントリーポイント
  engines/sound/
    SoundEngine.ts           # 音声エンジンインターフェース
    RNSoundEngine.ts         # react-native-sound による実装
  features/piano/
    PianoScreen.tsx          # メイン画面
    pianoUseCase.ts          # ビジネスロジック（カスタムフック）
    pianoReducer.ts          # 状態管理 reducer
    pianoActions.ts          # Action 型定義
    pianoTypes.ts            # ドメイン型定義（Note, SoundType など）
    components/
      Keyboard.tsx           # 鍵盤全体コンポーネント
      Key.tsx                # 個別キーコンポーネント
scripts/
  generate_sounds.js         # WAV 音声ファイル生成スクリプト
spec/
  spec.md                    # 機能仕様書
  development.md             # 技術仕様書
```

## セットアップ

### 前提条件

- Node.js 18 以上
- Android Studio（Android SDK・Wear OS エミュレータ含む）
- Java 17

### インストール

```bash
npm install
```

### 音声ファイルの生成

WAV ファイルはリポジトリに含まれていません。以下のコマンドで生成してください。

```bash
npm run generate-sounds
```

`android/app/src/main/assets/sounds/` 配下に `toy/` と `piano/` の各音色ファイルが生成されます。

## 実行

### Wear OS エミュレータ / 実機

```bash
# Metro 開発サーバーを起動
npm start

# 別ターミナルで Android ビルド・インストール
npm run android
```

### 型チェック

```bash
npm run typecheck
```

## 音声仕様

`generate_sounds.js` が生成する WAV ファイルの仕様です。

| 項目 | Piano | Toy |
|------|-------|-----|
| 波形 | 正弦波 + 調和音 | ソフトスクエア波（1オクターブ高） |
| 減衰 | 指数減衰 | 高速減衰 |
| サンプルレート | 44,100 Hz | 44,100 Hz |
| 再生時間 | 0.7 秒 | 0.7 秒 |
| フォーマット | WAV 16-bit PCM mono | WAV 16-bit PCM mono |

## ライセンス

このリポジトリはポートフォリオ用途のサンプルプロジェクトです。
