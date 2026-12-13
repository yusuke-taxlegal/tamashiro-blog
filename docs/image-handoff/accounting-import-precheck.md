# 画像の引き継ぎ：accounting-import-precheck

- 状態：設置済み（2026-12-13 Codex CLI で生成・正本と目視で照合）

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

- 記事を書いた日（2026-12-12）に Codex CLI での生成を試しましたが、利用枠切れ（out of credits）で8枚すべて作れませんでした。そのため、この記事の挿絵2枚はすべて引き継ぎです。
- 正本シートの場所：`~/Cursor/00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`
- 画像がそろったら、AGENTS.md の「画像がそろった後の手順」で仕上げる（heroImage を足す・本文のコメントを画像の記法に置き換える・証跡コメント `product-article-character-sheets` と `product-article-character-check: hero-and-body-verified` を足す・check スクリプト・`npm run build`）。

## 1. ヒーロー（フロントマターの heroImage）

- [x] 生成・確認・保存した

- 保存先：`src/assets/blog/accounting-import-precheck/hero-accounting-staff-yellow-red-rows.webp`
- 用途：ヒーロー（フロントマターの heroImage）
- alt：黄色と赤の行が光る画面を見て、赤の行をペンで指す総務・経理担当者のイラスト
- 添付する正本シート：`accounting-staff-character-sheet-v1.png`

プロンプト（そのまま貼る）：

```text
Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

No readable text, letters, numbers, logos or brand names anywhere (screens, papers, phone, signs). Keep the T&L cute-pop chibi style with dark purple-brown outlines and flat anime shading. No photorealism, no photography, no realistic 3D.

Scene/action: The accounting staff member sits at a desktop computer. The monitor shows a spreadsheet-like table drawn only with blank bars, where a few rows are highlighted yellow and one row is highlighted red (no letters or numbers). She points at the red row with a pen, calm and attentive.
Expression: thinking
Background: local chamber of commerce style office counter, cream walls, ink-navy accents
Aspect ratio: 3:2 (1536x1024)
```

## 2. 本文「道具が決めないことを、先に決めた」

- [x] 生成・確認・保存した

- 保存先：`src/assets/blog/accounting-import-precheck/tamashiro-yusuke-accounting-staff-check.webp`
- 用途：本文「道具が決めないことを、先に決めた」
- alt：玉城祐輔と総務・経理担当者が並んでパソコンの画面を見て、黄色の行を指さしながら話しているイラスト
- 添付する正本シート：`tamashiro-yusuke-character-sheet-v5.png`、`accounting-staff-character-sheet-v1.png`

プロンプト（そのまま貼る）：

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.


Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

No readable text, letters, numbers, logos or brand names anywhere (screens, papers, phone, signs). Keep the T&L cute-pop chibi style with dark purple-brown outlines and flat anime shading. No photorealism, no photography, no realistic 3D.

Scene/action: Tamashiro Yusuke (left) and the accounting staff member (right) look together at a laptop screen. The table on the screen is drawn only with blank bars; one row is highlighted yellow (no letters or numbers). The staff member points at the yellow row with a pen while Tamashiro talks with her, both calm and friendly.
Expression: Tamashiro: friendly smile; staff: attentive, small smile
Background: bright office, cream background, ink-navy accents
Aspect ratio: 3:2 (1536x1024)
```
