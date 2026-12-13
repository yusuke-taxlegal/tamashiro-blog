# 画像の引き継ぎ：bookkeeping-from-passbook-receipts

- 状態：設置済み（2026-12-13 Codex CLI で生成・正本と目視で照合）

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

- 記事を書いた日（2026-12-12）に Codex CLI での生成を試しましたが、利用枠切れ（out of credits）で8枚すべて作れませんでした。そのため、この記事の挿絵2枚はすべて引き継ぎです。
- 正本シートの場所：`~/Cursor/00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`
- 画像がそろったら、AGENTS.md の「画像がそろった後の手順」で仕上げる（heroImage を足す・本文のコメントを画像の記法に置き換える・証跡コメント `product-article-character-sheets` と `product-article-character-check: hero-and-body-verified` を足す・check スクリプト・`npm run build`）。

## 1. ヒーロー（フロントマターの heroImage）

- [x] 生成・確認・保存した

- 保存先：`src/assets/blog/bookkeeping-from-passbook-receipts/hero-worried-business-owner-rira-inbox.webp`
- 用途：ヒーロー（フロントマターの heroImage）
- alt：通帳と領収書の束を受け箱に入れる悩める社長と、そばで手を振るRira🌸のイラスト
- 添付する正本シート：`worried-business-owner-character-sheet-v1.png`、`rira-character-sheet-v3.png`

プロンプト（そのまま貼る）：

```text
Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.


No readable text, letters, numbers, logos or brand names anywhere (screens, papers, phone, signs). Keep the T&L cute-pop chibi style with dark purple-brown outlines and flat anime shading. No photorealism, no photography, no realistic 3D.

Scene/action: The worried business owner (left) drops a bank passbook and a small bundle of paper receipts into a big open cardboard inbox box. Rira (right) stands beside the box and waves, ready to sort them. No text on the passbook, receipts or box.
Expression: business owner: relieved; Rira: gentle smile
Background: simple warm cream room, soft coral accents
Aspect ratio: 3:2 (1536x1024)
```

## 2. 本文「分からないことは、やさしい質問票で聞く」

- [x] 生成・確認・保存した

- 保存先：`src/assets/blog/bookkeeping-from-passbook-receipts/worried-business-owner-answer-question.webp`
- 用途：本文「分からないことは、やさしい質問票で聞く」
- alt：悩める社長が椅子に座り、スマホに届いた短い質問に、ほっとした顔でボタンを押して答えているイラスト
- 添付する正本シート：`worried-business-owner-character-sheet-v1.png`

プロンプト（そのまま貼る）：

```text
Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

No readable text, letters, numbers, logos or brand names anywhere (screens, papers, phone, signs). Keep the T&L cute-pop chibi style with dark purple-brown outlines and flat anime shading. No photorealism, no photography, no realistic 3D.

Scene/action: The worried business owner sits on a chair holding his smartphone and taps a big simple answer button on a short question card shown as a speech bubble with only icons (a receipt icon and a question mark, no words). He looks relieved that the question is easy.
Expression: relieved
Background: small shop back room, cream wall, soft coral accents
Aspect ratio: 3:2 (1536x1024)
```
