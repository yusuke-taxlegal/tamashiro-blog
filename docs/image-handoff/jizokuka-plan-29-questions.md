# 画像引き継ぎ｜やさしい質問で持続化補助金の計画書の下書き

対象記事: `src/content/blog/jizokuka-plan-29-questions.md`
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

## 1. ヒーロー画像（ヒーロー（スマホで1問ずつ答える場面））

- 保存先パス: `src/assets/blog/jizokuka-plan-29-questions/hero-rira-worried-business-owner-questions.webp`
- 用途: 記事のヒーロー画像（フロントマターの `heroImage`）。比率 3:2
- alt: 悩める社長が作業場でスマートフォンの質問に指で答えて驚いた顔をし、Rira🌸がはてなマークのカードを差し出して1問ずつ案内しているイラスト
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

Scene/action: The business owner (viewer-left) sits on a stool in his small workshop and answers simple questions on his smartphone with one finger, looking surprised that it is easy. Rira (viewer-right) floats a large friendly speech-bubble-shaped card with only a question mark icon (no letters) toward him, guiding him one question at a time. Beside them, a neat paper draft document is gradually forming with abstract lines.
Expression: owner: surprised then relieved / Rira: gentle smile
Background: small local workshop or shop counter, warm light
Aspect ratio: 3:2
```

- [ ] 生成した
- [ ] 正本シートと並べて目視で確かめた（顔・髪・衣装・靴・約2頭身・手指・余分な文字やロゴ）
- [ ] `.webp` にして保存先パスへ置いた

---

## 2. 本文挿絵（本文挿絵（赤ペンで直した下書きを見せる場面））

- 保存先パス: `src/assets/blog/jizokuka-plan-29-questions/tamashiro-yusuke-worried-business-owner-redpen.webp`
- 用途: 本文の挿絵（プレースホルダーの位置）。比率 16:9
- alt: 悩める社長が赤ペンと付せんの入った計画書の下書きを持って自信のある顔をし、玉城祐輔が赤で直した所をペンで指して親指を立てているイラスト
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

Scene/action: The business owner (viewer-left) holds a printed plan draft with some red pen corrections and colored sticky notes, now looking confident. Tamashiro (viewer-right) points at one red-marked part with a pen, showing how to fix it, and gives an encouraging thumbs-up with the other hand.
Expression: owner: relieved / Tamashiro: broad smile
Background: consultation table at a local business support office, warm light
Aspect ratio: 16:9
```

- [ ] 生成した
- [ ] 正本シートと並べて目視で確かめた（顔・髪・衣装・靴・約2頭身・手指・余分な文字やロゴ）
- [ ] `.webp` にして保存先パスへ置いた

