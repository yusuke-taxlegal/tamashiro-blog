# 画像引き継ぎ｜講師依頼のすり合わせを、入力ページにした話

対象記事: `src/content/blog/lecture-request-hearing-page.md`
作成日: 2026-12-12

## 状態

説明の図（`diagram-`・`screen-`）は、HTMLで組んで Chromium で撮影し、設置済みです。道具は `docs/figures/lecture-request-hearing-page/`（`base.css`・図ごとのHTML・`shot.cjs`）。

キャラクターの挿絵2枚（ヒーロー1枚＋本文1枚）は**未設置**です。記事を書いたときに Codex CLI の画像生成が「workspace のクレジット切れ（out of credits）」で止まったため、引き継ぎにしました。記事にはヒーローの `heroImage` を書かず、2枚とも HTML コメントのプレースホルダーにしてあります。

## 使い方

ChatGPTで GPT Image 2 を選び（または Codex CLI の `generate_character_image.sh`）、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

正本シートの場所（Obsidian Vault側）:
`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`

設置したら、次の順で仕上げます。

1. ヒーロー：フロントマターに `heroImage: '../../assets/blog/lecture-request-hearing-page/hero-accounting-staff-tamashiro-yusuke-hearing-form.webp'` を足し、本文先頭のヒーロー用プレースホルダーのコメントを消す
2. 本文1枚：プレースホルダーのコメントを `![alt](…)` に置き換える（altは下記と同じ文）
3. frontmatter の直後に証跡コメントを足す（実際に添付した正本だけを書く）
   - `<!-- product-article-character-sheets: accounting-staff-character-sheet-v1.png, tamashiro-yusuke-character-sheet-v5.png, tl-four-character-style-master-v2.png -->`
   - `<!-- product-article-character-check: hero-and-body-verified -->`
4. `python3 ~/.agents/skills/tamashiro-product-article/scripts/check_product_article.py src/content/blog/lecture-request-hearing-page.md` でエラー0を確かめる
5. `npm run build` が通ることを確かめてからコミットする

### この記事固有の注意

- 入力ページは空の入力欄と丸いボタンだけにする。質問の文字・団体名・ロゴを描かせない
- 実在の会場や商工会議所を思わせるものを描かない
- 画面・紙には読める文字・数字・ロゴを描かせない（プロンプトにも書いてある）
- 比率は3:2のまま使い、切って合わせない

---

## 1. ヒーロー画像

- 保存先パス: `src/assets/blog/lecture-request-hearing-page/hero-accounting-staff-tamashiro-yusuke-hearing-form.webp`
- 用途: 記事のヒーロー画像（フロントマターの `heroImage`）
- alt文言: 記事本文には書かず、フロントマターの `heroImage` に指定する
- 添付する正本シート: `accounting-staff-character-sheet-v1.png`、`tamashiro-yusuke-character-sheet-v5.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`
- アスペクト比: 3:2（1536x1024）
- 完了: - [ ]

```text
Render the following characters together in one illustration. Use each attached individual character sheet as that character's identity and outfit reference, and tl-four-character-style-master-v2.png as the shared drawing-style reference. Keep each face, hair, outfit, palette, accessories and approximately 2.0-head chibi proportions identical to its sheet. Do not blend features or exchange clothing.

Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Scene/action: On the viewer-left, the accounting staff woman sits at her office desk holding a smartphone and calmly tapping answers on a simple form screen made of blank rounded input boxes and a big round send button. On the viewer-right, Tamashiro Yusuke stands at a small lectern-like table with a closed laptop and a stack of seminar handouts, looking toward her with a friendly smile. A few paper envelope icons float faintly behind them fading away, suggesting fewer back-and-forth emails.
Expression: staff: relaxed polite neutral smile; Tamashiro: friendly broad smile
Background: bright, simple meeting-room background in soft cream and olive tones
Screens, papers and devices show only simple shapes, icons and blank lines. No readable text, no letters, no numbers, no real logos, no real names. No photorealism, no photography, no realistic 3D.
Aspect ratio: 3:2
```

---

## 2. 本文の挿絵

- 保存先パス: `src/assets/blog/lecture-request-hearing-page/tamashiro-yusuke-plan-from-answers.webp`
- 用途: 本文の挿絵（プレースホルダーのある見出しの中）
- alt文言: 玉城祐輔が机のノートパソコンで、まとまりごとに並んだ答えを見ながら、ノートにセミナーの組み立てを書いている。頭の上に電球のマークがある
- 添付する正本シート: `tamashiro-yusuke-character-sheet-v5.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`
- アスペクト比: 3:2（1536x1024）
- 完了: - [ ]

```text
Render the following characters together in one illustration. Use each attached individual character sheet as that character's identity and outfit reference, and tl-four-character-style-master-v2.png as the shared drawing-style reference. Keep each face, hair, outfit, palette, accessories and approximately 2.0-head chibi proportions identical to its sheet. Do not blend features or exchange clothing.

Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Scene/action: Tamashiro Yusuke sits at a desk with a laptop showing one tidy page of answer cards arranged in groups, blank lines only. He holds a pen and a small notebook, writing seminar plan notes, with a light bulb icon above his head. A small projector screen behind him shows a blank slide with simple shapes.
Expression: focused and pleased, gentle smile
Background: quiet office in the afternoon, warm light, simple and uncluttered
Screens, papers and devices show only simple shapes, icons and blank lines. No readable text, no letters, no numbers, no real logos, no real names. No photorealism, no photography, no realistic 3D.
Aspect ratio: 3:2
```

---
