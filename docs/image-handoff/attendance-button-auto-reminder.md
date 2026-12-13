# 画像引き継ぎ｜出欠はボタンで、締切2日前に自動で催促（商工会青年部の事例）

- 状態：設置済み（2026-12-13 Codex CLI で生成・正本と目視で照合）

対象記事: `src/content/blog/attendance-button-auto-reminder.md`
作成日: 2026-12-12

## 状態

2枚とも未生成です。2026-12-12 に Codex CLI で生成しようとしたところ「Your workspace is out of credits」で止まったため、記事と図（HTMLから作った diagram-*.webp）だけを先に仕上げました。

## 使い方

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

Codex CLI が使えるようになったら、`~/.claude/skills/tamashiro-product-article/scripts/generate_character_image.sh -o <出力.png> -s <正本シート> -z 1536x1024 -p <プロンプトのファイル>` でも作れます（PCでは `ysk-sashie-shiage` スキル）。

正本シートの場所: `00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`

画像がそろったら：フロントマターに `heroImage` を足す → 本文のプレースホルダーを `![alt](...)` に置き換える → 本文の先頭（フロントマターの直後）に証跡コメント `<!-- product-article-character-sheets: ... -->` と `<!-- product-article-character-check: hero-and-body-verified -->` を足す → check_product_article.py → `npm run build`。

---

## 1. ヒーロー画像（フロントマターの heroImage）

- 保存先パス: `src/assets/blog/attendance-button-auto-reminder/hero-accounting-staff-rira-attendance.webp`
- 用途: ヒーロー画像（フロントマターの heroImage）
- alt文言: ヒーローのため本文に書かない（heroImage に指定）
- 添付する正本シート: `accounting-staff-character-sheet-v1.png`、`rira-character-sheet-v3.png`
- アスペクト比: 3:2（1536x1024）。切って比率を合わせない
- 完了: - [x]

```text
Two characters appear together. Keep each character identical to her own reference sheet; do not blend faces or exchange clothing.

[Character 1]
Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

[Character 2]
Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Scene/action: Inside a bright, tidy meeting room of a local business association office. The accounting staff member sits at a desk holding a smartphone toward the viewer; the phone screen shows one large green button and one gray button side by side (no text). A small stack of check-mark bubbles floats up from the phone. Rira stands next to her on the viewer-right side, holding up a small desk calendar where two day squares are circled, with a tiny bell icon ringing above it, gently explaining. On the desk: a laptop showing a simple list with check marks, a coffee cup.
Expression: accounting staff relieved, gentle smile; Rira gentle smile.
Background: soft warm beige office wall, a window with light, a whiteboard with only colored sticky notes (no text).
Do not draw any readable letters, numbers, words, Japanese text, logos or brand marks anywhere in the image; screens and papers show only simple shapes, icons and color blocks.
Aspect ratio: 3:2 landscape (1536x1024)
```

---

## 2. 本文「出欠の確認は、グループLINEだと数えにくい」の中

- 保存先パス: `src/assets/blog/attendance-button-auto-reminder/worried-business-owner-tap-button.webp`
- 用途: 本文「出欠の確認は、グループLINEだと数えにくい」の中
- alt文言: 悩める社長が、仕事の合間にスマホの出欠ボタンを押している
- 添付する正本シート: `worried-business-owner-character-sheet-v1.png`
- アスペクト比: 3:2（1536x1024）。切って比率を合わせない
- 完了: - [x]

```text
Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

Scene/action: At a small workshop / job site during a short break, the worried business owner holds a smartphone in one hand and taps a single large green button on the screen with his thumb (no text on screen). A small check-mark bubble pops up. Behind him: a workbench, a toolbox, a safety helmet hanging on a hook, wooden boards.
Expression: relieved (the canonical relieved smile, keeping his stubble and slightly tired eyes).
Background: simple warm workshop interior, soft light.
Do not draw any readable letters, numbers, words, Japanese text, logos or brand marks anywhere in the image; screens and papers show only simple shapes, icons and color blocks.
Aspect ratio: 3:2 landscape (1536x1024)
```
