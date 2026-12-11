# 画像引き継ぎ｜毎月の財務面談、準備が「数字を写す作業」になっていませんか？

対象記事: `src/content/blog/monthly-finance-meeting-prep.md`
作成日: 2026-12-12

## 状態

2枚とも未生成です。2026-12-12 に Codex CLI で生成しようとしたところ「Your workspace is out of credits」で止まったため、記事と図（HTMLから作った diagram-*.webp・screen-*.webp）だけを先に仕上げました。

## 使い方

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

Codex CLI が使えるようになったら、`~/.claude/skills/tamashiro-product-article/scripts/generate_character_image.sh -o <出力.png> -s <正本シート> -z 1536x1024 -p <プロンプトのファイル>` でも作れます（PCでは `ysk-sashie-shiage` スキル）。

正本シートの場所: `00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`

画像がそろったら：フロントマターに `heroImage` を足す → 本文のプレースホルダーを `![alt](...)` に置き換える → 本文の先頭（フロントマターの直後）に証跡コメント `<!-- product-article-character-sheets: ... -->` と `<!-- product-article-character-check: hero-and-body-verified -->` を足す → check_product_article.py → `npm run build`。

---

## 1. ヒーロー画像（フロントマターの heroImage）

- 保存先パス: `src/assets/blog/monthly-finance-meeting-prep/hero-tamashiro-yusuke-worried-business-owner-monthly-meeting.webp`
- 用途: ヒーロー画像（フロントマターの heroImage）
- alt文言: ヒーローのため本文に書かない（heroImage に指定）
- 添付する正本シート: `tamashiro-yusuke-character-sheet-v5.png`、`worried-business-owner-character-sheet-v1.png`
- アスペクト比: 3:2（1536x1024）。切って比率を合わせない
- 完了: - [ ]

```text
Two characters appear together. Keep each character identical to his or her own reference sheet; do not blend faces or exchange clothing.

[Character 1]
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

[Character 2]
Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

All characters in one image keep one consistent outline weight, eye rendering and flat anime coloring. Do not blend facial features or exchange clothing between characters. No readable text, no letters, no numbers, no real company logos, no real personal information anywhere in the image. No photorealism, no photography, no realistic 3D.

Scene/action: A monthly meeting at a small round table. Tamashiro Yusuke sits on the viewer-left and points with an open hand at a tablet standing on the table that shows a simple bar chart and a line chart (no numbers, no text). The business owner sits on the viewer-right, leaning in to look at the chart with interest. A few printed report sheets with chart shapes lie on the table.
Expression: Tamashiro friendly explaining smile; business owner relieved and interested.
Background: calm meeting room with a window, muted navy and cream colors, no text.
Do not draw any readable letters, numbers, words, Japanese text, logos or brand marks anywhere in the image; screens and papers show only simple shapes, icons and color blocks.
Aspect ratio: 3:2 landscape (1536x1024)
```

---

## 2. 本文「人が確かめてから、面談資料にする」の中

- 保存先パス: `src/assets/blog/monthly-finance-meeting-prep/tamashiro-yusuke-rira-checking-draft.webp`
- 用途: 本文「人が確かめてから、面談資料にする」の中
- alt文言: 玉城祐輔が黄色い付せんの付いた下書きを確かめ、隣でRiraが見守っているイメージイラスト
- 添付する正本シート: `tamashiro-yusuke-character-sheet-v5.png`、`rira-character-sheet-v3.png`
- アスペクト比: 3:2（1536x1024）。切って比率を合わせない
- 完了: - [ ]

```text
Two characters appear together. Keep each character identical to his or her own reference sheet; do not blend faces or exchange clothing.

[Character 1]
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

[Character 2]
Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

All characters in one image keep one consistent outline weight, eye rendering and flat anime coloring. Do not blend facial features or exchange clothing between characters. No readable text, no letters, no numbers, no real company logos, no real personal information anywhere in the image. No photorealism, no photography, no realistic 3D.

Scene/action: At a desk, Tamashiro Yusuke on the viewer-left holds a printed draft report with chart shapes and lines, and checks it carefully with a pen; two or three small yellow sticky flags are attached to parts of the draft that need checking. Rira stands on the viewer-right beside him holding a tablet, watching and ready to help. Papers show only abstract lines and chart shapes, no text.
Expression: Tamashiro focused and careful; Rira attentive gentle smile.
Background: tidy office desk, muted navy and cream colors
Do not draw any readable letters, numbers, words, Japanese text, logos or brand marks anywhere in the image; screens and papers show only simple shapes, icons and color blocks.
Aspect ratio: 3:2 landscape (1536x1024)
```
