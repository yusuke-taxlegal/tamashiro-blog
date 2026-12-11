# 画像引き継ぎ｜家の契約や期限を台帳1つにまとめる

対象記事: `src/content/blog/household-contracts-ledger.md`
作成日: 2026-12-12

## 状態

図・画面の見本（`diagram-*`・`screen-*`）は HTML で組んで撮影し、設置済みです。道具は `docs/figures/household-contracts-ledger/`。

キャラクターの挿絵2枚（ヒーロー1枚＋本文1枚）は**未生成**です。2026-12-12 に Codex CLI で生成しようとしましたが、ChatGPT の利用枠切れ（out of credits）で1枚も作れませんでした。記事の該当箇所は HTML コメントのプレースホルダーにしてあり、`heroImage` はフロントマターから外してあります。

## 使い方

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

PC の Codex CLI で作るときは、`tamashiro-product-article` の `scripts/generate_character_image.sh` に、下の正本シートを `-s` で渡し、`-z 1536x1024`（16:9 の本文挿絵は `-z 1672x941`）で生成します。

正本シートの場所: `00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`

設置したら、次の順で仕上げます。

1. ヒーロー：フロントマターに `heroImage` を足し、本文先頭のヒーロー用プレースホルダーのコメントを消す
2. 本文の挿絵：プレースホルダーのコメントを `![alt](…)` に置き換える（alt は下記と同じ文）
3. フロントマターの直後に証跡コメントを足す（実際に添付した正本だけを書く）
   - `<!-- product-article-character-sheets: tamashiro-yusuke-character-sheet-v5.png, tl-four-character-style-master-v2.png, tamashiro-yusuke-business-casual-character-sheet-v3.png, rira-character-sheet-v3.png -->`
   - `<!-- product-article-character-check: hero-and-body-verified -->`
4. `python3 ~/.agents/skills/tamashiro-product-article/scripts/check_product_article.py src/content/blog/household-contracts-ledger.md` のエラーが0件になり、`npm run build` が通ることを確かめてからコミットする

### この記事固有の注意

- 絵の中に読める文字・ロゴ・実在の画面を描かせない
- 玉城祐輔の靴は黒い紐付き革靴。Rira🌸 の花（視聴者から見て右に2つ・左に小さく1つ）とイヤーピース（視聴者から見て右）を確かめる
- 家族・子ども・家の中の写真を描かせない（家族の情報を出さない記事のため）

---

## 1. ヒーロー画像

- 保存先パス: `src/assets/blog/household-contracts-ledger/hero-tamashiro-yusuke-rira-home-ledger.webp`
- 用途: 記事のヒーロー画像（フロントマターの heroImage）
- alt: （ヒーローは alt 不要）
- 添付する正本シート: tamashiro-yusuke-character-sheet-v5.png、tl-four-character-style-master-v2.png（2026-09-19_style-unified/）、tamashiro-yusuke-business-casual-character-sheet-v3.png、rira-character-sheet-v3.png
- [ ] 生成した
- [ ] 正本と見比べた
- [ ] WebP にして設置した

```text
Use tamashiro-yusuke-character-sheet-v5.png and tl-four-character-style-master-v2.png as the current identity and style references. Use the old tamashiro-yusuke-business-casual-character-sheet-v3.png ONLY for the casual clothing design, overriding its brown shoes with BLACK lace-up leather shoes. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference. Preserve the open deep-navy two-button blazer, plain white crew-neck T-shirt, matching short deep-navy trousers, and masculine black lace-up Derby shoes. Every visible full-body pose, including seated poses, must use the same compact proportions and masculine lace-up shoes. No long legs, tall or slim proportions, child identity, pumps, ballet flats, high heels, sneakers, tie, dress-shirt collar, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Scene/action: A cozy living room table. On the viewer-left side, a messy pile of envelopes and papers. Tamashiro Yusuke (casual outfit, viewer-left) moves the papers aside and looks at an open laptop showing one tidy list with a few rows marked by small yellow, red and gray squares, without readable text. Rira (viewer-right) stands beside the laptop, pointing at the top yellow row with a gentle smile. A small car icon, a house icon and a shield icon float softly above the list.
Expression/pose: Tamashiro relieved smile; Rira gentle smile, explaining.
Background: warm simple living room, soft evening light, uncluttered. No family members, no photos of people, no text.
Aspect ratio: 3:2
```

## 2. 本文の挿絵

- 保存先パス: `src/assets/blog/household-contracts-ledger/tamashiro-yusuke-car-five-minute-check.webp`
- 用途: 本文「車の点検は、ガソリンスタンドで5分」
- alt: `ガソリンスタンドで、ビジネスカジュアルの玉城祐輔が車の横に立ち、スマホの点検の画面を押しているイラスト`
- 添付する正本シート: tamashiro-yusuke-character-sheet-v5.png、tl-four-character-style-master-v2.png（2026-09-19_style-unified/）、tamashiro-yusuke-business-casual-character-sheet-v3.png
- [ ] 生成した
- [ ] 正本と見比べた
- [ ] WebP にして設置した

```text
Use tamashiro-yusuke-character-sheet-v5.png and tl-four-character-style-master-v2.png as the current identity and style references. Use the old tamashiro-yusuke-business-casual-character-sheet-v3.png ONLY for the casual clothing design, overriding its brown shoes with BLACK lace-up leather shoes. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference. Preserve the open deep-navy two-button blazer, plain white crew-neck T-shirt, matching short deep-navy trousers, and masculine black lace-up Derby shoes. Every visible full-body pose, including seated poses, must use the same compact proportions and masculine lace-up shoes. No long legs, tall or slim proportions, child identity, pumps, ballet flats, high heels, sneakers, tie, dress-shirt collar, lapel pin, logo, watermark, photorealism, or 3D.

Scene/action: At a bright, simple gas station. Tamashiro Yusuke (casual outfit) stands next to a small generic compact car (no brand logo, no license plate text) and taps a smartphone showing four big round buttons with simple icons (tire, oil drop, light bulb, check mark). A fuel nozzle is attached to the car.
Expression/pose: cheerful, quick and easy.
Background: simple gas station canopy, clear sky, uncluttered. No readable text or brand names.
Aspect ratio: 16:9
```
