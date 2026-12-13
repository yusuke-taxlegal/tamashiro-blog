# 画像の引き継ぎ：office-morning-task-mail

- 状態：設置済み（2026-12-14 Gemini API の Nano Banana 2 で生成・正本と目視で照合）

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

2026-12-12 に記事を書いた時点で、Codex CLI の画像生成が「workspace is out of credits」（利用枠切れ）で止まっていたため、キャラクター挿絵2枚を引き継ぎます。図（diagram-・screen-）は作成済みです。

画像を置いたら：フロントマターに `heroImage` を足す → 本文のプレースホルダーを `![alt](...)` に置き換える → 記事冒頭に証跡コメント（`product-article-character-sheets:` に使った正本をカンマ区切り、`product-article-character-check: hero-and-body-verified`）を足す → check_product_article.py → `npm run build`。

## ヒーロー

- 保存先パス: `src/assets/blog/office-morning-task-mail/hero-rira-worried-business-owner-morning-mail.webp`
- 用途: ヒーロー
- alt: 朝の事務所で、Rira🌸がパソコンから出てきた封筒を悩める社長のマサさんに手渡し、マサさんがほっとしているイラスト
- 添付する正本シート: `rira-character-sheet-v3.png`、`worried-business-owner-character-sheet-v1.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`
- 比率: 3:2（1536x1024）
- 完了: - [x]

```text
Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

Also use tl-four-character-style-master-v2.png as the shared drawing-style reference. No readable text, letters, numbers, logos or brand marks anywhere in the image.

Scene/action: Early morning in a small office. Rira hands the worried business owner a large friendly envelope icon that floats out of a laptop screen like a morning mail notification. On the wall a simple calendar has one day circled (no numbers or text). The owner takes the envelope and looks relieved, as if he just avoided forgetting something.
Expression: Rira gentle smile / owner relieved
Background: small office with a window and soft morning sunlight, a mug of coffee, uncluttered
Aspect ratio: 3:2 (1536x1024)
```

## 本文「「成功」が並んでいても、メールは届いていなかった」

- 保存先パス: `src/assets/blog/office-morning-task-mail/tamashiro-yusuke-success-but-no-mail.webp`
- 用途: 本文「「成功」が並んでいても、メールは届いていなかった」
- alt: 夕方の机で、玉城祐輔がチェックマークが並ぶ画面と空っぽの受信箱を見比べて、首をかしげているイラスト
- 添付する正本シート: `tamashiro-yusuke-character-sheet-v5.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`
- 比率: 3:2（1536x1024）
- 完了: - [x]

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Also use tl-four-character-style-master-v2.png as the shared drawing-style reference.

Scene/action: Tamashiro Yusuke sits at a desk in the evening, looking at a laptop. The laptop screen shows a row of green check-mark circles (everything says OK) next to an empty inbox tray icon with nothing in it. He tilts his head with one hand on his chin, realizing that although everything looks OK, no mail actually arrived.
Expression/pose: thinking, slightly puzzled
Background: simple office desk at dusk, warm lamp light, uncluttered
Aspect ratio: 3:2 (1536x1024)
No readable text, letters, numbers, logos or brand marks anywhere in the image.
```
