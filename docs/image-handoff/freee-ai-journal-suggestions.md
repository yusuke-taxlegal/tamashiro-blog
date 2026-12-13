# 画像の引き継ぎ：freee-ai-journal-suggestions

- 状態：設置済み（2026-12-14 Gemini API の Nano Banana 2 で生成・正本と目視で照合）

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

- 記事を書いた日（2026-12-12）に Codex CLI での生成を試しましたが、利用枠切れ（out of credits）で8枚すべて作れませんでした。そのため、この記事の挿絵2枚はすべて引き継ぎです。
- 正本シートの場所：`~/Cursor/00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`
- 画像がそろったら、AGENTS.md の「画像がそろった後の手順」で仕上げる（heroImage を足す・本文のコメントを画像の記法に置き換える・証跡コメント `product-article-character-sheets` と `product-article-character-check: hero-and-body-verified` を足す・check スクリプト・`npm run build`）。

## 1. ヒーロー（フロントマターの heroImage）

- [x] 生成・確認・保存した

- 保存先：`src/assets/blog/freee-ai-journal-suggestions/hero-accounting-staff-rira-suggestions.webp`
- 用途：ヒーロー（フロントマターの heroImage）
- alt：スキャナーの横で、Rira🌸から仕訳の案の一覧を受け取る総務・経理担当者のイラスト
- 添付する正本シート：`accounting-staff-character-sheet-v1.png`、`rira-character-sheet-v3.png`

プロンプト（そのまま貼る）：

```text
Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.


No readable text, letters, numbers, logos or brand names anywhere (screens, papers, phone, signs). Keep the T&L cute-pop chibi style with dark purple-brown outlines and flat anime shading. No photorealism, no photography, no realistic 3D.

Scene/action: The accounting staff member (left) sits at her desk next to a paper scanner and a pile of paper receipts. Rira (right) hands her a neat sheet that shows a short list of suggestion rows drawn only as colored bars and check marks (no text). The staff member receives it with interest.
Expression: accounting staff: relieved; Rira: gentle smile
Background: small tax office desk, cream background, ink-navy accents
Aspect ratio: 3:2 (1536x1024)
```

## 2. 本文「試験の中で分かったこと」

- [x] 生成・確認・保存した

- 保存先：`src/assets/blog/freee-ai-journal-suggestions/tamashiro-yusuke-two-trays.webp`
- 用途：本文「試験の中で分かったこと」
- alt：玉城祐輔が、確かめ済みのカードが入った箱と、人が決める付箋付きのカードが入った箱の間に立って説明しているイラスト
- 添付する正本シート：`tamashiro-yusuke-character-sheet-v5.png`

プロンプト（そのまま貼る）：

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.


No readable text, letters, numbers, logos or brand names anywhere (screens, papers, phone, signs). Keep the T&L cute-pop chibi style with dark purple-brown outlines and flat anime shading. No photorealism, no photography, no realistic 3D.

Scene/action: Tamashiro Yusuke stands between two trays on a table and explains with an open hand. The left tray holds a few cards with green check marks (AI-ready suggestions). The right tray holds cards with a yellow question-mark sticky note (items a person must decide). No text.
Expression: explaining, friendly smile
Background: plain cream background with soft ink-navy accents
Aspect ratio: 3:2 (1536x1024)
```
