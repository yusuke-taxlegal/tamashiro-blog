# 画像の引き継ぎ：receipts-via-line

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

- 記事を書いた日（2026-12-12）に Codex CLI での生成を試しましたが、利用枠切れ（out of credits）で8枚すべて作れませんでした。そのため、この記事の挿絵2枚はすべて引き継ぎです。
- 状態：設置済み（2026-12-13 Codex CLI で生成・正本と目視で照合）
- 正本シートの場所：`~/Cursor/00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`
- 画像がそろったら、AGENTS.md の「画像がそろった後の手順」で仕上げる（heroImage を足す・本文のコメントを画像の記法に置き換える・証跡コメント `product-article-character-sheets` と `product-article-character-check: hero-and-body-verified` を足す・check スクリプト・`npm run build`）。

## 1. ヒーロー（フロントマターの heroImage）

- [x] 生成・確認・保存した

- 保存先：`src/assets/blog/receipts-via-line/hero-worried-business-owner-rira-line-receipt.webp`
- 用途：ヒーロー（フロントマターの heroImage）
- alt：領収書をスマホで撮って送る悩める社長と、送信を手伝うRira🌸のイラスト
- 添付する正本シート：`worried-business-owner-character-sheet-v1.png`、`rira-character-sheet-v3.png`

プロンプト（そのまま貼る）：

```text
Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.


No readable text, letters, numbers, logos or brand names anywhere (screens, papers, phone, signs). Keep the T&L cute-pop chibi style with dark purple-brown outlines and flat anime shading. No photorealism, no photography, no realistic 3D.

Scene/action: The worried business owner (left) sits at a small office desk piled with crumpled paper receipts and takes a photo of one receipt with his smartphone. Rira (right, floating slightly beside the phone) smiles and holds up a small paper-plane icon to show the photo is being sent. Both characters are clearly visible full body.
Expression: business owner: relieved small smile; Rira: gentle smile
Background: simple warm cream office corner, a small shoebox overflowing with receipts on the desk, soft olive green accents
Aspect ratio: 3:2 (1536x1024)
```

## 2. 本文「AIに任せないところを、先に決めた」

- [x] 生成・確認・保存した

- 保存先：`src/assets/blog/receipts-via-line/tamashiro-yusuke-approve-one-by-one.webp`
- 用途：本文「AIに任せないところを、先に決めた」
- alt：玉城祐輔がノートパソコンの前で、画面のカードを1件ずつ確かめてボタンを押しているイラスト
- 添付する正本シート：`tamashiro-yusuke-character-sheet-v5.png`

プロンプト（そのまま貼る）：

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.


No readable text, letters, numbers, logos or brand names anywhere (screens, papers, phone, signs). Keep the T&L cute-pop chibi style with dark purple-brown outlines and flat anime shading. No photorealism, no photography, no realistic 3D.

Scene/action: Tamashiro Yusuke sits at a desk in front of a laptop and checks one card-shaped item on the screen at a time, pressing a big round check button with one finger. Next to the laptop stands a neat small stack of cards already checked, and a short queue of waiting cards (blank, no text).
Expression: focused but friendly smile
Background: clean light office, cream wall, soft olive and coral accents
Aspect ratio: 3:2 (1536x1024)
```
