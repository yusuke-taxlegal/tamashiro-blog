# 画像の引き継ぎ：受付から年休まで1つの画面へ（office-work-one-portal）

- 状態：設置済み（2026-12-14 Gemini API の Nano Banana 2 で生成・正本と目視で照合）

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

Codex CLI の画像生成が利用枠切れで止まったため、挿絵2枚をこのファイルに引き継ぎます。図（diagram-・screen-）はすべて置いてあります。

正本シートの置き場：`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`

## 1. ヒーロー（記事の先頭）

- [x] 生成・確認・設置した

- 保存先：`src/assets/blog/office-work-one-portal/hero-tamashiro-yusuke-accounting-staff-one-screen.webp`
- 用途：ヒーロー（記事の先頭）
- alt：玉城祐輔が大きな1つの画面を指さし、総務・経理担当者が受付・案件・予定が1か所に並んだ画面を見てうなずいているイラスト（ヒーローは alt を書かない。場面の説明として使う）
- 添付する正本シート：`tamashiro-yusuke-character-sheet-v5.png`、`accounting-staff-character-sheet-v1.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`

生成プロンプト：

```text
Two characters appear. First character:
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference, and tl-four-character-style-master-v2.png as the shared drawing-style reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Second character:
Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

All characters in one image keep one consistent outline weight, eye rendering and flat anime coloring. Do not blend facial features or exchange clothing between characters. No readable text, no letters, no numbers, no real company logos, no real personal information anywhere in the image. No photorealism, no photography, no realistic 3D.

Scene/action: In a small professional office, Tamashiro Yusuke (left) stands beside one large monitor and points at it, while the accounting staff member (right) sits at the desk using the computer. The monitor shows a single clean screen divided into a top row of several simple tab shapes and tidy panels with a calendar grid, a list, and cards, all abstract with no text. Several separate old windows and paper sheets fade away behind them, showing that many tools came together into one screen.
Expression/pose: Tamashiro friendly explaining pose with broad smile; accounting staff relieved smile
Background: bright office with soft light colors
Aspect ratio: 3:2
```

## 2. 本文「道具が増えるほど、見る場所が増える」

- [x] 生成・確認・設置した

- 保存先：`src/assets/blog/office-work-one-portal/worried-business-owner-scattered-tools.webp`
- 用途：本文「道具が増えるほど、見る場所が増える」
- alt：悩める社長が、パソコンの画面にいくつも開いた窓や表計算のシートに囲まれ、どれを見ればいいか分からず困っているイラスト（記事のプレースホルダーと同じ）
- 添付する正本シート：`worried-business-owner-character-sheet-v1.png`

生成プロンプト：

```text
One character appears:
Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

All characters in one image keep one consistent outline weight, eye rendering and flat anime coloring. Do not blend facial features or exchange clothing between characters. No readable text, no letters, no numbers, no real company logos, no real personal information anywhere in the image. No photorealism, no photography, no realistic 3D.

Scene/action: The business owner sits at an office desk, overwhelmed, surrounded by many floating computer windows, several spreadsheet-like grids that do not match each other, a separate calendar window, and a small attendance clock card, all overlapping in a messy way. He holds his head in both hands. All windows show only abstract lines and boxes, no text.
Expression: stressed
Background: plain office, soft muted colors
Aspect ratio: 16:9 landscape (about 1672x941). Do not crop.
```

## 画像がそろった後の手順

1. 画像を `src/assets/blog/office-work-one-portal/` に置く。
2. フロントマターに `heroImage: '../../assets/blog/office-work-one-portal/hero-tamashiro-yusuke-accounting-staff-one-screen.webp'` を足す。
3. 本文の「画像プレースホルダー」のコメントを `![alt](../../assets/blog/office-work-one-portal/<ファイル名>)` に置き換える。
4. 本文に正本シートの出どころのコメント（`<!-- product-article-character-sheets: ... -->`）と、目視で確かめたコメント（`<!-- product-article-character-check: hero-and-body-verified -->`）を足す。
5. `python3 ~/.agents/skills/tamashiro-product-article/scripts/check_product_article.py src/content/blog/office-work-one-portal.md` でエラー0を確かめ、`npm run build` を通してからコミットする。
