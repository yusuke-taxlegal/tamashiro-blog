# 画像の引き継ぎ：paper-order-slip-photo-reminder

- 状態：設置済み（2026-12-14 Gemini API の Nano Banana 2 で生成・正本と目視で照合）

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

- 退避した理由：2026-12-12 に Codex CLI で生成しようとしたところ「Your workspace is out of credits」で止まり、1枚も作れなかったため。
- 図（`diagram-` / `screen-`）は作って設置済み。残りはキャラクター挿絵の2枚だけ。
- 2枚そろったら、AGENTS.md の「画像がそろった後の手順」で仕上げる（ヒーローはフロントマターに `heroImage` を足し、本文のプレースホルダーを置き換え、記事の先頭に証跡コメントを足す）。
- 証跡コメントに書く正本：実際に添付した正本を全部（例：`tamashiro-yusuke-character-sheet-v5.png, rira-character-sheet-v3.png, ...`）。

## ヒーロー

- 保存先パス：`src/assets/blog/paper-order-slip-photo-reminder/hero-tamashiro-yusuke-rira-order-slip-photo.webp`
- 用途：ヒーロー（記事の先頭・共有したときの画像）
- alt：和菓子店の店先で、Rira🌸が紙の注文票をタブレットで撮り、玉城祐輔が画面を指さしているイラスト
- 添付する正本シート：tamashiro-yusuke-character-sheet-v5.png, rira-character-sheet-v3.png
- 比率：3:2（1536x1024）。切って比率を合わせない
- 完了: - [x]

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Keep the two characters as distinct individuals; do not blend faces or swap clothing.

Scene/action: At a cozy local Japanese sweets shop counter with round white buns (manju) on a wooden tray, Rira holds a tablet and photographs a handwritten paper order slip lying on the counter (the slip shows only abstract scribble lines and grid boxes, no readable text). Tamashiro Yusuke stands beside the counter pointing at the tablet screen, which shows abstract card shapes and a check mark. A traditional landline phone sits on the counter to show orders still come by phone.
Expression: Rira gentle smile; Tamashiro friendly broad smile
Background: warm wooden shop interior with a noren-like plain cloth (no text), soft moss-green and cream tones, flat shapes
Aspect ratio: 3:2
No readable text, letters, numbers, logos, or real company names anywhere in the image. No photorealism, no photography, no realistic 3D.
```

## 本文の挿絵

- 保存先パス：`src/assets/blog/paper-order-slip-photo-reminder/accounting-staff-check-ai-draft.webp`
- 用途：本文「撮るだけで、注文の下書きができる」
- alt：総務・経理担当者が、手書きの注文票とタブレットの下書きを見比べ、黄色く示された数字を確かめているイラスト
- 添付する正本シート：accounting-staff-character-sheet-v1.png
- 比率：3:2（1536x1024）。切って比率を合わせない
- 完了: - [x]

```text
Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

Scene/action: The accounting staff member sits at a shop back-room table comparing a handwritten paper order slip (abstract scribbles only) in one hand with a tablet on the table that shows the same order as tidy abstract boxes with one box highlighted in yellow, as if double-checking a number the AI read. She holds a pen near the highlighted box, carefully confirming before pressing an OK button shape.
Expression: thinking
Background: simple warm back-room with a wall-mounted printed sheet of abstract grid lines (a prep list), flat shapes, cream and moss-green tones
Aspect ratio: 3:2
No readable text, letters, numbers, logos, or real company names anywhere in the image. No photorealism, no photography, no realistic 3D.
```
