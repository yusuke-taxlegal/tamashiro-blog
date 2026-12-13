# 画像の引き継ぎ：来所やWebの相談を全員に残す（walk-in-inquiry-sharing）

- 状態：設置済み（2026-12-14 Gemini API の Nano Banana 2 で生成・正本と目視で照合）

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

Codex CLI の画像生成が利用枠切れで止まったため、挿絵2枚をこのファイルに引き継ぎます。図（diagram-・screen-）はすべて置いてあります。

正本シートの置き場：`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`

## 1. ヒーロー（記事の先頭）

- [x] 生成・確認・設置した

- 保存先：`src/assets/blog/walk-in-inquiry-sharing/hero-accounting-staff-rira-reception-share.webp`
- 用途：ヒーロー（記事の先頭）
- alt：受付カウンターで総務・経理担当者が受付を入力し、Rira🌸が事務所の全員に知らせを届けているイラスト（ヒーローは alt を書かない。場面の説明として使う）
- 添付する正本シート：`accounting-staff-character-sheet-v1.png`、`rira-character-sheet-v3.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`

生成プロンプト：

```text
Two characters appear. First character:
Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

Second character:
Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

All characters in one image keep one consistent outline weight, eye rendering and flat anime coloring. Do not blend facial features or exchange clothing between characters. No readable text, no letters, no numbers, no real company logos, no real personal information anywhere in the image. No photorealism, no photography, no realistic 3D.

Scene/action: At the front reception counter of a small, bright professional office, the accounting staff member (left) holds a smartphone and a paper intake sheet on a clipboard, having just entered a walk-in visitor's consultation. Rira (right) floats slightly beside her and gestures to a simple notification card shape that pops up, with small speech-bubble icons spreading to three tiny desk icons in the background, showing everyone in the office is informed at once. Cards and sheets show only abstract lines, no text.
Expression: accounting staff relieved and smiling; Rira gentle smile
Background: soft warm office interior with a counter, a small plant, light beige walls
Aspect ratio: 3:2
```

## 2. 本文「「誰が受けたか」が見えないと、抜け漏れが出る」

- [x] 生成・確認・設置した

- 保存先：`src/assets/blog/walk-in-inquiry-sharing/worried-business-owner-scattered-memos.webp`
- 用途：本文「「誰が受けたか」が見えないと、抜け漏れが出る」
- alt：悩める社長が、付箋とメモが散らばった机の前で頭をかき、どのお客様を誰が受けたのか分からず困っているイラスト（記事のプレースホルダーと同じ）
- 添付する正本シート：`worried-business-owner-character-sheet-v1.png`

生成プロンプト：

```text
One character appears:
Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

All characters in one image keep one consistent outline weight, eye rendering and flat anime coloring. Do not blend facial features or exchange clothing between characters. No readable text, no letters, no numbers, no real company logos, no real personal information anywhere in the image. No photorealism, no photography, no realistic 3D.

Scene/action: Inside a small office, the business owner stands confused, scratching his head, looking at a desk covered with scattered sticky notes and a crumpled memo. A thought bubble shows a simple silhouette of a visitor with a question mark, meaning he does not know who received that customer or what was discussed. Sticky notes have only scribbled lines, no text.
Expression: confused
Background: plain light office desk area, soft colors
Aspect ratio: 16:9 landscape (about 1672x941). Do not crop.
```

## 画像がそろった後の手順

1. 画像を `src/assets/blog/walk-in-inquiry-sharing/` に置く。
2. フロントマターに `heroImage: '../../assets/blog/walk-in-inquiry-sharing/hero-accounting-staff-rira-reception-share.webp'` を足す。
3. 本文の「画像プレースホルダー」のコメントを `![alt](../../assets/blog/walk-in-inquiry-sharing/<ファイル名>)` に置き換える。
4. 本文に正本シートの出どころのコメント（`<!-- product-article-character-sheets: ... -->`）と、目視で確かめたコメント（`<!-- product-article-character-check: hero-and-body-verified -->`）を足す。
5. `python3 ~/.agents/skills/tamashiro-product-article/scripts/check_product_article.py src/content/blog/walk-in-inquiry-sharing.md` でエラー0を確かめ、`npm run build` を通してからコミットする。
