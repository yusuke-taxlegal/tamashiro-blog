# 画像引き継ぎ｜会議が終わると、議事録の下書きができている。一から書くのをやめた話

対象記事: `src/content/blog/meeting-minutes-auto-draft.md`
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

- 保存先パス: `src/assets/blog/meeting-minutes-auto-draft/hero-tamashiro-yusuke-rira-minutes-draft.webp`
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

Scene/action: Just after an online video meeting. Tamashiro Yusuke sits on the viewer-left in front of a laptop whose screen shows a video-call grid of simple silhouette tiles that is just ending. Next to the laptop, a large floating document card is filling itself in with neat lines and bullet shapes, with a soft sparkle effect (no text). Rira stands on the viewer-right holding a tablet and pointing at the document card.
Expression: Tamashiro pleasantly surprised smile; Rira gentle confident smile.
Background: tidy office meeting corner, muted coral and cream colors, no text.
Do not draw any readable letters, numbers, words, Japanese text, logos or brand marks anywhere in the image; screens and papers show only simple shapes, icons and color blocks.
Aspect ratio: 3:2 landscape (1536x1024)
```

---

## 2. 本文「議事録は、書く人の時間をいちばん食う」の中

- 保存先パス: `src/assets/blog/meeting-minutes-auto-draft/accounting-staff-late-minutes.webp`
- 用途: 本文「議事録は、書く人の時間をいちばん食う」の中
- alt文言: 総務・経理担当者が、夜の事務所でひとり議事録を書いて疲れているイメージイラスト
- 添付する正本シート: `accounting-staff-character-sheet-v1.png`
- アスペクト比: 3:2（1536x1024）。切って比率を合わせない
- 完了: - [ ]

```text
One character appears.

Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

All characters in one image keep one consistent outline weight, eye rendering and flat anime coloring. Do not blend facial features or exchange clothing between characters. No readable text, no letters, no numbers, no real company logos, no real personal information anywhere in the image. No photorealism, no photography, no realistic 3D.

Scene/action: Late at night in an office with most lights off. The accounting staff member sits alone at her desk under a desk lamp, typing on a laptop with a long blank document on the screen, while a notebook full of scribbled lines lies open beside her. A wall clock shows a late hour using only clock hands (no numbers). Papers show only abstract lines, no text.
Expression: tired, sighing
Background: dark quiet office at night, warm desk-lamp light, muted colors
Do not draw any readable letters, numbers, words, Japanese text, logos or brand marks anywhere in the image; screens and papers show only simple shapes, icons and color blocks.
Aspect ratio: 3:2 landscape (1536x1024)
```
