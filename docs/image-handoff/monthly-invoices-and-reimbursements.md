# 画像引き継ぎ｜月次の請求書と立替の仕訳

対象記事: `src/content/blog/monthly-invoices-and-reimbursements.md`  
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

- 保存先パス: `src/assets/blog/monthly-invoices-and-reimbursements/hero-tamashiro-yusuke-accounting-staff-month-end.webp`
- 用途: ヒーロー（フロントマターの heroImage）
- alt文言: `月末の事務所で、総務・経理担当者がノートパソコンの請求書の一覧を指さし、玉城祐輔が出来上がった請求書を手に持っているイラスト`（参考。ヒーローは本文に alt を書かず、フロントマターの `heroImage` に指定する）
- 添付する正本シート: `tamashiro-yusuke-character-sheet-v5.png`、`accounting-staff-character-sheet-v1.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`
- アスペクト比: 3:2（1536x1024）。切らずにそのまま使う
- 完了: - [ ]

```text
Two characters appear in one image. Keep each character's face, hair, outfit, palette, accessories and proportions identical to their own attached sheet; do not blend faces or exchange clothing. Use one consistent outline weight and flat shading for both, matching tl-four-character-style-master-v2.png.

Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference, together with tl-four-character-style-master-v2.png as the shared rendering-style reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D. No readable text, letters, numbers, logos, bank details, stamps with characters, or personal information anywhere; documents show only abstract gray lines and simple boxes.

Scene/action: At month-end, the accounting staff member and Tamashiro stand in front of a desk with a laptop. The laptop screen shows a list of invoice cards with abstract lines. The accounting staff member points at the screen; Tamashiro holds a single finished invoice paper. A wall calendar shows the last day of the month circled (no numbers needed).
Expression: accounting staff: polite neutral turning relieved / Tamashiro: friendly broad smile
Background: bright small office background
Aspect ratio: 3:2 (1536x1024)
```

---

## 2. 本文の挿絵

- 保存先パス: `src/assets/blog/monthly-invoices-and-reimbursements/accounting-staff-receipt-check.webp`
- 用途: 本文「立替の領収書を、仕訳にする」の図のあと
- alt文言: `総務・経理担当者が机で紙の領収書をトレーに分けながら、1枚を手に取って見直しているイラスト。ノートパソコンには仕訳の表が映っている`（本文のプレースホルダーと同じ）
- 添付する正本シート: `accounting-staff-character-sheet-v1.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`
- アスペクト比: 3:2（1536x1024）。切らずにそのまま使う
- 完了: - [ ]

```text
Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D. No readable text, letters, numbers, logos, bank details, stamps with characters, or personal information anywhere; documents show only abstract gray lines and simple boxes.

Scene/action: The accounting staff member sits at a desk sorting a few paper receipts into a tray; on her laptop screen a simple two-column journal entry table with abstract lines is shown, and a small sticky note with a check mark sits on the monitor. She double-checks one receipt before confirming.
Expression: thinking, then relieved
Background: simple tidy back-office desk background
Aspect ratio: 3:2 (1536x1024)
```

---

## 画像がそろった後の手順

1. 2枚を上の保存先へ置く（リポジトリの sharp で WebP に変換する）
2. フロントマターに `heroImage: '../../assets/blog/monthly-invoices-and-reimbursements/hero-tamashiro-yusuke-accounting-staff-month-end.webp'` を足し、本文先頭のヒーロー用のプレースホルダーを消す
3. 本文の挿絵のプレースホルダーを `![alt](../../assets/blog/<slug>/<ファイル名>)` に置き換える
4. フロントマターの直後に次の2行を足す（正本と並べて目視で確かめた後だけ）
   - `<!-- product-article-character-sheets: tamashiro-yusuke-character-sheet-v5.png, accounting-staff-character-sheet-v1.png, tl-four-character-style-master-v2.png -->`
   - `<!-- product-article-character-check: hero-and-body-verified -->`
5. `python3 ~/.agents/skills/tamashiro-product-article/scripts/check_product_article.py src/content/blog/monthly-invoices-and-reimbursements.md` でエラー0件を確かめ、`npm run build` を通す
