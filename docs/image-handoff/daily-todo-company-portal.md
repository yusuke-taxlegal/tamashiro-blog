# 画像引き継ぎ｜お客様ごとの段取り、頭で覚えていませんか？毎朝「今日やること」が届く社内ポータル

対象記事: `src/content/blog/daily-todo-company-portal.md`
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

- 保存先パス: `src/assets/blog/daily-todo-company-portal/hero-tamashiro-yusuke-rira-morning-todo.webp`
- 用途: ヒーロー画像（フロントマターの heroImage）
- alt文言: ヒーローのため本文に書かない（heroImage に指定）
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

Scene/action: A bright small office in the morning with soft sunlight through the window. Tamashiro Yusuke stands on the viewer-left holding a coffee cup and looking at an open laptop on the desk; the laptop screen shows a simple card with a short checklist of three rows with check-box icons (no text). Rira stands on the viewer-right, opening her hand toward the screen as if presenting today's list. A small envelope icon floats above the laptop, as if a morning email has just arrived.
Expression: Tamashiro relaxed friendly smile; Rira cheerful and helpful.
Background: calm office with a plant and a window, warm morning light, muted olive and cream colors, no text.
Do not draw any readable letters, numbers, words, Japanese text, logos or brand marks anywhere in the image; screens and papers show only simple shapes, icons and color blocks.
Aspect ratio: 3:2 landscape (1536x1024)
```

---

## 2. 本文「締切の前の日に、催促を思い出していた」の中

- 保存先パス: `src/assets/blog/daily-todo-company-portal/accounting-staff-scattered-tools.webp`
- 用途: 本文「締切の前の日に、催促を思い出していた」の中
- alt文言: 総務・経理担当者が、メール・表計算・請求書・予定表の画面に囲まれて困っているイメージイラスト
- 添付する正本シート: `accounting-staff-character-sheet-v1.png`
- アスペクト比: 3:2（1536x1024）。切って比率を合わせない
- 完了: - [ ]

```text
One character appears.

Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

All characters in one image keep one consistent outline weight, eye rendering and flat anime coloring. Do not blend facial features or exchange clothing between characters. No readable text, no letters, no numbers, no real company logos, no real personal information anywhere in the image. No photorealism, no photography, no realistic 3D.

Scene/action: The accounting staff member sits at an office desk, surrounded by several floating computer windows that overlap in a messy way: an email window, a spreadsheet grid, an invoice-like sheet, and a calendar window, plus a few sticky notes on the monitor edge. She holds a pen and looks from one window to another, unsure which to handle first. All windows show only abstract lines, boxes and icons, no text.
Expression: worried and a little overwhelmed
Background: plain small office, soft muted colors
Do not draw any readable letters, numbers, words, Japanese text, logos or brand marks anywhere in the image; screens and papers show only simple shapes, icons and color blocks.
Aspect ratio: 3:2 landscape (1536x1024)
```
