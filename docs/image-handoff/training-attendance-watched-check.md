# 画像の引き継ぎ：training-attendance-watched-check

- 状態：設置済み（2026-12-14 Gemini API の Nano Banana 2 で生成・正本と目視で照合）

2026-12-12 に Codex CLI で生成しようとしましたが、ChatGPT の利用枠切れ（「Your workspace is out of credits」）で1枚も作れませんでした。記事の本文と図（diagram- / screen-）は設置済みです。

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

PC の Claude Code で仕上げるときは「イラスト含め、仕上げたい」と言えば、`ysk-sashie-shiage` スキルの手順で Codex CLI から作れます。

画像がそろったら：フロントマターに heroImage を足す → 本文のプレースホルダーのコメントを `![alt](...)` に置き換える → 本文の先頭（フロントマターの直後）に次の2行を足す → 機械検査 → `npm run build`。

```
<!-- product-article-character-sheets: accounting-staff-character-sheet-v1.png, rira-character-sheet-v3.png, tamashiro-yusuke-character-sheet-v5.png, tl-four-character-style-master-v2.png -->
<!-- product-article-character-check: hero-and-body-verified -->
```

## 1. ヒーロー（記事の先頭）

- [x] 生成・目視確認・設置
- 保存先：`src/assets/blog/training-attendance-watched-check/hero-tamashiro-yusuke-accounting-staff-watched.webp`
- 用途：ヒーロー（記事の先頭）
- alt：ノートパソコンで研修の動画を見終えた総務・経理担当者が「見ました」のボタンを押し、横で玉城祐輔がうなずいているイラスト
- 添付する正本シート：tamashiro-yusuke-character-sheet-v5.png、accounting-staff-character-sheet-v1.png、2026-09-19_style-unified/tl-four-character-style-master-v2.png（`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`）

プロンプト：

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

Also use tl-four-character-style-master-v2.png as the shared rendering-style reference so every character has one consistent outline weight, eye rendering and flat shading. Keep each character identical to its own sheet; do not blend faces or exchange clothing.

Scene/action: A bright small office of an accounting firm. The accounting staff member sits at a laptop watching a short training video (the screen shows a simple play triangle and a progress bar). She clicks a large green check-mark button under the video. Tamashiro Yusuke stands next to the desk as the instructor, giving a thumbs-up. A small wall calendar with a few days circled hangs in the background.
Expression: accounting staff happy and focused; Tamashiro friendly broad smile.
Background: simple office, white and soft indigo-blue tones.
Aspect ratio: 3:2 landscape (1536x1024).
Do not draw any readable letters, words, numbers, or logos anywhere in the image; screens and papers show only simple abstract shapes, lines, check marks and round stamp marks. No photorealism, no photography, no realistic 3D.
```

## 2. 本文「動画は、配るだけでは見てもらいにくい」

- [x] 生成・目視確認・設置
- 保存先：`src/assets/blog/training-attendance-watched-check/rira-accounting-staff-reminder.webp`
- 用途：本文「動画は、配るだけでは見てもらいにくい」
- alt：Rira🌸がチャットで「来週の勉強会」のカードを届け、総務・経理担当者がスマホを見て研修の動画を思い出しているイラスト
- 添付する正本シート：rira-character-sheet-v3.png、accounting-staff-character-sheet-v1.png、2026-09-19_style-unified/tl-four-character-style-master-v2.png（`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`）

プロンプト：

```text
Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

Also use tl-four-character-style-master-v2.png as the shared rendering-style reference so every character has one consistent outline weight, eye rendering and flat shading. Keep each character identical to its own sheet; do not blend faces or exchange clothing.

Scene/action: On the left, Rira holds up a small speech-bubble card with a bell and a gentle wave, sending a friendly reminder. On the right, the accounting staff member at her desk looks at her smartphone, notices the reminder, and smiles with a small "oh, right" gesture, a laptop with a video play icon beside her.
Expression: Rira gentle smile; accounting staff surprised then relieved.
Background: simple office, soft white and lilac tones.
Aspect ratio: 16:9 landscape (1536x864 or 1536x1024 is fine).
Do not draw any readable letters, words, numbers, or logos anywhere in the image; screens and papers show only simple abstract shapes, lines, check marks and round stamp marks. No photorealism, no photography, no realistic 3D.
```
