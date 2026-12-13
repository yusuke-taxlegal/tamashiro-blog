# 画像の引き継ぎ：「〇〇を図解して」で、初めての人に分かる資料ができる

- 状態：設置済み（2026-12-14 Gemini API の Nano Banana 2 で生成・正本と目視で照合）

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

PC の Claude Code なら「イラスト含め、仕上げたい」と言えば、`ysk-sashie-shiage` スキルで Codex CLI から作れます（2026年12月12日は Codex の利用枠が切れていて作れませんでした）。

正本シートの場所：`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`（画風見本は `2026-09-19_style-unified/tl-four-character-style-master-v2.png`）

## 1. ヒーロー（フロントマターの heroImage）

- [x] 生成・目視確認・設置
- 保存先：`src/assets/blog/visual-explainer-for-beginners/hero-tamashiro-yusuke-worried-business-owner-explainer.webp`
- alt：玉城祐輔が図解のボードを指さして説明し、悩める社長があごに手を当てて納得しているイラスト
- 添付する正本シート：tamashiro-yusuke-character-sheet-v5.png、worried-business-owner-character-sheet-v1.png、tl-four-character-style-master-v2.png
- 大きさ：1536x1024（3:2）。切って比率を変えない

プロンプト：

```text
Use the attached individual character sheets as the canonical identity and outfit references, and tl-four-character-style-master-v2.png as the shared drawing-style reference. Keep each face, hair silhouette, outfit, palette, accessories and body proportions identical to the corresponding sheet. Do not blend facial features or exchange clothing. Use one consistent outline weight, eye rendering, lighting and shadow softness for both characters.
Draw the exact same Tamashiro Yusuke (from tamashiro-yusuke-character-sheet-v5.png): a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.
Draw the exact same worried business owner (from worried-business-owner-character-sheet-v1.png): an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.
Scene/action: Tamashiro stands beside a large easel board that shows a friendly illustrated explainer: a few rounded cards with simple icons connected by arrows, a step flow and a small comparison of two boxes. He points at the board. The worried business owner stands in front of it with a hand on his chin, and a small lightbulb icon pops above his head as he understands.
Expression: Tamashiro friendly explaining smile; owner surprised then relieved
Background: small meeting room with a window, soft olive and cream tones. Absolutely no readable text, letters, numbers, Japanese characters, logos or UI labels anywhere in the image; screens and papers show only simple abstract shapes, icons and blank lines.
Aspect ratio: 3:2
```

## 2. 本文「変わったこと」

- [x] 生成・目視確認・設置
- 保存先：`src/assets/blog/visual-explainer-for-beginners/accounting-staff-reading-explainer.webp`
- alt：総務・経理担当者が机でスマホを持ち、カードとアイコンが並んだ縦長の図解のページを読んでほっとしているイラスト。横には分厚い紙の資料が置いてある
- 添付する正本シート：accounting-staff-character-sheet-v1.png、tl-four-character-style-master-v2.png
- 大きさ：1536x1024（3:2）。切って比率を変えない

プロンプト：

```text
Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference, and tl-four-character-style-master-v2.png as the shared drawing-style reference.
Draw the exact same accounting staff member (from accounting-staff-character-sheet-v1.png): an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.
Scene/action: The accounting staff member sits at her office desk holding a smartphone and scrolling a vertical illustrated explainer page with colorful rounded cards and simple icons. Beside her lie a thick printed document with dense blank lines and a highlighter she no longer needs. She looks relieved because the page is easy to follow.
Expression: relieved
Background: tidy back-office desk with folders and a mug, soft blue and cream tones. Absolutely no readable text, letters, numbers, Japanese characters, logos or UI labels anywhere in the image; screens and papers show only simple abstract shapes, icons and blank lines.
Aspect ratio: 3:2
```

## 画像がそろった後の手順

1. 画像を `src/assets/blog/visual-explainer-for-beginners/` に置く
2. フロントマターに `heroImage: '../../assets/blog/visual-explainer-for-beginners/hero-tamashiro-yusuke-worried-business-owner-explainer.webp'` を足し、冒頭のヒーローのプレースホルダーのコメントを消す
3. 本文のプレースホルダーのコメントを `![alt](../../assets/blog/visual-explainer-for-beginners/accounting-staff-reading-explainer.webp)` に置き換える
4. 本文の最初に証跡コメントを足す：`<!-- product-article-character-sheets: (使った正本シート) -->` と `<!-- product-article-character-check: hero-and-body-verified -->`
5. `check_product_article.py` でエラー0を確かめ、`npm run build` を通す
