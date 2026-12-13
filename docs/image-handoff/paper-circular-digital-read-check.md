# 画像の引き継ぎ：paper-circular-digital-read-check

- 状態：設置済み（2026-12-14 Gemini API の Nano Banana 2 で生成・正本と目視で照合）

2026-12-12 に Codex CLI で生成しようとしましたが、ChatGPT の利用枠切れ（「Your workspace is out of credits」）で1枚も作れませんでした。記事の本文と図（diagram- / screen-）は設置済みです。

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

PC の Claude Code で仕上げるときは「イラスト含め、仕上げたい」と言えば、`ysk-sashie-shiage` スキルの手順で Codex CLI から作れます。

画像がそろったら：フロントマターに heroImage を足す → 本文のプレースホルダーのコメントを `![alt](...)` に置き換える → 本文の先頭（フロントマターの直後）に次の2行を足す → 機械検査 → `npm run build`。

```
<!-- product-article-character-sheets: accounting-staff-character-sheet-v1.png, tamashiro-yusuke-character-sheet-v5.png, tl-four-character-style-master-v2.png -->
<!-- product-article-character-check: hero-and-body-verified -->
```

## 1. ヒーロー（記事の先頭）

- [x] 生成・目視確認・設置
- 保存先：`src/assets/blog/paper-circular-digital-read-check/hero-tamashiro-yusuke-accounting-staff-phone-stamp.webp`
- 用途：ヒーロー（記事の先頭）
- alt：事務所の机でスマホの「確認しました」を押す総務・経理担当者と、横でほほえむ玉城祐輔。机の端には、もう使わない紙の回覧のクリップボードが置いてあるイラスト
- 添付する正本シート：tamashiro-yusuke-character-sheet-v5.png、accounting-staff-character-sheet-v1.png、2026-09-19_style-unified/tl-four-character-style-master-v2.png（`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`）

プロンプト：

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

Also use tl-four-character-style-master-v2.png as the shared rendering-style reference so every character has one consistent outline weight, eye rendering and flat shading. Keep each character identical to its own sheet; do not blend faces or exchange clothing.

Scene/action: A small Japanese office of a local business-support association. On the left, the accounting staff member sits at a desk holding a smartphone and happily taps a big confirm button on its screen; small round red seal-stamp marks line up in a row on the phone screen. On the right, Tamashiro Yusuke stands beside her, smiling and pointing gently at the phone. On the corner of the desk, an old paper clipboard with a stack of printed documents and a pen is set aside. Warm, calm, relieved mood.
Expression: accounting staff relieved and smiling; Tamashiro friendly broad smile.
Background: simple bright office with a window, cream and soft paper-like colors, a few plain shelves.
Aspect ratio: 3:2 landscape (1536x1024).
Do not draw any readable letters, words, numbers, or logos anywhere in the image; screens and papers show only simple abstract shapes, lines, check marks and round stamp marks. No photorealism, no photography, no realistic 3D.
```

## 2. 本文「回覧板、いま誰で止まっていますか」

- [x] 生成・目視確認・設置
- 保存先：`src/assets/blog/paper-circular-digital-read-check/accounting-staff-paper-circular-worried.webp`
- 用途：本文「回覧板、いま誰で止まっていますか」
- alt：書類を挟んだクリップボードを持った総務・経理担当者が、空いた机を振り返り、まだ見ていない人は誰かと困っているイラスト
- 添付する正本シート：accounting-staff-character-sheet-v1.png（`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`）

プロンプト：

```text
Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

Scene/action: The accounting staff member walks through a small office corridor holding a clipboard thick with printed papers and a small paper sign-off sheet with a few round red stamp marks and several empty boxes. She looks over her shoulder toward empty desks, wondering who has not seen the papers yet. A few closed office doors and an empty chair suggest people are out.
Expression: worried / thinking.
Background: simple office hallway, cream and soft gray colors.
Aspect ratio: 16:9 landscape (1536x864 or 1536x1024 is fine).
Do not draw any readable letters, words, numbers, or logos anywhere in the image; screens and papers show only simple abstract shapes, lines, check marks and round stamp marks. No photorealism, no photography, no realistic 3D.
```
