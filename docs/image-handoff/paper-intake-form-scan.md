# 画像の引き継ぎ：紙の受付表をスキャンするだけで台帳へ（paper-intake-form-scan）

- 状態：設置済み（2026-12-14 Gemini API の Nano Banana 2 で生成・正本と目視で照合）

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

Codex CLI の画像生成が利用枠切れで止まったため、挿絵2枚をこのファイルに引き継ぎます。図（diagram-・screen-）はすべて置いてあります。

正本シートの置き場：`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`

## 1. ヒーロー（記事の先頭）

- [x] 生成・確認・設置した

- 保存先：`src/assets/blog/paper-intake-form-scan/hero-accounting-staff-rira-scan.webp`
- 用途：ヒーロー（記事の先頭）
- alt：総務・経理担当者が複合機で紙の受付表をスキャンし、Rira🌸が虫めがねで読み取って台帳に1行足しているイラスト（ヒーローは alt を書かない。場面の説明として使う）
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

Scene/action: In an office copy room, the accounting staff member (left) places a handwritten paper intake form onto a large office multifunction copier to scan it. A soft arrow of light carries a page icon from the copier toward Rira (right), who holds a small magnifying glass and reads the page, and next to Rira a neat ledger-like table shape gets a new row highlighted. All papers and tables show only abstract lines, no text.
Expression: accounting staff calm and pleased; Rira focused gentle smile
Background: clean office copy room, light gray and beige
Aspect ratio: 3:2
```

## 2. 本文「AIには「読む前の見分け」も任せる」

- [x] 生成・確認・設置した

- 保存先：`src/assets/blog/paper-intake-form-scan/rira-accounting-staff-check-unclear.webp`
- 用途：本文「AIには「読む前の見分け」も任せる」
- alt：Rira🌸が受付表の読みにくい手書きの欄を指さし、総務・経理担当者が紙の原本と画面を見比べて確かめているイラスト（記事のプレースホルダーと同じ）
- 添付する正本シート：`rira-character-sheet-v3.png`、`accounting-staff-character-sheet-v1.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`

生成プロンプト：

```text
Two characters appear. First character:
Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Second character:
Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

All characters in one image keep one consistent outline weight, eye rendering and flat anime coloring. Do not blend facial features or exchange clothing between characters. No readable text, no letters, no numbers, no real company logos, no real personal information anywhere in the image. No photorealism, no photography, no realistic 3D.

Scene/action: At a desk, Rira (left) points to one hard-to-read handwritten spot on a paper form that is circled with a soft yellow highlight and a small question-mark icon. The accounting staff member (right) leans in, holding the original paper form, and checks that spot carefully before confirming. Papers show only abstract scribbles, no readable text.
Expression: Rira thinking; accounting staff thinking then reassured
Background: tidy office desk with a laptop showing only abstract shapes
Aspect ratio: 16:9 landscape (about 1672x941). Do not crop.
```

## 画像がそろった後の手順

1. 画像を `src/assets/blog/paper-intake-form-scan/` に置く。
2. フロントマターに `heroImage: '../../assets/blog/paper-intake-form-scan/hero-accounting-staff-rira-scan.webp'` を足す。
3. 本文の「画像プレースホルダー」のコメントを `![alt](../../assets/blog/paper-intake-form-scan/<ファイル名>)` に置き換える。
4. 本文に正本シートの出どころのコメント（`<!-- product-article-character-sheets: ... -->`）と、目視で確かめたコメント（`<!-- product-article-character-check: hero-and-body-verified -->`）を足す。
5. `python3 ~/.agents/skills/tamashiro-product-article/scripts/check_product_article.py src/content/blog/paper-intake-form-scan.md` でエラー0を確かめ、`npm run build` を通してからコミットする。
