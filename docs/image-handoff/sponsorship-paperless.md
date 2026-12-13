# 画像の引き継ぎ：sponsorship-paperless

- 状態：設置済み（2026-12-14 Gemini API の Nano Banana 2 で生成・正本と目視で照合）

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

2026-12-12 に記事を書いた時点で、Codex CLI の画像生成が「workspace is out of credits」（利用枠切れ）で止まっていたため、キャラクター挿絵2枚を引き継ぎます。図（diagram-・screen-）は作成済みです。

画像を置いたら：フロントマターに `heroImage` を足す → 本文のプレースホルダーを `![alt](...)` に置き換える → 記事冒頭に証跡コメント（`product-article-character-sheets:` に使った正本をカンマ区切り、`product-article-character-check: hero-and-body-verified`）を足す → check_product_article.py → `npm run build`。

## ヒーロー

- 保存先パス: `src/assets/blog/sponsorship-paperless/hero-tamashiro-yusuke-riku-sponsorship.webp`
- 用途: ヒーロー
- alt: ちょうちんが下がる夏の夕方の商店街で、Riku⚡️が見せるスマホの台帳を、玉城祐輔が指さして説明しているイラスト
- 添付する正本シート: `tamashiro-yusuke-character-sheet-v5.png`、`riku-character-sheet-v3.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`
- 比率: 3:2（1536x1024）
- 完了: - [x]

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached riku-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Riku: an approximately 2.0-head-tall cute-pop Japanese chibi male field agent. His oversized head occupies about half his total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve his tousled deep navy-black short hair, one distinct upward forelock at the top, small outward side tufts, large deep plum eyes, peach cheeks, simple thick brows, and confident friendly smile. The slim silver-blue earpiece must always remain on the viewer-right ear area. Preserve the open dark-navy zip hoodie, white drawstrings, mustard-yellow crew-neck T-shirt, dark slate-blue short trousers, and clean white low-top sneakers with one small mustard accent. No long legs, tall or slim proportions, child identity, flowers, hair accessory, costume variant, logo, watermark, photorealism, or 3D.

Also use tl-four-character-style-master-v2.png as the shared drawing-style reference so both characters share one outline weight, eye rendering and shading. Do not blend facial features or exchange clothing between characters. No readable text, letters, numbers, logos or brand marks anywhere in the image.

Scene/action: A summer evening on a small local shopping street getting ready for a festival, with paper lanterns hanging overhead (lanterns have no writing). Tamashiro Yusuke and Riku look together at a large smartphone that Riku holds out; the phone screen shows a simple list with a few rows and small coin and check icons (no text). Tamashiro points at the screen and explains. The feeling: going around to collect festival sponsorships without paper.
Expression: Tamashiro friendly broad smile / Riku determined
Background: warm evening street with small shops and lanterns, soft colors, no readable signs
Aspect ratio: 3:2 (1536x1024)
```

## 本文「協賛集めは、紙とフォームでしのいでいることが多い」

- 保存先パス: `src/assets/blog/sponsorship-paperless/worried-business-owner-receipt-confusion.webp`
- 用途: 本文「協賛集めは、紙とフォームでしのいでいることが多い」
- alt: お店のカウンターで、悩める社長のマサさんが紙の領収書の束とスマホのフォームを持ち、空の現金封筒を前に戸惑っているイラスト
- 添付する正本シート: `worried-business-owner-character-sheet-v1.png`
- 比率: 3:2（1536x1024）
- 完了: - [x]

```text
Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

Scene/action: The worried business owner, acting as an officer of a local festival committee, stands at a shop counter holding a paper receipt book in one hand and a smartphone showing a simple online form in the other. Next to him an envelope for cash is open and empty. He looks confused, wondering whether the money was really received before the receipt was issued. Papers and screen have no readable text.
Expression: confused
Background: small local shop counter, warm simple colors, paper lanterns visible outside the door, no readable signs
Aspect ratio: 3:2 (1536x1024)
No readable text, letters, numbers, logos or brand marks anywhere in the image.
```
