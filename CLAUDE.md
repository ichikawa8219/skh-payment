# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

SKH各種決済 — クレジットカード決済リンクを顧客に提供するためのWebアプリケーション。顧客が名前・LINE名を入力し、金額・カードブランド（Visa/Master or JCB/AMEX）を選択すると、J-Paymentの決済フォームへリダイレクトされる。管理者は管理画面からサービス・決済リンク・顧客を管理できる。

## 開発コマンド

```bash
npm run dev      # 開発サーバー起動（Next.js）
npm run build    # プロダクションビルド
npm run lint     # ESLint実行
npm run start    # プロダクションサーバー起動
```

## 技術スタック

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/postcss`経由、`tailwind.config`ファイルなし — `globals.css`の`@theme`で設定)
- **Supabase** (PostgreSQL + Auth + RLS)
  - ブラウザ用: `@supabase/ssr` の `createBrowserClient` (`src/lib/supabase/client.ts`)
  - サーバー用: `@supabase/ssr` の `createServerClient` (`src/lib/supabase/server.ts`)
  - RLSバイパス用: `createServiceClient()` — `SUPABASE_SERVICE_ROLE_KEY`使用（公開APIルートの`POST /api/payment-log`で使用）

## アーキテクチャ

### 2つの領域

1. **公開決済ページ** (`/payment/[slug]`) — Server Componentでサービス情報を取得し、Client Component (`PaymentPageClient`) でフォームを表示。認証不要。
2. **管理画面** (`/admin/*`) — Supabase Authによる認証必須。`src/middleware.ts`で`/admin/login`以外の`/admin/*`へのアクセスを認証チェック。

### API Routes (`src/app/api/`)

| エンドポイント | メソッド | 認証 | 用途 |
|---|---|---|---|
| `/api/payment-log` | POST | なし（service role使用） | 顧客登録＋決済ログ記録 |
| `/api/dashboard` | GET | 必須 | ダッシュボード統計 |
| `/api/services` | GET/POST/PATCH/DELETE | 必須 | サービスCRUD |
| `/api/payment-links` | POST/PATCH/DELETE | 必須 | 決済リンクCRUD |
| `/api/customers` | GET/PATCH | 必須 | 顧客検索・更新 |

管理系APIは`requireAuth()`ヘルパーで認証チェックするパターンを使用。

### データベース

スキーマ定義: `supabase/schema.sql`、初期データ: `supabase/seed.sql`

4テーブル: `services` → `payment_links`（1:N）、`customers` → `payment_logs`（1:N）、`services` → `payment_logs`（1:N）

`card_brand`はenum的チェック制約: `'visa_master'` | `'jcb_amex'`

### デザインシステム

- カスタムカラー: `navy-*`（背景系）、`gold-*`（アクセント）— `src/app/globals.css`の`@theme`で定義
- 共通UIコンポーネント: `src/components/ui/` (Card, Button, Input)
- パスエイリアス: `@/*` → `./src/*`

## 環境変数

`.env.local.example`参照。必要な変数:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`（サーバーサイドのみ、RLSバイパス用）
