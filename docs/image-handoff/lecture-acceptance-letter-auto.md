# 画像引き継ぎ｜講師依頼の承諾書を、依頼書から自動で作る

対象記事: `src/content/blog/lecture-acceptance-letter-auto.md`  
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

- 保存先パス: `src/assets/blog/lecture-acceptance-letter-auto/hero-tamashiro-yusuke-rira-acceptance-letter.webp`
- 用途: ヒーロー（フロントマターの heroImage）
- alt文言: `玉城祐輔が机のノートパソコンの前で出来上がった承諾書を見ていて、横でRiraが確認表を持って承諾書を指さしているイラスト`（参考。ヒーローは本文に alt を書かず、フロントマターの `heroImage` に指定する）
- 添付する正本シート: `tamashiro-yusuke-character-sheet-v5.png`、`rira-character-sheet-v3.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`
- アスペクト比: 3:2（1536x1024）。切らずにそのまま使う
- 完了: - [ ]

```text
Two characters appear in one image. Keep each character's face, hair, outfit, palette, accessories and proportions identical to their own attached sheet; do not blend faces or exchange clothing. Use one consistent outline weight and flat shading for both, matching tl-four-character-style-master-v2.png.

Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference, together with tl-four-character-style-master-v2.png as the shared rendering-style reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D. No readable text, letters, numbers, logos, bank details, stamps with characters, or personal information anywhere; documents show only abstract gray lines and simple boxes.

Scene/action: Tamashiro sits at a small office desk with a laptop. On the desk lie a request letter on paper and, next to it, a neat finished reply document with a small round red seal mark (no characters inside). Rira stands beside the desk at viewer-right, holding a small clipboard checklist and pointing at the finished document. Tamashiro looks relaxed and pleased.
Expression: Tamashiro: friendly broad smile / Rira: gentle smile
Background: soft cream office background with a window and a plant, uncluttered
Aspect ratio: 3:2 (1536x1024)
```

---

## 2. 本文の挿絵

- 保存先パス: `src/assets/blog/lecture-acceptance-letter-auto/tamashiro-yusuke-check-before-send.webp`
- 用途: 本文「送る前に、読み取った中身を必ず人が見る」の冒頭
- alt文言: `玉城祐輔が、印刷した承諾書と依頼書を両手に持ち、日付と番号の欄を見比べているイラスト。後ろの机のノートパソコンには、同じ承諾書の下書きが映っている`（本文のプレースホルダーと同じ）
- 添付する正本シート: `tamashiro-yusuke-character-sheet-v5.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`
- アスペクト比: 3:2（1536x1024）。切らずにそのまま使う
- 完了: - [ ]

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference, together with tl-four-character-style-master-v2.png as the shared rendering-style reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D. No readable text, letters, numbers, logos, bank details, stamps with characters, or personal information anywhere; documents show only abstract gray lines and simple boxes.

Scene/action: Tamashiro stands holding a printed reply document at eye level and compares it carefully with a request letter in his other hand, checking the date and number area before sending; a laptop on the desk behind him shows a preview of the same document.
Expression: focused, careful, slight smile
Background: simple light office desk background
Aspect ratio: 3:2 (1536x1024)
```

---

## 画像がそろった後の手順

1. 2枚を上の保存先へ置く（リポジトリの sharp で WebP に変換する）
2. フロントマターに `heroImage: '../../assets/blog/lecture-acceptance-letter-auto/hero-tamashiro-yusuke-rira-acceptance-letter.webp'` を足し、本文先頭のヒーロー用のプレースホルダーを消す
3. 本文の挿絵のプレースホルダーを `![alt](../../assets/blog/<slug>/<ファイル名>)` に置き換える
4. フロントマターの直後に次の2行を足す（正本と並べて目視で確かめた後だけ）
   - `<!-- product-article-character-sheets: tamashiro-yusuke-character-sheet-v5.png, rira-character-sheet-v3.png, tl-four-character-style-master-v2.png -->`
   - `<!-- product-article-character-check: hero-and-body-verified -->`
5. `python3 ~/.agents/skills/tamashiro-product-article/scripts/check_product_article.py src/content/blog/lecture-acceptance-letter-auto.md` でエラー0件を確かめ、`npm run build` を通す
