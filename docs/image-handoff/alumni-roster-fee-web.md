# 画像引き継ぎ｜同窓会の名簿集めと会費の確認を、Webでまとめた話

- 状態：設置済み（2026-12-13 Codex CLI で生成・正本と目視で照合）

対象記事: `src/content/blog/alumni-roster-fee-web.md`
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

- 保存先パス: `src/assets/blog/alumni-roster-fee-web/hero-tamashiro-yusuke-rira-reunion.webp`
- 用途: ヒーロー画像（フロントマターの heroImage）
- alt文言: ヒーローのため本文に書かない（heroImage に指定）
- 添付する正本シート: `tamashiro-yusuke-character-sheet-v5.png`、`rira-character-sheet-v3.png`
- アスペクト比: 3:2（1536x1024）。切って比率を合わせない
- 完了: - [x]

```text
Two characters appear together. Keep each character identical to his or her own reference sheet; do not blend faces or exchange clothing.

[Character 1]
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

[Character 2]
Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Scene/action: A cheerful reception table at the entrance of a reunion party hall. Tamashiro Yusuke stands behind the table on the viewer-left, opening his hand toward a large smartphone stand on the table whose screen shows a simple form with a green button (no text). Rira stands on the viewer-right holding a tablet showing a simple list with check marks. A few small envelope icons float above, as if registration confirmation emails are flying out. On the table: name-tag holders without text, a small flower vase.
Expression: Tamashiro friendly broad smile; Rira delighted.
Background: party hall entrance with soft garlands and balloons in muted colors, no text banners.
Do not draw any readable letters, numbers, words, Japanese text, logos or brand marks anywhere in the image; screens and papers show only simple shapes, icons and color blocks.
Aspect ratio: 3:2 landscape (1536x1024)
```

---

## 2. 本文「幹事の手は、名簿集めと会費の確認で止まる」の中

- 保存先パス: `src/assets/blog/alumni-roster-fee-web/worried-business-owner-reunion-roster.webp`
- 用途: 本文「幹事の手は、名簿集めと会費の確認で止まる」の中
- alt文言: 同窓会の幹事を引き受けた悩める社長が、スマホのトークと古い名簿を前に困っている
- 添付する正本シート: `worried-business-owner-character-sheet-v1.png`
- アスペクト比: 3:2（1536x1024）。切って比率を合わせない
- 完了: - [x]

```text
Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

Scene/action: At home at night, the worried business owner, acting as a volunteer organizer of a high-school reunion, sits on a floor cushion at a low table. He looks at his smartphone, which shows many overlapping chat bubbles (no text), while an old printed class list with many blank rows and hand-written marks lies on the table, plus a pen and a mug. Several small chat-bubble icons float around his head.
Expression: stressed but not crying (the canonical worried face with sweat drop).
Background: simple Japanese living room at night, warm lamp.
Do not draw any readable letters, numbers, words, Japanese text, logos or brand marks anywhere in the image; screens and papers show only simple shapes, icons and color blocks.
Aspect ratio: 3:2 landscape (1536x1024)
```
