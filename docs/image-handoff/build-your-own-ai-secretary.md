# 画像引き継ぎ｜11の質問に答えるだけでAI秘書を作る

- 状態：設置済み（2026-12-13 Codex CLI で生成・正本と目視で照合）

対象記事: `src/content/blog/build-your-own-ai-secretary.md`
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

- 保存先パス: `src/assets/blog/build-your-own-ai-secretary/hero-rira-worried-business-owner-answering-questions.webp`
- 用途: ヒーロー
- alt: （ヒーロー画像。alt は不要。フロントマターの heroImage に指定する）
- 添付する正本シート: rira-character-sheet-v3.png, worried-business-owner-character-sheet-v1.png, tl-four-character-style-master-v2.png
- 比率: 横長 3:2（1536x1024）。切って比率を合わせない
- [x] 生成・目視確認・設置済み

### 生成プロンプト

```text
Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

Also use the attached tl-four-character-style-master-v2.png as the shared rendering-style reference so every character shares one outline weight, eye rendering and flat shading.
Keep every character as a separate person; do not blend faces or exchange clothing. No readable text, letters or numbers anywhere in the image (screens and papers show only abstract gray lines and simple icons). No real company logos.

Scene/action: The worried business owner (viewer-left) sits on a stool in his small workshop holding a smartphone and typing an answer. A large speech bubble rises from the phone containing only a question mark icon. Rira (viewer-right) appears beside him, holding a clipboard with a few blank check lines, asking him questions one at a time in a friendly way.
Expression: owner thinking, then slightly relieved; Rira gentle smile
Background: tidy small workshop with shelves of boxes and tools, warm light
Aspect ratio: 3:2
```

## 2. 本文「できた設定は、プロジェクトに保存して使う」

- 保存先パス: `src/assets/blog/build-your-own-ai-secretary/tamashiro-yusuke-worried-business-owner-seminar-result.webp`
- 用途: 本文「できた設定は、プロジェクトに保存して使う」
- alt: セミナーの会場で、席に座った悩める社長がスマホの画面を掲げて、できあがったAI秘書の設定を見せている。横に立つ玉城祐輔がのぞき込んで、親指を立てているイラスト
- 添付する正本シート: tamashiro-yusuke-character-sheet-v5.png, worried-business-owner-character-sheet-v1.png, tl-four-character-style-master-v2.png
- 比率: 横長 3:2（1536x1024）。切って比率を合わせない
- [x] 生成・目視確認・設置済み

### 生成プロンプト

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

Also use the attached tl-four-character-style-master-v2.png as the shared rendering-style reference so every character shares one outline weight, eye rendering and flat shading.
Keep every character as a separate person; do not blend faces or exchange clothing. No readable text, letters or numbers anywhere in the image (screens and papers show only abstract gray lines and simple icons). No real company logos.

Scene/action: A small seminar room with long tables. The worried business owner (viewer-left), seated, holds up his smartphone to show Tamashiro Yusuke the finished result: the phone screen shows a neat card with gray lines and a small folder icon. Tamashiro (viewer-right), standing beside the table, leans in and gives a thumbs-up.
Expression: owner relieved and happy; Tamashiro friendly broad tooth-showing smile
Background: seminar room with a blank projector screen and a few empty chairs, soft light
Aspect ratio: 3:2
```

## 画像がそろった後の手順

1. 画像を `src/assets/blog/build-your-own-ai-secretary/` に置く
2. フロントマターに heroImage を足す（記事冒頭のコメントに書いたパス）
3. 本文のプレースホルダーを `![alt](../../assets/blog/...)` に置き換える
4. フロントマターの直後に `<!-- product-article-character-sheets: ... -->`（上の正本シート名）と、目視確認のあと `<!-- product-article-character-check: hero-and-body-verified -->` を置く
5. `python3 ~/.agents/skills/tamashiro-product-article/scripts/check_product_article.py src/content/blog/build-your-own-ai-secretary.md` でエラー0件、`npm run build` の成功を確かめる
