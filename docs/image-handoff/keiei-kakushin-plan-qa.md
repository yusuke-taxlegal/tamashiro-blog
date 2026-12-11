# 画像引き継ぎ｜スマホの一問一答で経営革新計画の材料をそろえる

対象記事: `src/content/blog/keiei-kakushin-plan-qa.md`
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

## 1. ヒーロー画像（ヒーロー（店の前でスマホの1問に答える場面））

- 保存先パス: `src/assets/blog/keiei-kakushin-plan-qa/hero-tamashiro-yusuke-worried-business-owner-smartphone.webp`
- 用途: 記事のヒーロー画像（フロントマターの `heroImage`）。比率 3:2
- alt: 悩める社長が自分の店の前でスマートフォンの大きな答えのボタンを押し、となりで玉城祐輔が小さなノートを持ってうなずいているイラスト
- 添付する正本シート:
1. `tamashiro-yusuke-character-sheet-v5.png`（玉城祐輔の顔・画風の正本）
2. `2026-09-19_style-unified/tl-four-character-style-master-v2.png`（共通の画風見本）
3. `worried-business-owner-character-sheet-v1.png`（悩める社長の正本）

プロンプト:

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference, and tl-four-character-style-master-v2.png as the shared drawing-style reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

Both characters appear in the same image in the same consistent cute-pop chibi style: one outline weight, flat anime coloring. Do not blend faces or exchange clothing. Absolutely no readable text, letters, numbers, logos, or real company names anywhere in the image (papers and screens show only abstract lines, colored marks and icons).

Scene/action: The business owner (viewer-left) stands in front of his small shop holding a smartphone and tapping one large answer button, with a small floating card showing a single question mark icon (no letters). Tamashiro (viewer-right) stands beside him with a small notebook, smiling and nodding, as a support adviser. Small floating icons of puzzle pieces gather between them, suggesting materials for a business plan coming together.
Expression: owner: thinking then pleased / Tamashiro: friendly smile
Background: front of a small local shop on a sunny day in Okinawa-like town, simple
Aspect ratio: 3:2
```

- [ ] 生成した
- [ ] 正本シートと並べて目視で確かめた（顔・髪・衣装・靴・約2頭身・手指・余分な文字やロゴ）
- [ ] `.webp` にして保存先パスへ置いた

---

## 2. 本文挿絵（本文挿絵（作り込み中の場面））

- 保存先パス: `src/assets/blog/keiei-kakushin-plan-qa/riku-building-app.webp`
- 用途: 本文の挿絵（プレースホルダーの位置）。比率 16:9
- alt: Riku⚡️がノートパソコンと大きな画面の前で、緑のチェックが付いた部分と黄色の工事中のコーンが置かれた部分が並ぶアプリの画面を、集中して組み立てているイラスト
- 添付する正本シート:
1. `riku-character-sheet-v3.png`（Riku⚡️の正本）

プロンプト:

```text
Use the attached riku-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Riku: an approximately 2.0-head-tall cute-pop Japanese chibi male field agent. His oversized head occupies about half his total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve his tousled deep navy-black short hair, one distinct upward forelock at the top, small outward side tufts, large deep plum eyes, peach cheeks, simple thick brows, and confident friendly smile. The slim silver-blue earpiece must always remain on the viewer-right ear area. Preserve the open dark-navy zip hoodie, white drawstrings, mustard-yellow crew-neck T-shirt, dark slate-blue short trousers, and clean white low-top sneakers with one small mustard accent. No long legs, tall or slim proportions, child identity, flowers, hair accessory, costume variant, logo, watermark, photorealism, or 3D.

Absolutely no readable text, letters, numbers, logos anywhere (screens show only abstract blocks).

Scene/action: Riku sits at a desk with a laptop and a large monitor, building an app screen. The monitor shows abstract screen blocks, some finished with green marks and some still marked with small yellow construction cones and a wrench icon, meaning still under construction. He is focused and determined, typing.
Expression: focused
Background: tidy workspace, desk lamp, plant, evening light
Aspect ratio: 16:9
```

- [ ] 生成した
- [ ] 正本シートと並べて目視で確かめた（顔・髪・衣装・靴・約2頭身・手指・余分な文字やロゴ）
- [ ] `.webp` にして保存先パスへ置いた

