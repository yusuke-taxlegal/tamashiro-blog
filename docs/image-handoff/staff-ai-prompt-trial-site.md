# 画像引き継ぎ｜職員が指示をコピーするだけで試せるAI体験サイト

対象記事: `src/content/blog/staff-ai-prompt-trial-site.md`
作成日: 2026-12-12

## 状態

キャラクター挿絵2枚（ヒーロー1枚・本文1枚）が未生成です。2026-12-12 に Codex CLI で生成を始めましたが、「Your workspace is out of credits」（利用枠切れ）で8枚とも止まりました。
記事本文と図（diagram-）は完成済みです。ヒーローは heroImage を省き、本文の挿絵はHTMLコメントのプレースホルダーにしてあります。

## 使い方

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

Codex CLI が使えるときは、`ysk-sashie-shiage` スキルの手順で `generate_character_image.sh` を使ってください（1枚ずつ）。

正本シートの場所: `00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`（共通画風見本は `2026-09-19_style-unified/` の中）

## 1. ヒーロー

- 保存先パス: `src/assets/blog/staff-ai-prompt-trial-site/hero-tamashiro-yusuke-accounting-staff-copy-and-try.webp`
- 用途: ヒーロー
- alt: （ヒーロー画像。alt は不要。フロントマターの heroImage に指定する）
- 添付する正本シート: tamashiro-yusuke-character-sheet-v5.png, accounting-staff-character-sheet-v1.png, tl-four-character-style-master-v2.png
- 比率: 横長 3:2（1536x1024）。切って比率を合わせない
- [ ] 生成・目視確認・設置済み

### 生成プロンプト

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

Also use the attached tl-four-character-style-master-v2.png as the shared rendering-style reference so every character shares one outline weight, eye rendering and flat shading.
Keep every character as a separate person; do not blend faces or exchange clothing. No readable text, letters or numbers anywhere in the image (screens and papers show only abstract gray lines and simple icons). No real company logos.

Scene/action: A small in-office AI hands-on session. The accounting staff member (viewer-left) sits at a laptop and presses a big copy button icon on the screen (two overlapping rectangles icon) while a small floating card with gray lines moves toward a chat window on the same screen. Tamashiro Yusuke (viewer-right) stands beside her, pointing gently at the screen and explaining.
Expression: staff pleasantly surprised; Tamashiro friendly broad smile
Background: bright small office meeting room, whiteboard with only simple abstract shapes, soft daylight
Aspect ratio: 3:2
```

## 2. 本文「変わったこと：体験のあとに、戻ってくる場所ができた」

- 保存先パス: `src/assets/blog/staff-ai-prompt-trial-site/rira-accounting-staff-saved-prompts.webp`
- 用途: 本文「変わったこと：体験のあとに、戻ってくる場所ができた」
- alt: いつもの仕事の日に、総務・経理担当者が自分の机でノートパソコンを開き、星の付いたカードを選んでいる。横で Rira🌸 が手帳を持ち、親指を立てて応援しているイラスト
- 添付する正本シート: rira-character-sheet-v3.png, accounting-staff-character-sheet-v1.png, tl-four-character-style-master-v2.png
- 比率: 横長 3:2（1536x1024）。切って比率を合わせない
- [ ] 生成・目視確認・設置済み

### 生成プロンプト

```text
Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

Also use the attached tl-four-character-style-master-v2.png as the shared rendering-style reference so every character shares one outline weight, eye rendering and flat shading.
Keep every character as a separate person; do not blend faces or exchange clothing. No readable text, letters or numbers anywhere in the image (screens and papers show only abstract gray lines and simple icons). No real company logos.

Scene/action: On a normal workday, the accounting staff member (viewer-left) sits at her own desk with a laptop showing a list of small cards, some marked with a yellow star icon, and she is opening one starred card. Beside the desk, Rira (viewer-right) stands holding a small notebook and gives a gentle thumbs-up, as if helping her find the prompt she saved.
Expression: staff calm and confident; Rira gentle smile
Background: ordinary tidy office desk with document trays, soft morning light
Aspect ratio: 3:2
```

## 画像がそろった後の手順

1. 画像を `src/assets/blog/staff-ai-prompt-trial-site/` に置く
2. フロントマターに heroImage を足す（記事冒頭のコメントに書いたパス）
3. 本文のプレースホルダーを `![alt](../../assets/blog/...)` に置き換える
4. フロントマターの直後に `<!-- product-article-character-sheets: ... -->`（上の正本シート名）と、目視確認のあと `<!-- product-article-character-check: hero-and-body-verified -->` を置く
5. `python3 ~/.agents/skills/tamashiro-product-article/scripts/check_product_article.py src/content/blog/staff-ai-prompt-trial-site.md` でエラー0件、`npm run build` の成功を確かめる
