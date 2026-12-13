# 画像ハンドオフ：pre-submission-document-check

- 状態：設置済み（2026-12-14 Gemini API の Nano Banana 2 で生成・正本と目視で照合）

2026-12-12、記事を書いたときに Codex CLI の利用枠が切れていた（「workspace is out of credits」）ため、キャラクター挿絵2枚を引き継ぎます。図（screen-・diagram-）は作って置いてあります。

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

画像がそろったら：heroImage をフロントマターに足す → 本文のプレースホルダーのコメントを画像の行に置き換える → frontmatter の直後に証跡コメント（`<!-- product-article-character-sheets: ... -->` と `<!-- product-article-character-check: hero-and-body-verified -->`）を足す → 機械検査 → `npm run build`。

正本シートの場所：`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`（共通画風の見本は `2026-09-19_style-unified/tl-four-character-style-master-v2.png`）

## ヒーロー

- 保存先パス: `src/assets/blog/pre-submission-document-check/hero-accounting-staff-rira-document-check.webp`
- 用途: ヒーロー
- alt: 総務・経理担当者が机に並べた書類を見比べ、Rira🌸が付箋を貼った2か所を指さして確かめるよう伝えているイラスト
- 添付する正本シート: accounting-staff-character-sheet-v1.png、rira-character-sheet-v3.png
- 完了: - [x]

```text
Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Two characters in one image: the accounting staff member (from accounting-staff-character-sheet-v1.png) and Rira (from rira-character-sheet-v3.png). Keep each identity separate; do not blend features or swap clothing.
Scene/action: The accounting staff member on the viewer-left sits at a desk looking at a few printed documents spread out side by side. Rira stands on the viewer-right next to the desk and points at small yellow sticky notes placed on two spots of the documents, as if gently saying "please check here". The documents show only gray lines and boxes, no readable text, no seals. A magnifying glass rests on the desk.
Expression: accounting staff thinking; Rira gentle smile.
Background: calm, tidy office, soft light. No readable text, no logos.
Aspect ratio: 3:2
```

## 本文「いまは所長の了承待ち。架空の書類で試している」

- 保存先パス: `src/assets/blog/pre-submission-document-check/tamashiro-yusuke-human-decides.webp`
- 用途: 本文「いまは所長の了承待ち。架空の書類で試している」
- alt: 玉城祐輔が、書類とAIの付箋と人のチェックを並べたボードの前で、最後に決めるのは人だと人のチェックの絵を指さして説明しているイラスト
- 添付する正本シート: tamashiro-yusuke-character-sheet-v5.png、tl-four-character-style-master-v2.png
- 完了: - [x]

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Style reference: also follow tl-four-character-style-master-v2.png for the shared drawing style.
Scene/action: Tamashiro Yusuke stands beside a simple three-step board drawn with only icons and arrows, no readable text: a document icon, then a small robot-like magnifier icon with a yellow sticky note, then a person icon with a check mark. He points at the person icon with the check mark, explaining that a human makes the final decision.
Expression/pose: friendly explaining pose, open hand pointing.
Background: plain soft cream background with light office hints. No readable text, no logos.
Aspect ratio: 3:2
```
