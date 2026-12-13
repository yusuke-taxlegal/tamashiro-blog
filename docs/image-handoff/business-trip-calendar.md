# 画像の引き継ぎ：business-trip-calendar

- 状態：設置済み（2026-12-13 Codex CLI で生成・正本と目視で照合）

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

2026-12-12、Codex CLI の利用枠が切れた（「Your workspace is out of credits」）ため、この記事の挿絵2枚は作れなかった。図（diagram-）はそろっている。

画像を置いたら：ヒーローはフロントマターに `heroImage` を足してコメントを消す。本文の挿絵はプレースホルダーのコメントを `![alt](../../assets/blog/<slug>/<名前>.webp)` に置き換える。記事の冒頭（フロントマターの直後）に証跡コメント2行を足す：

```md
<!-- product-article-character-sheets: riku-character-sheet-v3.png, rira-character-sheet-v3.png, tamashiro-yusuke-business-casual-character-sheet-v3.png, tamashiro-yusuke-character-sheet-v5.png, tl-four-character-style-master-v2.png -->
<!-- product-article-character-check: hero-and-body-verified -->
```

## ヒーロー

- 保存先パス：`src/assets/blog/business-trip-calendar/hero-tamashiro-yusuke-rira-trip-calendar.webp`
- 用途：ヒーロー
- alt：小さなスーツケースとスマホを持った玉城祐輔の横で、Rira🌸がバス・電車・飛行機・宿の順に並んだカレンダーを見せているイラスト
- 添付する正本シート：tamashiro-yusuke-character-sheet-v5.png、2026-09-19_style-unified/tl-four-character-style-master-v2.png、tamashiro-yusuke-business-casual-character-sheet-v3.png、rira-character-sheet-v3.png（正本の場所：`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`）
- 縦横比：3:2（1536x1024）。切らずにそのまま使う
- 完了: - [x]

```text
Use tamashiro-yusuke-character-sheet-v5.png and tl-four-character-style-master-v2.png as the current identity and style references. Use the old tamashiro-yusuke-business-casual-character-sheet-v3.png ONLY for the casual clothing design, overriding its brown shoes with BLACK lace-up leather shoes. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference. Preserve the open deep-navy two-button blazer, plain white crew-neck T-shirt, matching short deep-navy trousers, and masculine black lace-up Derby shoes. Every visible full-body pose, including seated poses, must use the same compact proportions and masculine lace-up shoes. No long legs, tall or slim proportions, child identity, pumps, ballet flats, high heels, sneakers, tie, dress-shirt collar, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Two characters appear: Tamashiro Yusuke (first block) and the second character (second block). Keep each identity exactly as its own reference; do not blend faces or swap clothing. Absolutely no readable text, letters, numbers, or logos anywhere in the image; any screens, papers, or cards show only simple abstract shapes, icons, and colored blocks. No photorealism, no photography, no realistic 3D.

Scene/action: Tamashiro Yusuke stands with a small carry-on suitcase and a smartphone, ready for a business trip. Rira stands next to him and shows a large floating calendar card with colored time blocks: a small bus icon, a small train icon, a small airplane icon, and a small bed icon placed in order on the blocks (icons only, no text).
Expression/pose: Tamashiro: friendly broad smile. Rira: gentle smile.
Background: Bright simple background suggesting a trip, light sky blue and cream, a faint airplane silhouette far in the sky.
Aspect ratio: 3:2
```

## 本文「家を出る時刻は、飛行機から逆算する」

- 保存先パス：`src/assets/blog/business-trip-calendar/tamashiro-yusuke-riku-backward-plan.webp`
- 用途：本文「家を出る時刻は、飛行機から逆算する」
- alt：玉城祐輔とRiku⚡️がパソコンをのぞき、飛行機から電車、バス、家へと右から左へさかのぼる時間の流れを、Riku⚡️が指さして説明しているイラスト
- 添付する正本シート：tamashiro-yusuke-character-sheet-v5.png、2026-09-19_style-unified/tl-four-character-style-master-v2.png、tamashiro-yusuke-business-casual-character-sheet-v3.png、riku-character-sheet-v3.png（正本の場所：`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`）
- 縦横比：3:2（1536x1024）。切らずにそのまま使う
- 完了: - [x]

```text
Use tamashiro-yusuke-character-sheet-v5.png and tl-four-character-style-master-v2.png as the current identity and style references. Use the old tamashiro-yusuke-business-casual-character-sheet-v3.png ONLY for the casual clothing design, overriding its brown shoes with BLACK lace-up leather shoes. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference. Preserve the open deep-navy two-button blazer, plain white crew-neck T-shirt, matching short deep-navy trousers, and masculine black lace-up Derby shoes. Every visible full-body pose, including seated poses, must use the same compact proportions and masculine lace-up shoes. No long legs, tall or slim proportions, child identity, pumps, ballet flats, high heels, sneakers, tie, dress-shirt collar, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached riku-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Riku: an approximately 2.0-head-tall cute-pop Japanese chibi male field agent. His oversized head occupies about half his total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve his tousled deep navy-black short hair, one distinct upward forelock at the top, small outward side tufts, large deep plum eyes, peach cheeks, simple thick brows, and confident friendly smile. The slim silver-blue earpiece must always remain on the viewer-right ear area. Preserve the open dark-navy zip hoodie, white drawstrings, mustard-yellow crew-neck T-shirt, dark slate-blue short trousers, and clean white low-top sneakers with one small mustard accent. No long legs, tall or slim proportions, child identity, flowers, hair accessory, costume variant, logo, watermark, photorealism, or 3D.

Two characters appear: Tamashiro Yusuke (first block) and Riku (second block). Keep each identity exactly as its own reference; do not blend faces or swap clothing. Absolutely no readable text, letters, numbers, or logos anywhere in the image; any screens, papers, or cards show only simple abstract shapes, icons, and colored blocks. No photorealism, no photography, no realistic 3D.

Scene/action: Tamashiro Yusuke and Riku sit side by side at a desk looking at a laptop. On the laptop screen there is an abstract timeline drawn backward from an airplane icon to a train icon to a bus icon to a house icon, connected with arrows pointing right to left. Riku points at the timeline confidently; Tamashiro nods.
Expression/pose: Tamashiro: friendly smile, nodding. Riku: focused confident smile.
Background: Simple office desk, soft light, pale blue and cream palette.
Aspect ratio: 3:2
```
