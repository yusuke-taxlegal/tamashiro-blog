# 画像ハンドオフ：review-meeting-transcript-sorting

- 状態：設置済み（2026-12-14 Gemini API の Nano Banana 2 で生成・正本と目視で照合）

2026-12-12、記事を書いたときに Codex CLI の利用枠が切れていた（「workspace is out of credits」）ため、キャラクター挿絵2枚を引き継ぎます。図（screen-・diagram-）は作って置いてあります。

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

画像がそろったら：heroImage をフロントマターに足す → 本文のプレースホルダーのコメントを画像の行に置き換える → frontmatter の直後に証跡コメント（`<!-- product-article-character-sheets: ... -->` と `<!-- product-article-character-check: hero-and-body-verified -->`）を足す → 機械検査 → `npm run build`。

正本シートの場所：`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`（共通画風の見本は `2026-09-19_style-unified/tl-four-character-style-master-v2.png`）

## ヒーロー

- 保存先パス: `src/assets/blog/review-meeting-transcript-sorting/hero-tamashiro-yusuke-rira-transcript-sorting.webp`
- 用途: ヒーロー
- alt: 会議のあと、Rira🌸が長い文字起こしの紙を短く切って色の違うトレーに仕分け、玉城祐輔がその1枚を手に取って確かめているイラスト
- 添付する正本シート: tamashiro-yusuke-character-sheet-v5.png、rira-character-sheet-v3.png、tl-four-character-style-master-v2.png
- 完了: - [x]

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Two characters in one image: Tamashiro Yusuke (from tamashiro-yusuke-character-sheet-v5.png, style from tl-four-character-style-master-v2.png) and Rira (from rira-character-sheet-v3.png). Keep each identity separate; do not blend features or swap clothing.
Scene/action: After a meeting, a very long paper scroll of a meeting transcript (only gray lines, no readable text) flows across a table. Rira on the viewer-right cuts the scroll into short strips and sorts them into three labeled-by-color trays (blue, green, orange, no text). Tamashiro on the viewer-left holds one short strip and nods, checking it.
Expression: Tamashiro friendly smile; Rira gentle smile.
Background: simple meeting room with a whiteboard (blank), soft light. No readable text, no logos.
Aspect ratio: 3:2
```

## 本文「会議のあと、長い文字起こしが残る」

- 保存先パス: `src/assets/blog/review-meeting-transcript-sorting/tamashiro-yusuke-long-transcript.webp`
- 用途: 本文「会議のあと、長い文字起こしが残る」
- alt: 夜の会議室で、玉城祐輔が床まで垂れた長い文字起こしの紙を持ち、どの発言がどの議案のものかを考えて頭をかいているイラスト
- 添付する正本シート: tamashiro-yusuke-character-sheet-v5.png、tl-four-character-style-master-v2.png
- 完了: - [x]

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Style reference: also follow tl-four-character-style-master-v2.png for the shared drawing style.
Scene/action: Tamashiro Yusuke sits at a meeting table late in the evening, holding a very long printed transcript that unrolls down to the floor and piles up (only gray lines, no readable text). Beside him, an open laptop and an empty spreadsheet-like grid on paper. He scratches his head, wondering which remark belongs to which agenda item.
Expression/pose: thinking, slightly troubled.
Background: meeting room in the evening, warm lamp light. No readable text, no logos.
Aspect ratio: 3:2
```
