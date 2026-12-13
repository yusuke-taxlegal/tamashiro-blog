# 画像の引き継ぎ：club-notice-family-read-check

- 状態：設置済み（2026-12-13 Codex CLI で生成・正本と目視で照合）

2026-12-12 に Codex CLI で生成しようとしましたが、ChatGPT の利用枠切れ（「Your workspace is out of credits」）で1枚も作れませんでした。記事の本文と図（diagram- / screen-）は設置済みです。

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

PC の Claude Code で仕上げるときは「イラスト含め、仕上げたい」と言えば、`ysk-sashie-shiage` スキルの手順で Codex CLI から作れます。

画像がそろったら：フロントマターに heroImage を足す → 本文のプレースホルダーのコメントを `![alt](...)` に置き換える → 本文の先頭（フロントマターの直後）に次の2行を足す → 機械検査 → `npm run build`。

```
<!-- product-article-character-sheets: rira-character-sheet-v3.png, tamashiro-yusuke-character-sheet-v5.png, tl-four-character-style-master-v2.png, worried-business-owner-character-sheet-v1.png -->
<!-- product-article-character-check: hero-and-body-verified -->
```

## 1. ヒーロー（記事の先頭）

- [x] 生成・目視確認・設置
- 保存先：`src/assets/blog/club-notice-family-read-check/hero-tamashiro-yusuke-rira-family-check.webp`
- 用途：ヒーロー（記事の先頭）
- alt：家の食卓でスマホの部活のお知らせを開き、「確認しました」を押す玉城祐輔と、横で案内するRira🌸のイラスト
- 添付する正本シート：tamashiro-yusuke-character-sheet-v5.png、rira-character-sheet-v3.png、2026-09-19_style-unified/tl-four-character-style-master-v2.png（`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`）

プロンプト：

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Also use tl-four-character-style-master-v2.png as the shared rendering-style reference so every character has one consistent outline weight, eye rendering and flat shading. Keep each character identical to its own sheet; do not blend faces or exchange clothing.

Scene/action: A warm Japanese home dining table in the evening. Tamashiro Yusuke sits at the table holding a smartphone; the phone screen shows a simple notice card and one big rounded confirm button with a check mark, and he taps it with a relieved smile. Rira stands beside the table and gently points at the phone, guiding him. A school sports bag and a water bottle sit on a chair nearby. Calm, relieved family mood.
Expression: Tamashiro relieved friendly smile; Rira gentle helpful smile.
Background: simple bright home dining room, warm wood table, soft cream and olive colors.
Aspect ratio: 3:2 landscape (1536x1024).
Do not draw any readable letters, words, numbers, or logos anywhere in the image; screens and papers show only simple abstract shapes, lines, check marks and round stamp marks. No photorealism, no photography, no realistic 3D.
```

## 2. 本文「グループの連絡は、読んだ人が分からない」

- [x] 生成・目視確認・設置
- 保存先：`src/assets/blog/club-notice-family-read-check/worried-business-owner-chat-flood.webp`
- 用途：本文「グループの連絡は、読んだ人が分からない」
- alt：次々と流れてくる吹き出しのあいだで、大事な連絡を見失ってスマホを見つめて困っている悩める社長（保護者の役）のイラスト
- 添付する正本シート：worried-business-owner-character-sheet-v1.png（`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`）

プロンプト：

```text
Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

Scene/action: The business owner, here in the role of a club member's parent, stands holding a smartphone while many small blank speech bubbles and sticker-like bubbles stream upward out of the screen and drift away. One slightly larger bubble with a small calendar shape is floating away at the top, and he reaches toward it, worried that he lost an important notice.
Expression: worried, slightly confused, eyebrows lowered.
Background: plain light background with soft olive and cream tones, very simple.
Aspect ratio: 16:9 landscape (1672x941).
Do not draw any readable letters, words, numbers, or logos anywhere in the image; screens and papers show only simple abstract shapes, lines, check marks and round stamp marks. No photorealism, no photography, no realistic 3D.
```
