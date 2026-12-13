# 画像ハンドオフ：stalled-case-morning-alert

- 状態：設置済み（2026-12-14 Gemini API の Nano Banana 2 で生成・正本と目視で照合）

2026-12-12、記事を書いたときに Codex CLI の利用枠が切れていた（「workspace is out of credits」）ため、キャラクター挿絵2枚を引き継ぎます。図（screen-・diagram-）は作って置いてあります。

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

画像がそろったら：heroImage をフロントマターに足す → 本文のプレースホルダーのコメントを画像の行に置き換える → frontmatter の直後に証跡コメント（`<!-- product-article-character-sheets: ... -->` と `<!-- product-article-character-check: hero-and-body-verified -->`）を足す → 機械検査 → `npm run build`。

正本シートの場所：`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`（共通画風の見本は `2026-09-19_style-unified/tl-four-character-style-master-v2.png`）

## ヒーロー

- 保存先パス: `src/assets/blog/stalled-case-morning-alert/hero-rira-tamashiro-yusuke-morning-alert.webp`
- 用途: ヒーロー
- alt: 朝9時の事務所で、Rira🌸がチャットに届いた止まっている案件のカードを見せ、玉城祐輔がその1枚を指さしているイラスト
- 添付する正本シート: rira-character-sheet-v3.png、tamashiro-yusuke-character-sheet-v5.png、tl-four-character-style-master-v2.png
- 完了: - [x]

```text
Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Two characters in one image: Rira (from rira-character-sheet-v3.png) and Tamashiro Yusuke (from tamashiro-yusuke-character-sheet-v5.png, style from tl-four-character-style-master-v2.png). Keep each identity separate; do not blend features or swap clothing.
Scene/action: Morning in a small Japanese professional office with a wall clock showing 9:00. Rira stands on the viewer-left and holds up a large simple chat bubble panel containing only three short blank colored cards (one red-tinted, two yellow-tinted) with no readable text. Tamashiro stands on the viewer-right holding a coffee mug in one hand and pointing at the red card with the other, looking relieved and focused. Behind them, a tall pile of neat case folders sits quietly on a shelf, out of focus.
Expression: Rira gentle smile; Tamashiro friendly broad smile.
Background: bright, clean office interior in soft warm colors, morning sunlight through a window. No readable text, no logos, no real company names.
Aspect ratio: 3:2
```

## 本文「案件が止まっていても、誰も気づかない」

- 保存先パス: `src/assets/blog/stalled-case-morning-alert/worried-business-owner-buried-case.webp`
- 用途: 本文「案件が止まっていても、誰も気づかない」
- alt: 悩める社長が、机に積み上がった案件のファイルの中から、長く手つかずだったほこりをかぶった1冊を見つけて困っているイラスト
- 添付する正本シート: worried-business-owner-character-sheet-v1.png
- 完了: - [x]

```text
Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

Scene/action: The worried business owner sits at a desk buried under many stacked case folders and paper files of different colors. He holds one dusty folder at the bottom of a stack with a puzzled look, as if realizing this one has not moved for a long time. A small spiderweb and a little dust on that one folder. Several other folders have colorful sticky tabs. No readable text anywhere.
Expression: worried
Background: small cluttered office, soft warm lighting. No logos, no readable text.
Aspect ratio: 3:2
```
