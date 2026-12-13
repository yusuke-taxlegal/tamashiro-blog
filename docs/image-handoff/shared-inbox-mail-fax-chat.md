# 画像の引き継ぎ：shared-inbox-mail-fax-chat

- 状態：設置済み（2026-12-14 Gemini API の Nano Banana 2 で生成・正本と目視で照合）

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

2026-12-12、Codex CLI の利用枠が切れた（「Your workspace is out of credits」）ため、この記事の挿絵2枚は作れなかった。図（diagram-・screen-）はそろっている。

画像を置いたら：ヒーローはフロントマターに `heroImage` を足してコメントを消す。本文の挿絵はプレースホルダーのコメントを `![alt](../../assets/blog/<slug>/<名前>.webp)` に置き換える。記事の冒頭（フロントマターの直後）に証跡コメント2行を足す：

```md
<!-- product-article-character-sheets: rira-character-sheet-v3.png, tamashiro-yusuke-character-sheet-v5.png, tl-four-character-style-master-v2.png, worried-business-owner-character-sheet-v1.png -->
<!-- product-article-character-check: hero-and-body-verified -->
```

## ヒーロー

- 保存先パス：`src/assets/blog/shared-inbox-mail-fax-chat/hero-tamashiro-yusuke-rira-shared-inbox.webp`
- 用途：ヒーロー
- alt：Rira🌸がメールとFAXの知らせを仕分け、玉城祐輔と何台ものスマホに同じ知らせが届くイラスト
- 添付する正本シート：tamashiro-yusuke-character-sheet-v5.png、rira-character-sheet-v3.png、2026-09-19_style-unified/tl-four-character-style-master-v2.png（正本の場所：`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`）
- 縦横比：3:2（1536x1024）。切らずにそのまま使う
- 完了: - [x]

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Use tl-four-character-style-master-v2.png as the shared drawing-style reference so both characters share one consistent outline weight, eye rendering, and shading. Keep each character identical to their own sheet; do not blend faces or exchange clothing.

Scene/action: Hero illustration for a blog post about sharing a company's main email inbox and incoming faxes with every team member's smartphone. On the left, Rira stands beside a large envelope icon and a small fax machine, lightly sorting floating message cards into three gentle groups (one card with a small red flag, a few plain cards, and a faded card being set aside). The cards fly toward the right, where Tamashiro Yusuke holds up a smartphone and smiles, and three more smartphones float in a row showing the same simple card. Bright, tidy, hopeful mood. Any phone screens, papers, or cards must show only simple abstract shapes, lines and icons, with no readable letters, numbers, or logos.
Expression/pose: Tamashiro smiling broadly and presenting the phone with one hand; Rira gentle smile, sorting with one hand.
Background: soft warm off-white office background with pale lilac and pale navy accents, simple and uncluttered.
Aspect ratio: 3:2
```

## 本文「代表メールは、見た人しか知らない」

- 保存先パス：`src/assets/blog/shared-inbox-mail-fax-chat/worried-business-owner-unread-inbox.webp`
- 用途：本文「代表メールは、見た人しか知らない」
- alt：悩める社長が、たまった代表メールと床まで伸びたFAXの紙を前に、だれが見たのか分からず頭をかいているイラスト
- 添付する正本シート：worried-business-owner-character-sheet-v1.png（正本の場所：`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`）
- 縦横比：3:2（1536x1024）。切らずにそのまま使う
- 完了: - [x]

```text
Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

Scene/action: The worried business owner sits alone at a small office desk late in the day. A computer monitor shows a tall stack of unread envelope icons, and a fax machine beside him has pushed out a long curl of paper onto the floor. He holds a smartphone in one hand and scratches his head with the other, unsure who on his team has seen which message. Empty chairs of absent coworkers in the background. Any phone screens, papers, or cards must show only simple abstract shapes, lines and icons, with no readable letters, numbers, or logos.
Expression: worried / confused
Background: small Japanese office, evening light, muted colors.
Aspect ratio: 3:2
```
