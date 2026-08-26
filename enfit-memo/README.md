# EN:FIT MEMO

EN:FIT 会員向けトレーニングメモ（UIフェーズ）。
トレーナーがつけたセッション記録と、会員自身の自主トレ記録を **1本のタイムライン** にまとめ、
**写真の前後比較** で変化を見せる。

## 開発

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## 技術スタック

- Next.js (App Router) / React / TypeScript
- shadcn/ui（`src/components/ui`）+ Tailwind CSS v4
- デプロイ想定: Vercel

## 画面構成（3〜4ペイン）

| ペイン | 中身 | ファイル |
|---|---|---|
| ① 今月の稼働 | 回数・連続週・プログラム残日数・次回予約 | `src/components/enfit/month-summary.tsx` |
| ② ビフォーアフター | 写真のドラッグ比較 / 並べて表示 | `src/components/enfit/before-after.tsx` |
| ③ タイムライン | EN:FIT / 自主トレ をバッジで区別して混在 | `src/components/enfit/timeline.tsx` |
| ④ 記録する | 種目を選んで重量・回数を入力 | `src/components/enfit/record-form.tsx` |

スマホは縦に①→②→③、記録は下部ボタンからシートで。
PC は①②／③／④の3カラムに展開（同一コンポーネントのレスポンシブ）。

## 色のルール

- **オレンジ（brand）** = EN:FIT 由来のもの（セッション記録・主要アクション・推奨種目）
- **グレー** = 自分でやった分・地の情報
- それ以外の色は使わない

## 現フェーズの制約

データ保存・認証・hacomono / LINE 連携は次フェーズ。
いまは `src/data/mock.ts` のダミーデータを画面内 state で動かしている。
記録した内容はリロードで消える（意図した挙動）。
