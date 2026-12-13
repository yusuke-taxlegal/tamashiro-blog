# 画像引き継ぎ｜専門家相談の報告書を、文字起こしから作る

- 状態：設置済み（2026-12-13 Codex CLI で生成・正本と目視で照合）

対象記事: `src/content/blog/consultation-report-from-transcript.md`  
作成日: 2026-12-12

## 状態

記事と図（diagram-）は設置済みです。キャラクターの挿絵2枚（ヒーロー1枚・本文1枚）は、Codex CLI の画像生成が ChatGPT の利用枠切れ（workspace is out of credits）で止まったため、まだ作っていません。記事ではヒーローを省き、挿絵の場所はHTMLコメントのプレースホルダーにしています。

## 使い方

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

Codex CLI の枠が戻っていれば、`~/.claude/skills/tamashiro-product-article/scripts/generate_character_image.sh` に下の正本シートを `-s`、プロンプトのファイルを `-p` で渡して作れます（サイズ 1536x1024）。

正本シートの場所: `00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`

画像には、読める文字・数字・ロゴ・口座や印影の文字を入れません（プロンプトの中で止めています）。

---

## 1. ヒーロー画像

- 保存先パス: `src/assets/blog/consultation-report-from-transcript/hero-tamashiro-yusuke-worried-business-owner-consultation.webp`
- 用途: ヒーロー（フロントマターの heroImage）
- alt文言: `商工会の相談室で、悩める社長が困りごとを話し、玉城祐輔がうなずきながらメモを取っているイラスト。机の上に録音機が置かれている`（参考。ヒーローは本文に alt を書かず、フロントマターの `heroImage` に指定する）
- 添付する正本シート: `tamashiro-yusuke-character-sheet-v5.png`、`worried-business-owner-character-sheet-v1.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`
- アスペクト比: 3:2（1536x1024）。切らずにそのまま使う
- 完了: - [x]

```text
Two characters appear in one image. Keep each character's face, hair, outfit, palette, accessories and proportions identical to their own attached sheet; do not blend faces or exchange clothing. Use one consistent outline weight and flat shading for both, matching tl-four-character-style-master-v2.png.

Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference, together with tl-four-character-style-master-v2.png as the shared rendering-style reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D. No readable text, letters, numbers, logos, bank details, stamps with characters, or personal information anywhere; documents show only abstract gray lines and simple boxes.

Scene/action: At a consultation table in a small chamber-of-commerce meeting room, the worried business owner explains his situation while Tamashiro listens and nods, taking notes. A small voice recorder sits on the table between them, with a red recording light.
Expression: owner: worried but talking openly / Tamashiro: attentive warm smile
Background: simple meeting room with a whiteboard (blank) and a window, soft colors
Aspect ratio: 3:2 (1536x1024)
```

---

## 2. 本文の挿絵

- 保存先パス: `src/assets/blog/consultation-report-from-transcript/tamashiro-yusuke-rira-report-check.webp`
- 用途: 本文「名前と中身は、必ず人が確かめる」の冒頭
- alt文言: `玉城祐輔が夕方の事務所でノートパソコンの報告書の表を見ていて、横でRiraが文字起こしの入ったタブレットを差し出しているイラスト。机の上には3つの項目にチェックの付いた確認表がある`（本文のプレースホルダーと同じ）
- 添付する正本シート: `tamashiro-yusuke-character-sheet-v5.png`、`rira-character-sheet-v3.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`
- アスペクト比: 3:2（1536x1024）。切らずにそのまま使う
- 完了: - [x]

```text
Two characters appear in one image. Keep each character's face, hair, outfit, palette, accessories and proportions identical to their own attached sheet; do not blend faces or exchange clothing. Use one consistent outline weight and flat shading for both, matching tl-four-character-style-master-v2.png.

Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference, together with tl-four-character-style-master-v2.png as the shared rendering-style reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D. No readable text, letters, numbers, logos, bank details, stamps with characters, or personal information anywhere; documents show only abstract gray lines and simple boxes.

Scene/action: Tamashiro sits at a laptop in his office after the consultation. On the screen is a spreadsheet-like report form with abstract gray lines. Rira stands at viewer-right holding a tablet that shows transcribed text as abstract lines, handing the material over. A paper checklist with three check marks is on the desk.
Expression: Tamashiro: relieved smile / Rira: delighted
Background: calm evening office, warm lamp light
Aspect ratio: 3:2 (1536x1024)
```

---

## 画像がそろった後の手順

1. 2枚を上の保存先へ置く（リポジトリの sharp で WebP に変換する）
2. フロントマターに `heroImage: '../../assets/blog/consultation-report-from-transcript/hero-tamashiro-yusuke-worried-business-owner-consultation.webp'` を足し、本文先頭のヒーロー用のプレースホルダーを消す
3. 本文の挿絵のプレースホルダーを `![alt](../../assets/blog/<slug>/<ファイル名>)` に置き換える
4. フロントマターの直後に次の2行を足す（正本と並べて目視で確かめた後だけ）
   - `<!-- product-article-character-sheets: tamashiro-yusuke-character-sheet-v5.png, worried-business-owner-character-sheet-v1.png, tl-four-character-style-master-v2.png, rira-character-sheet-v3.png -->`
   - `<!-- product-article-character-check: hero-and-body-verified -->`
5. `python3 ~/.agents/skills/tamashiro-product-article/scripts/check_product_article.py src/content/blog/consultation-report-from-transcript.md` でエラー0件を確かめ、`npm run build` を通す
