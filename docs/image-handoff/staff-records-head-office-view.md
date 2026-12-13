# 画像の引き継ぎ：staff-records-head-office-view

- 状態：設置済み（2026-12-14 Gemini API の Nano Banana 2 で生成・正本と目視で照合）

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

- 退避した理由：2026-12-12 に Codex CLI で生成しようとしたところ「Your workspace is out of credits」で止まり、1枚も作れなかったため。
- 図（`diagram-` / `screen-`）は作って設置済み。残りはキャラクター挿絵の2枚だけ。
- 2枚そろったら、AGENTS.md の「画像がそろった後の手順」で仕上げる（ヒーローはフロントマターに `heroImage` を足し、本文のプレースホルダーを置き換え、記事の先頭に証跡コメントを足す）。
- 証跡コメントに書く正本：実際に添付した正本を全部（例：`tamashiro-yusuke-character-sheet-v5.png, rira-character-sheet-v3.png, ...`）。

## ヒーロー

- 保存先パス：`src/assets/blog/staff-records-head-office-view/hero-tamashiro-yusuke-rira-staff-phone-dashboard.webp`
- 用途：ヒーロー（記事の先頭・共有したときの画像）
- alt：Rira🌸がスマホでやることを済ませ、玉城祐輔がパソコンの本部の画面を指さしているイラスト
- 添付する正本シート：tamashiro-yusuke-character-sheet-v5.png, rira-character-sheet-v3.png
- 比率：3:2（1536x1024）。切って比率を合わせない
- 完了: - [x]

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Keep the two characters as distinct individuals; do not blend faces or swap clothing.

Scene/action: On the left, Rira holds up a large smartphone showing a simple green chat-style screen with two task cards and a big check mark, tapping it with one finger, representing staff finishing tasks in a few taps. On the right, Tamashiro Yusuke sits in front of a laptop that shows a clean four-column dashboard of abstract cards with one red dot and one yellow dot, pointing at it happily. A dotted line connects the smartphone to the laptop. A small potted plant and a calm clinic-like atmosphere with a folded white towel on a shelf.
Expression: Rira gentle smile; Tamashiro friendly broad smile
Background: calm light sage-green and white clinic office, flat shapes
Aspect ratio: 3:2
No readable text, letters, numbers, logos, or real company names anywhere in the image. No photorealism, no photography, no realistic 3D.
```

## 本文の挿絵

- 保存先パス：`src/assets/blog/staff-records-head-office-view/worried-business-owner-head-office-view.webp`
- 用途：本文「社長は、本部の画面を1つ開くだけ」
- alt：悩める社長が、パソコンの本部の画面を見ながら、マグカップを持って安心した表情をしているイラスト
- 添付する正本シート：worried-business-owner-character-sheet-v1.png
- 比率：3:2（1536x1024）。切って比率を合わせない
- 完了: - [x]

```text
Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

Scene/action: The business owner sits at a desk in front of a desktop monitor that shows one clean dashboard screen made of abstract cards: one column with a red dot, one with yellow dots, and a small stack of note cards. He leans back slightly with a relieved expression, holding a mug, as if he can now see everything on one screen without phoning anyone. A smartphone lies face-down on the desk, quiet.
Expression: relieved
Background: simple bright office with light sage-green accents, flat shapes
Aspect ratio: 3:2
No readable text, letters, numbers, logos, or real company names anywhere in the image. No photorealism, no photography, no realistic 3D.
```
