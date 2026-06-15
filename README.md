# Skytel SMS - Bulk SMS Sender

マーケティング担当者向けのNext.jsアプリケーション。Excelファイルからデータを読み込んで、Skytel SMS APIを使用して大量のSMSメッセージを送信します。

## 機能

- 📁 Excel ファイルのアップロード（ドラッグ&ドロップ対応）
- � サンプルテンプレートのダウンロード
- �🗂️ スマートな列マッピング（電話番号とメッセージの列を指定）
- 📊 送信前のデータプレビュー
- 📱 Skytel SMS API との統合
- 🌍 日本語（モンゴル語）対応
- 💬 リアルタイムステータストラッキング
- 🎨 Tailwind CSS を使用したモダンUI
- ⚡ Next.js 14 と React 18
- 🔧 TypeScript で型安全性を確保
- 🌐 サーバーサイドでファイル処理

## 主な機能

### 1. Excel ファイル解析

- XLSX、XLS、CSV ファイルをサポート
- 自動的にデータを読み込んで表示

### 2. 列のマッピング

- 電話番号の列を選択
- メッセージの列を選択
- データ検証と自動フィルタリング

### 3. データプレビュー

- 送信前にすべてのデータを確認
- 行番号、電話番号、メッセージを表示
- ステータス表示

### 4. Bulk SMS 送信

- Skytel SMSGW API との統合
- 複数のメッセージを送信
- リアルタイムステータス更新
- 日本語テキストとラテン文字の両方をサポート

## 使用開始

### 前提条件

- Node.js 18+
- npm または yarn
- Skytel SMS アカウント（ID と password）

### インストール

1. リポジトリをクローン
2. 依存関係をインストール：

```bash
npm install
```

### 開発

開発サーバーを実行：

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開く

### プロダクションビルド

アプリケーションをビルド：

```bash
npm run build
```

プロダクションサーバーを起動：

```bash
npm start
```

## プロジェクト構造

```
skytel-sms/
├── app/
│   ├── api/
│   │   ├── parse/
│   │   │   └── route.ts          # Excel 解析エンドポイント
│   │   └── send-sms/
│   │       └── route.ts          # SMS 送信エンドポイント
│   ├── components/
│   │   ├── SmsForm.tsx           # SMS フォームコンポーネント
│   │   └── SmsPreview.tsx        # プレビューコンポーネント
│   ├── types/
│   │   └── index.ts              # TypeScript 型定義
│   ├── globals.css               # グローバルスタイル
│   ├── layout.tsx                # ルートレイアウト
│   └── page.tsx                  # ホームページ
├── public/                        # 静的ファイル
├── package.json                  # 依存関係
├── tsconfig.json                 # TypeScript 設定
├── tailwind.config.ts            # Tailwind CSS 設定
└── next.config.js                # Next.js 設定
```

## 使用方法

### 1. ファイルアップロード

- Excel ファイル（.xlsx, .xls, .csv）をアップロード
- または、ドラッグ&ドロップしてアップロード

### 2. 列のマッピング

- 電話番号の列を選択
- メッセージの列を選択
- 「列を選択」ボタンをクリック

### 3. データプレビュー

- 送信するデータを確認
- 必要に応じてファイルを再度アップロード

### 4. SMS 送信設定

- SMS 送信者 ID（デフォルト：135511）
- SMSGW ID（デフォルト：1000718）
- これらは Skytel アカウント設定から変更可能

### 5. 送信

- 「SMS 送信」ボタンをクリック
- リアルタイムでステータスを確認
- 完了後、結果を確認

## API エンドポイント

### POST `/api/parse`

Excel ファイルをパース

```
Content-Type: multipart/form-data
file: (binary)
```

**レスポンス:**

```json
{
  "headers": ["Column1", "Column2"],
  "rows": [["value1", "value2"]],
  "total": 1
}
```

### POST `/api/send-sms`

SMS を送信

**リクエスト:**

```json
{
  "phoneNumber": "80123456",
  "message": "Your message",
  "senderId": "135511",
  "smsgwId": "1000718"
}
```

**レスポンス:**

```json
{
  "success": true,
  "message": "SMS successfully sent",
  "response": "OK"
}
```

## エラーコード

Skytel SMS のエラーコード：

- `ERROR: 101` - パラメータ不足
- `ERROR: 102` - 無効な送信者電話番号
- `ERROR: 103` - 無効な受信者電話番号
- `ERROR: 201` - 無効なパラメータ
- `ERROR: 202` - 認証失敗（IP アドレスまたは ID が正しくない）
- `ERROR: 203` - アカウント無効
- `ERROR: 206` - 他のキャリアへの送信権限なし
- `ERROR: 207` - 送信者パラメータの変更は許可されていません

## 技術スタック

- **Next.js 14** - React フレームワーク
- **TypeScript** - 型安全性
- **Tailwind CSS** - スタイリング
- **XLSX** - Excel ファイル解析
- **React 18** - UI フレームワーク

## ライセンス

MIT
