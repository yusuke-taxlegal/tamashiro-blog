# 画像引き継ぎ｜新しい仕組みを、ひな形から作る

- 状態：設置済み（2026-12-13 Codex CLI で生成・正本と目視で照合）

対象記事: `src/content/blog/app-template-fast-start.md`
作成日: 2026-12-12

## 状態

説明の図（`diagram-`・`screen-`）は、HTMLで組んで Chromium で撮影し、設置済みです。道具は `docs/figures/app-template-fast-start/`（`base.css`・図ごとのHTML・`shot.cjs`）。

キャラクターの挿絵2枚（ヒーロー1枚＋本文1枚）は**未設置**です。記事を書いたときに Codex CLI の画像生成が「workspace のクレジット切れ（out of credits）」で止まったため、引き継ぎにしました。記事にはヒーローの `heroImage` を書かず、2枚とも HTML コメントのプレースホルダーにしてあります。

## 使い方

ChatGPTで GPT Image 2 を選び（または Codex CLI の `generate_character_image.sh`）、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

正本シートの場所（Obsidian Vault側）:
`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`

設置したら、次の順で仕上げます。

1. ヒーロー：フロントマターに `heroImage: '../../assets/blog/app-template-fast-start/hero-riku-tamashiro-yusuke-template-copies.webp'` を足し、本文先頭のヒーロー用プレースホルダーのコメントを消す
2. 本文1枚：プレースホルダーのコメントを `![alt](…)` に置き換える（altは下記と同じ文）
3. frontmatter の直後に証跡コメントを足す（実際に添付した正本だけを書く）
   - `<!-- product-article-character-sheets: riku-character-sheet-v3.png, tamashiro-yusuke-character-sheet-v5.png, tl-four-character-style-master-v2.png, worried-business-owner-character-sheet-v1.png -->`
   - `<!-- product-article-character-check: hero-and-body-verified -->`
4. `python3 ~/.agents/skills/tamashiro-product-article/scripts/check_product_article.py src/content/blog/app-template-fast-start.md` でエラー0を確かめる
5. `npm run build` が通ることを確かめてからコミットする

### この記事固有の注意

- アプリの窓はアイコンだけにする。実在のサービスのロゴ・画面・ドメインを描かせない
- 鍵・盾・データベースは単純な記号として描く
- 画面・紙には読める文字・数字・ロゴを描かせない（プロンプトにも書いてある）
- 比率は3:2のまま使い、切って合わせない

---

## 1. ヒーロー画像

- 保存先パス: `src/assets/blog/app-template-fast-start/hero-riku-tamashiro-yusuke-template-copies.webp`
- 用途: 記事のヒーロー画像（フロントマターの `heroImage`）
- alt文言: 記事本文には書かず、フロントマターの `heroImage` に指定する
- 添付する正本シート: `riku-character-sheet-v3.png`、`tamashiro-yusuke-character-sheet-v5.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`
- アスペクト比: 3:2（1536x1024）
- 完了: - [x]

```text
Render the following characters together in one illustration. Use each attached individual character sheet as that character's identity and outfit reference, and tl-four-character-style-master-v2.png as the shared drawing-style reference. Keep each face, hair, outfit, palette, accessories and approximately 2.0-head chibi proportions identical to its sheet. Do not blend features or exchange clothing.

Use the attached riku-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Riku: an approximately 2.0-head-tall cute-pop Japanese chibi male field agent. His oversized head occupies about half his total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve his tousled deep navy-black short hair, one distinct upward forelock at the top, small outward side tufts, large deep plum eyes, peach cheeks, simple thick brows, and confident friendly smile. The slim silver-blue earpiece must always remain on the viewer-right ear area. Preserve the open dark-navy zip hoodie, white drawstrings, mustard-yellow crew-neck T-shirt, dark slate-blue short trousers, and clean white low-top sneakers with one small mustard accent. No long legs, tall or slim proportions, child identity, flowers, hair accessory, costume variant, logo, watermark, photorealism, or 3D.

Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Scene/action: Riku sits at a laptop on the viewer-left, typing, while above the laptop a large glowing blueprint box (a simple box icon with a house-shaped foundation outline) is being copied into three smaller app window icons floating to the right, each window identical in frame but with a different simple pictogram (a video play icon, a clipboard icon, a calendar icon). Tamashiro Yusuke stands on the viewer-right pointing at the copies with an open palm, explaining.
Expression: Riku: confident smile, focused; Tamashiro: friendly broad smile
Background: clean bright workspace, soft olive and cream background, simple shapes
Screens, papers and devices show only simple shapes, icons and blank lines. No readable text, no letters, no numbers, no real logos, no real names. No photorealism, no photography, no realistic 3D.
Aspect ratio: 3:2
```

---

## 2. 本文の挿絵

- 保存先パス: `src/assets/blog/app-template-fast-start/tamashiro-yusuke-worried-business-owner-foundation-blocks.webp`
- 用途: 本文の挿絵（プレースホルダーのある見出しの中）
- alt文言: 玉城祐輔が、鍵・盾・データのマークが付いた土台のブロックの上に、画面のマークの付いた新しいブロックを載せている。悩める社長があごに手を当てて、うなずきながら見ている
- 添付する正本シート: `tamashiro-yusuke-character-sheet-v5.png`、`worried-business-owner-character-sheet-v1.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`
- アスペクト比: 3:2（1536x1024）
- 完了: - [x]

```text
Render the following characters together in one illustration. Use each attached individual character sheet as that character's identity and outfit reference, and tl-four-character-style-master-v2.png as the shared drawing-style reference. Keep each face, hair, outfit, palette, accessories and approximately 2.0-head chibi proportions identical to its sheet. Do not blend features or exchange clothing.

Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

Scene/action: Tamashiro Yusuke stands on the viewer-left next to a stack of large building blocks shaped like a small foundation: the bottom block has a key icon, the next a shield icon, the next a database cylinder icon, and an empty space on top for a new block. He is placing a new block with a simple screen pictogram on top. The worried business owner on the viewer-right watches with his hand on his chin, nodding.
Expression: Tamashiro: friendly broad smile; owner: thinking, then convinced
Background: simple light background with a soft floor shadow, warm beige and olive tones
Screens, papers and devices show only simple shapes, icons and blank lines. No readable text, no letters, no numbers, no real logos, no real names. No photorealism, no photography, no realistic 3D.
Aspect ratio: 3:2
```

---
