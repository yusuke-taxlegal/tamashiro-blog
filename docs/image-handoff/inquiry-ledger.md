# 画像の引き継ぎ：inquiry-ledger

- 状態：設置済み（2026-12-13 Codex CLI で生成・正本と目視で照合）

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

2026-12-12、Codex CLI の利用枠が切れた（「Your workspace is out of credits」）ため、この記事の挿絵2枚は作れなかった。図（diagram-）はそろっている。

画像を置いたら：ヒーローはフロントマターに `heroImage` を足してコメントを消す。本文の挿絵はプレースホルダーのコメントを `![alt](../../assets/blog/<slug>/<名前>.webp)` に置き換える。記事の冒頭（フロントマターの直後）に証跡コメント2行を足す：

```md
<!-- product-article-character-sheets: rira-character-sheet-v3.png, tamashiro-yusuke-business-casual-character-sheet-v3.png, tamashiro-yusuke-character-sheet-v5.png, tl-four-character-style-master-v2.png, worried-business-owner-character-sheet-v1.png -->
<!-- product-article-character-check: hero-and-body-verified -->
```

## ヒーロー

- 保存先パス：`src/assets/blog/inquiry-ledger/hero-tamashiro-yusuke-rira-inquiry-board.webp`
- 用途：ヒーロー
- alt：名刺の束を持った玉城祐輔の横で、Rira🌸が段階ごとに並んだ相談のカードを次の列へ動かしているイラスト
- 添付する正本シート：tamashiro-yusuke-character-sheet-v5.png、2026-09-19_style-unified/tl-four-character-style-master-v2.png、tamashiro-yusuke-business-casual-character-sheet-v3.png、rira-character-sheet-v3.png（正本の場所：`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`）
- 縦横比：3:2（1536x1024）。切らずにそのまま使う
- 完了: - [x]

```text
Use tamashiro-yusuke-character-sheet-v5.png and tl-four-character-style-master-v2.png as the current identity and style references. Use the old tamashiro-yusuke-business-casual-character-sheet-v3.png ONLY for the casual clothing design, overriding its brown shoes with BLACK lace-up leather shoes. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference. Preserve the open deep-navy two-button blazer, plain white crew-neck T-shirt, matching short deep-navy trousers, and masculine black lace-up Derby shoes. Every visible full-body pose, including seated poses, must use the same compact proportions and masculine lace-up shoes. No long legs, tall or slim proportions, child identity, pumps, ballet flats, high heels, sneakers, tie, dress-shirt collar, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Two characters appear: Tamashiro Yusuke (first block) and the second character (second block). Keep each identity exactly as its own reference; do not blend faces or swap clothing. Absolutely no readable text, letters, numbers, or logos anywhere in the image; any screens, papers, or cards show only simple abstract shapes, icons, and colored blocks. No photorealism, no photography, no realistic 3D.

Scene/action: Tamashiro Yusuke holds a small stack of blank business cards. Rira stands beside a large board with several columns of small colored cards moving left to right (like a simple kanban board of inquiries), all blank abstract shapes. She places one card into the next column.
Expression/pose: Tamashiro: friendly broad smile. Rira: gentle smile.
Background: Clean bright office, olive green and cream palette, simple background.
Aspect ratio: 3:2
```

## 本文「名刺交換のあとの「あの相談、どうなった？」」

- 保存先パス：`src/assets/blog/inquiry-ledger/worried-business-owner-business-cards.webp`
- 用途：本文「名刺交換のあとの「あの相談、どうなった？」」
- alt：悩める社長が、机に散らばった名刺とメモの山から1枚を持ち上げ、その人から何の相談を受けたか思い出せずに困っているイラスト
- 添付する正本シート：worried-business-owner-character-sheet-v1.png（正本の場所：`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`）
- 縦横比：3:2（1536x1024）。切らずにそのまま使う
- 完了: - [x]

```text
Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

Absolutely no readable text, letters, numbers, or logos anywhere in the image; any screens, papers, or cards show only simple abstract shapes, icons, and colored blocks. No photorealism, no photography, no realistic 3D.

Scene/action: The worried business owner sits at a desk covered with a messy pile of blank business cards and scattered memo papers. He holds one card up and stares at it, trying to remember what that person had asked him about. A small thought bubble above his head contains only a question mark shape.
Expression/pose: worried
Background: Simple office desk, soft cream background.
Aspect ratio: 3:2
```
