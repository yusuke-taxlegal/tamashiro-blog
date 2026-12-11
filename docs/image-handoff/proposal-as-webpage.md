# 画像引き継ぎ｜提案書はWebページで渡す

対象記事: `src/content/blog/proposal-as-webpage.md`
作成日: 2026-12-12

## 状態

説明の図（`diagram-`・`screen-`）は、HTMLで組んで Chromium で撮影し、設置済みです。道具は `docs/figures/proposal-as-webpage/`（`base.css`・図ごとのHTML・`shot.cjs`）。

キャラクターの挿絵2枚（ヒーロー1枚＋本文1枚）は**未設置**です。記事を書いたときに Codex CLI の画像生成が「workspace のクレジット切れ（out of credits）」で止まったため、引き継ぎにしました。記事にはヒーローの `heroImage` を書かず、2枚とも HTML コメントのプレースホルダーにしてあります。

## 使い方

ChatGPTで GPT Image 2 を選び（または Codex CLI の `generate_character_image.sh`）、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

正本シートの場所（Obsidian Vault側）:
`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`

設置したら、次の順で仕上げます。

1. ヒーロー：フロントマターに `heroImage: '../../assets/blog/proposal-as-webpage/hero-tamashiro-yusuke-worried-business-owner-proposal-page.webp'` を足し、本文先頭のヒーロー用プレースホルダーのコメントを消す
2. 本文1枚：プレースホルダーのコメントを `![alt](…)` に置き換える（altは下記と同じ文）
3. frontmatter の直後に証跡コメントを足す（実際に添付した正本だけを書く）
   - `<!-- product-article-character-sheets: tamashiro-yusuke-character-sheet-v5.png, worried-business-owner-character-sheet-v1.png, tl-four-character-style-master-v2.png -->`
   - `<!-- product-article-character-check: hero-and-body-verified -->`
4. `python3 ~/.agents/skills/tamashiro-product-article/scripts/check_product_article.py src/content/blog/proposal-as-webpage.md` でエラー0を確かめる
5. `npm run build` が通ることを確かめてからコミットする

### この記事固有の注意

- スマホのページは帯・丸・線の形だけにする。金額や会社名などの文字を描かせない
- 紙の書類にも読める文字を入れない
- 画面・紙には読める文字・数字・ロゴを描かせない（プロンプトにも書いてある）
- 比率は3:2のまま使い、切って合わせない

---

## 1. ヒーロー画像

- 保存先パス: `src/assets/blog/proposal-as-webpage/hero-tamashiro-yusuke-worried-business-owner-proposal-page.webp`
- 用途: 記事のヒーロー画像（フロントマターの `heroImage`）
- alt文言: 記事本文には書かず、フロントマターの `heroImage` に指定する
- 添付する正本シート: `tamashiro-yusuke-character-sheet-v5.png`、`worried-business-owner-character-sheet-v1.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`
- アスペクト比: 3:2（1536x1024）
- 完了: - [ ]

```text
Render the following characters together in one illustration. Use each attached individual character sheet as that character's identity and outfit reference, and tl-four-character-style-master-v2.png as the shared drawing-style reference. Keep each face, hair, outfit, palette, accessories and approximately 2.0-head chibi proportions identical to its sheet. Do not blend features or exchange clothing.

Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

Scene/action: Tamashiro Yusuke on the viewer-left holds out a smartphone toward the worried business owner on the viewer-right. The phone screen shows a simple web page with a header band, a short timeline of three circles connected by a line, and a round button. The business owner leans in and looks at it with interest, holding a paper document in his other hand that he is setting aside onto a table.
Expression: Tamashiro: friendly broad smile; owner: relieved and interested
Background: small workshop office with a wooden table and shelves, warm beige and olive tones, simple shapes
Screens, papers and devices show only simple shapes, icons and blank lines. No readable text, no letters, no numbers, no real logos, no real names. No photorealism, no photography, no realistic 3D.
Aspect ratio: 3:2
```

---

## 2. 本文の挿絵

- 保存先パス: `src/assets/blog/proposal-as-webpage/worried-business-owner-phone-proposal.webp`
- 用途: 本文の挿絵（プレースホルダーのある見出しの中）
- alt文言: 悩める社長が作業場でスマホを片手に持ち、カレンダーのマークやチェックの並んだWebページを親指でスクロールしている。壁のカレンダーに丸が付いている
- 添付する正本シート: `worried-business-owner-character-sheet-v1.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`
- アスペクト比: 3:2（1536x1024）
- 完了: - [ ]

```text
Render the following characters together in one illustration. Use each attached individual character sheet as that character's identity and outfit reference, and tl-four-character-style-master-v2.png as the shared drawing-style reference. Keep each face, hair, outfit, palette, accessories and approximately 2.0-head chibi proportions identical to its sheet. Do not blend features or exchange clothing.

Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

Scene/action: The worried business owner stands in his small workshop holding a smartphone in one hand and scrolling a simple web page with his thumb. The page shows stacked sections: a schedule card with calendar icon, a checklist card, and a round button. A tiny calendar on the wall behind him has one date circled.
Expression: relieved, calm smile
Background: small workshop with a workbench and tools on the wall, warm daylight, simple shapes
Screens, papers and devices show only simple shapes, icons and blank lines. No readable text, no letters, no numbers, no real logos, no real names. No photorealism, no photography, no realistic 3D.
Aspect ratio: 3:2
```

---
