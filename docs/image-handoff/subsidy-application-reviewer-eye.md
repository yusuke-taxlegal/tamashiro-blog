# 画像引き継ぎ｜補助金の申請書を審査する側の目で読み直す

対象記事: `src/content/blog/subsidy-application-reviewer-eye.md`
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

## 1. ヒーロー画像（ヒーロー（申請書を審査する側の目で読む場面））

- 保存先パス: `src/assets/blog/subsidy-application-reviewer-eye/hero-tamashiro-yusuke-worried-business-owner-review.webp`
- 用途: 記事のヒーロー画像（フロントマターの `heroImage`）。比率 3:2
- alt: 悩める社長が不安そうに補助金の申請書を持ち、向かいの玉城祐輔が大きな虫めがねで申請書の一か所を読みながら、やさしく指さしているイラスト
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

Scene/action: At a consultation table, the business owner (viewer-left) nervously holds his thick subsidy application document. Tamashiro (viewer-right) holds a big magnifying glass over the document from the other side of the table, as if reading it with a reviewer's eyes, and points gently at one paragraph with an encouraging look.
Expression: owner: worried / Tamashiro: focused but friendly
Background: simple consultation room of a local business support office, table, plant, warm light
Aspect ratio: 3:2
```

- [ ] 生成した
- [ ] 正本シートと並べて目視で確かめた（顔・髪・衣装・靴・約2頭身・手指・余分な文字やロゴ）
- [ ] `.webp` にして保存先パスへ置いた

---

## 2. 本文挿絵（本文挿絵（直す順番を説明する場面））

- 保存先パス: `src/assets/blog/subsidy-application-reviewer-eye/rira-worried-business-owner-fix-order.webp`
- 用途: 本文の挿絵（プレースホルダーの位置）。比率 16:9
- alt: Rira🌸が5つの色分けされた欄のあるクリップボードを見せて順番に説明し、悩める社長が申請書を持ってうなずいているイラスト
- 添付する正本シート:
1. `rira-character-sheet-v3.png`（Rira🌸の正本）
2. `worried-business-owner-character-sheet-v1.png`（悩める社長の正本）

プロンプト:

```text
Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

Both characters appear in the same image in the same consistent cute-pop chibi style: one outline weight, flat anime coloring. Do not blend faces or exchange clothing. Absolutely no readable text, letters, numbers, logos, or real company names anywhere in the image (papers and screens show only abstract lines, colored marks and icons).

Scene/action: Rira (viewer-right) stands next to the business owner (viewer-left) and shows him a large clipboard with five abstract colored sections and check marks, explaining calmly in order. The owner holds his document and nods, starting to understand what to fix first.
Expression: Rira: gentle smile / owner: relieved
Background: small shop back office, desk, soft light
Aspect ratio: 16:9
```

- [ ] 生成した
- [ ] 正本シートと並べて目視で確かめた（顔・髪・衣装・靴・約2頭身・手指・余分な文字やロゴ）
- [ ] `.webp` にして保存先パスへ置いた

