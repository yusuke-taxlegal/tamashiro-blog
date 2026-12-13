# 画像引き継ぎ｜相談の録音を渡すと、AI秘書が宿題と期日を追いかける

- 状態：設置済み（2026-12-13 Codex CLI で生成・正本と目視で照合）

対象記事: `src/content/blog/consultation-recording-followup.md`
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

- 保存先パス: `src/assets/blog/consultation-recording-followup/hero-tamashiro-yusuke-rira-recording-to-tasks.webp`
- 用途: ヒーロー
- alt: （ヒーロー画像。alt は不要。フロントマターの heroImage に指定する）
- 添付する正本シート: tamashiro-yusuke-character-sheet-v5.png, rira-character-sheet-v3.png, tl-four-character-style-master-v2.png
- 比率: 横長 3:2（1536x1024）。切って比率を合わせない
- [x] 生成・目視確認・設置済み

### 生成プロンプト

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Also use the attached tl-four-character-style-master-v2.png as the shared rendering-style reference so every character shares one outline weight, eye rendering and flat shading.
Keep every character as a separate person; do not blend faces or exchange clothing. No readable text, letters or numbers anywhere in the image (screens and papers show only abstract gray lines and simple icons). No real company logos.

Scene/action: Tamashiro Yusuke (viewer-left) walks out of a meeting, holding up his smartphone, which shows a simple audio waveform icon. A gentle arrow of light flows from the phone to Rira (viewer-right), who catches it and turns it into three neat blank task cards with check boxes and a small desk calendar with one date circled.
Expression: Tamashiro relieved friendly smile; Rira determined gentle smile
Background: bright hallway of a small office, soft daylight, uncluttered
Aspect ratio: 3:2
```

## 2. 本文「知らせは、朝のまとめと期日の当日だけにした」

- 保存先パス: `src/assets/blog/consultation-recording-followup/tamashiro-yusuke-rira-too-many-notifications.webp`
- 用途: 本文「知らせは、朝のまとめと期日の当日だけにした」
- alt: 早朝の机で、玉城祐輔がたくさんの知らせの吹き出しとベルに囲まれたスマホを見て苦笑いしている。横で Rira🌸 が大きなベルを手で押さえて静かにし、もう片方の手に1枚のカードを持っているイラスト
- 添付する正本シート: tamashiro-yusuke-character-sheet-v5.png, rira-character-sheet-v3.png, tl-four-character-style-master-v2.png
- 比率: 横長 3:2（1536x1024）。切って比率を合わせない
- [x] 生成・目視確認・設置済み

### 生成プロンプト

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Also use the attached tl-four-character-style-master-v2.png as the shared rendering-style reference so every character shares one outline weight, eye rendering and flat shading.
Keep every character as a separate person; do not blend faces or exchange clothing. No readable text, letters or numbers anywhere in the image (screens and papers show only abstract gray lines and simple icons). No real company logos.

Scene/action: Tamashiro Yusuke (viewer-left) sits at his desk early in the morning, looking at his smartphone buzzing with many stacked blank notification bubbles and small bell icons around it. Rira (viewer-right) stands beside him and gently presses down on a big bell icon to quiet it, holding a single neat card in her other hand.
Expression: Tamashiro tired wry smile; Rira apologetic gentle smile
Background: home office desk by a window with early morning light, coffee mug
Aspect ratio: 3:2
```

## 画像がそろった後の手順

1. 画像を `src/assets/blog/consultation-recording-followup/` に置く
2. フロントマターに heroImage を足す（記事冒頭のコメントに書いたパス）
3. 本文のプレースホルダーを `![alt](../../assets/blog/...)` に置き換える
4. フロントマターの直後に `<!-- product-article-character-sheets: ... -->`（上の正本シート名）と、目視確認のあと `<!-- product-article-character-check: hero-and-body-verified -->` を置く
5. `python3 ~/.agents/skills/tamashiro-product-article/scripts/check_product_article.py src/content/blog/consultation-recording-followup.md` でエラー0件、`npm run build` の成功を確かめる
