# 画像引き継ぎ｜「毎回同じ指摘」をやめた話（社内の決まりの点検）

- 状態：設置済み（2026-12-13 Codex CLI で生成・正本と目視で照合）

対象記事: `src/content/blog/internal-rules-ai-checker.md`
作成日: 2026-12-12

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

## 状態

記事と図（diagram-）は設置済みです。キャラクター挿絵2枚（ヒーロー1・本文1）は、2026-12-12 の作業時に Codex CLI の画像生成が利用枠切れ（workspace is out of credits）で使えなかったため、未生成です。
記事のフロントマターに `heroImage` は書いていません。本文には HTML コメントのプレースホルダーを置いています。

正本シートの場所（Obsidian Vault側）:
`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`

画像がそろったら、AGENTS.md の「画像がそろった後の手順」に沿って、`heroImage` の追記、プレースホルダーの置き換え、証跡コメントの追加、`check_product_article.py`、`npm run build` を行ってください。

---

## 1. ヒーロー画像（ヒーロー（同じ指摘の付せんを、1枚の点検の一覧にまとめる場面））

- 保存先パス: `src/assets/blog/internal-rules-ai-checker/hero-tamashiro-yusuke-accounting-staff-checklist.webp`
- 用途: 記事のヒーロー画像（フロントマターの `heroImage`）。比率 3:2
- alt: 総務・経理担当者が同じ赤い付せんだらけの書類の束を抱え、玉城祐輔がホワイトボードで付せんを短い点検の一覧にまとめているイラスト
- 添付する正本シート:
1. `tamashiro-yusuke-character-sheet-v5.png`（玉城祐輔の顔・画風の正本）
2. `2026-09-19_style-unified/tl-four-character-style-master-v2.png`（共通の画風見本）
3. `accounting-staff-character-sheet-v1.png`（総務・経理担当者の正本）

プロンプト:

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference, and tl-four-character-style-master-v2.png as the shared drawing-style reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

Both characters appear in the same image in the same consistent cute-pop chibi style: one outline weight, flat anime coloring. Do not blend faces or exchange clothing. Absolutely no readable text, letters, numbers, logos, or real company names anywhere in the image (papers and screens show only abstract lines, colored marks and icons).

Scene/action: In a small office, the accounting staff member (viewer-left) holds a thick stack of old review sheets covered with many repeated identical red sticky notes, looking a little tired. Tamashiro (viewer-right) happily points at a whiteboard where those sticky notes are being sorted into a neat short checklist with green check marks. The idea: turning the same repeated comments into one reusable checklist.
Expression: accounting staff: tired then hopeful / Tamashiro: friendly broad smile
Background: bright tidy small office, whiteboard, desk with laptop, warm natural light
Aspect ratio: 3:2
```

- [x] 生成した
- [x] 正本シートと並べて目視で確かめた（顔・髪・衣装・靴・約2頭身・手指・余分な文字やロゴ）
- [x] `.webp` にして保存先パスへ置いた

---

## 2. 本文挿絵（本文挿絵（黄色の行だけを確かめる場面））

- 保存先パス: `src/assets/blog/internal-rules-ai-checker/accounting-staff-yellow-rows.webp`
- 用途: 本文の挿絵（プレースホルダーの位置）。比率 16:9
- alt: 総務・経理担当者が、ほとんどの行に緑のチェックが付いた一覧のうち、黄色の2行だけをペンで落ち着いて確かめているイラスト
- 添付する正本シート:
1. `accounting-staff-character-sheet-v1.png`（総務・経理担当者の正本）

プロンプト:

```text
Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

Absolutely no readable text, letters, numbers, logos anywhere (screens and papers show only abstract lines and colored marks).

Scene/action: The accounting staff member sits at her desk with an expense receipt and a laptop. The laptop screen shows an abstract list where most rows have green marks and only two rows are highlighted yellow. She is calmly checking just the yellow rows with a pen, relieved that she only needs to look at a few places.
Expression: relieved
Background: tidy small office desk, binder, coffee mug, soft light
Aspect ratio: 16:9
```

- [x] 生成した
- [x] 正本シートと並べて目視で確かめた（顔・髪・衣装・靴・約2頭身・手指・余分な文字やロゴ）
- [x] `.webp` にして保存先パスへ置いた

