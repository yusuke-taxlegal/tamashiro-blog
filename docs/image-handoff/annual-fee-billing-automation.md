# 画像の引き継ぎ：annual-fee-billing-automation

- 状態：設置済み（2026-12-13 Codex CLI で生成・正本と目視で照合）

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

2026-12-12 に記事を書いた時点で、Codex CLI の画像生成が「workspace is out of credits」（利用枠切れ）で止まっていたため、キャラクター挿絵2枚を引き継ぎます。図（diagram-・screen-）は作成済みです。

画像を置いたら：フロントマターに `heroImage` を足す → 本文のプレースホルダーを `![alt](...)` に置き換える → 記事冒頭に証跡コメント（`product-article-character-sheets:` に使った正本をカンマ区切り、`product-article-character-check: hero-and-body-verified`）を足す → check_product_article.py → `npm run build`。

## ヒーロー

- 保存先パス: `src/assets/blog/annual-fee-billing-automation/hero-tamashiro-yusuke-rira-annual-fee.webp`
- 用途: ヒーロー
- alt: Rira🌸がチェックマークが並んだタブレットを見せ、玉城祐輔がコーヒーを置いた机の横で笑っている朝の事務所のイラスト
- 添付する正本シート: `tamashiro-yusuke-character-sheet-v5.png`、`rira-character-sheet-v3.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`
- 比率: 3:2（1536x1024）
- 完了: - [x]

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Also use tl-four-character-style-master-v2.png as the shared drawing-style reference so both characters share one outline weight, eye rendering and shading. Do not blend facial features or exchange clothing between characters. No readable text, letters, numbers, logos or brand marks anywhere in the image.

Scene/action: A calm small office in the morning. Rira stands beside a laptop and holds up a small tablet whose screen shows only simple green check-mark icons in a list (no text). Tamashiro Yusuke stands next to her, smiling and giving a relaxed thumbs-up, with a cup of coffee on the desk. A few envelopes on the desk have a small green check sticker. The feeling: the yearly membership-fee work now runs quietly by itself.
Expression: Rira delighted / Tamashiro friendly broad smile
Background: bright simple office with a window and soft morning light, light warm colors, uncluttered
Aspect ratio: 3:2 (1536x1024)
```

## 本文「会費の事務は、毎年同じなのに手がかかる」

- 保存先パス: `src/assets/blog/annual-fee-billing-automation/accounting-staff-many-forms.webp`
- 用途: 本文「会費の事務は、毎年同じなのに手がかかる」
- alt: 総務・経理担当者のミキさんが、紙の申込書と3つの表、通帳に囲まれて、入金を手で照らし合わせて疲れているイラスト
- 添付する正本シート: `accounting-staff-character-sheet-v1.png`
- 比率: 3:2（1536x1024）
- 完了: - [x]

```text
Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

Scene/action: The accounting staff member sits at an office desk buried in work: four separate paper application forms, three different spreadsheets open on a laptop and a second monitor, a bank passbook and a calendar for year-end. She holds a pen and looks from the passbook to the spreadsheet, trying to match payments by hand. Papers have no readable text, only gray lines.
Expression: tired
Background: simple office desk area, soft neutral colors
Aspect ratio: 3:2 (1536x1024)
No readable text, letters, numbers, logos or brand marks anywhere in the image.
```
