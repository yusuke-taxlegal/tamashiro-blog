# 事例ブログ56本の下書き（2026-12-12）

企画一覧（Claude Doc「AI業務改善の事例ブログ 企画一覧」）の57件を、56本の記事にした。1-A1（代表メールとFAX）と1-A2（グループの連絡）は、比べる1本（shared-inbox-mail-fax-chat）にまとめた。

## 決めたこと（玉城さんの答え）

- 名前：宜野湾JCは実名、ほかの事務所・団体・お客様は伏せる
- 数字：効果の数字の文は最初から書かない（【 】の空欄も置かない）
- 下書き10本（tl-ai-academy 06_cases）：事実を確かめる材料にだけ使う

## いまの状態

- ブランチ claude/case-articles に、記事ごとに1コミット。main には入れていない（公開は記事ごとに玉城さんの OK を待つ）
- pubDate はすべて 2026-12-12。公開するときに、その日へ直す
- npm run build は通る（106ページ）。check:affiliate も問題なし
- キャラクター挿絵は morning-brief-ready の2枚だけ。ほかは Codex の画像生成の利用枠が切れたため、docs/image-handoff/<slug>.md に引き継いだ
- 点検スクリプトのエラーは、挿絵が無いことから出る3〜4件だけ（heroImage・正本の証跡・目視の証跡・本文の挿絵）

## 挿絵がそろったあと

1. docs/image-handoff/<slug>.md のプロンプトと正本シートで生成し、目で正本と見比べる（ysk-sashie-shiage）
2. heroImage を足し、本文のプレースホルダーを画像の行に置き換え、証跡のコメントを足す
3. check_product_article.py と npm run build を通す

## 全体の点検で直したこと

- チェックの意味の「印」を、本文・alt・引き継ぎ・図2枚（paper-circular-digital-read-check）から外した
