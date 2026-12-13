# 画像の引き継ぎ：日本語で頼むだけで動画ができる。ナレーションは1分約2円

- 状態：設置済み（2026-12-14 Gemini API の Nano Banana 2 で生成・正本と目視で照合）

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

PC の Claude Code なら「イラスト含め、仕上げたい」と言えば、`ysk-sashie-shiage` スキルで Codex CLI から作れます（2026年12月12日は Codex の利用枠が切れていて作れませんでした）。

正本シートの場所：`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`（画風見本は `2026-09-19_style-unified/tl-four-character-style-master-v2.png`）

## 1. ヒーロー（フロントマターの heroImage）

- [x] 生成・目視確認・設置
- 保存先：`src/assets/blog/video-from-japanese-request/hero-tamashiro-yusuke-rira-video-request.webp`
- alt：玉城祐輔がノートパソコンに頼みごとを打ち込み、横でRira🌸が組み上がっていく動画のコマを指しているイラスト
- 添付する正本シート：tamashiro-yusuke-character-sheet-v5.png、rira-character-sheet-v3.png、tl-four-character-style-master-v2.png
- 大きさ：1536x1024（3:2）。切って比率を変えない

プロンプト：

```text
Use the attached individual character sheets as the canonical identity and outfit references, and tl-four-character-style-master-v2.png as the shared drawing-style reference. Keep each face, hair silhouette, outfit, palette, accessories and body proportions identical to the corresponding sheet. Do not blend facial features or exchange clothing. Use one consistent outline weight, eye rendering, lighting and shadow softness for both characters.
Draw the exact same Tamashiro Yusuke (from tamashiro-yusuke-character-sheet-v5.png): a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.
Draw the exact same Rira (from rira-character-sheet-v3.png): an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.
Scene/action: Tamashiro sits at a tidy office desk and types a short request into a laptop. Floating beside the laptop, a friendly row of video film frames, a small play-button icon and a sound-wave icon appear as if a short video is being assembled. Rira stands next to the desk, smiling and gesturing toward the growing film frames like a helpful guide.
Expression: Tamashiro relaxed friendly smile; Rira gentle smile
Background: bright warm office with soft olive and cream tones, simple and uncluttered. Absolutely no readable text, letters, numbers, Japanese characters, logos or UI labels anywhere in the image; screens and papers show only simple abstract shapes, icons and blank lines.
Aspect ratio: 3:2
```

## 2. 本文「動画を作りたいのに、手が止まっていませんか」

- [x] 生成・目視確認・設置
- 保存先：`src/assets/blog/video-from-japanese-request/worried-business-owner-video-stuck.webp`
- alt：悩める社長が閉店後のお店のカウンターでスマホを持ち、何もない動画編集の画面を見て頭をかいているイラスト。横には組み立てていない三脚と書類の山がある
- 添付する正本シート：worried-business-owner-character-sheet-v1.png、tl-four-character-style-master-v2.png
- 大きさ：1536x1024（3:2）。切って比率を変えない

プロンプト：

```text
Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference, and tl-four-character-style-master-v2.png as the shared drawing-style reference.
Draw the exact same worried business owner (from worried-business-owner-character-sheet-v1.png): an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.
Scene/action: The worried business owner sits at a small shop counter holding a smartphone, looking at a blank video-editing timeline shape on the screen and scratching his head. Next to him lie a camera tripod that has not been set up, a pile of papers and a wall clock. He wants to make a short promotional video but does not know where to start.
Expression: worried / confused
Background: small local shop interior after closing time, warm evening light, simple shapes. Absolutely no readable text, letters, numbers, Japanese characters, logos or UI labels anywhere in the image; screens and papers show only simple abstract shapes, icons and blank lines.
Aspect ratio: 3:2
```

## 画像がそろった後の手順

1. 画像を `src/assets/blog/video-from-japanese-request/` に置く
2. フロントマターに `heroImage: '../../assets/blog/video-from-japanese-request/hero-tamashiro-yusuke-rira-video-request.webp'` を足し、冒頭のヒーローのプレースホルダーのコメントを消す
3. 本文のプレースホルダーのコメントを `![alt](../../assets/blog/video-from-japanese-request/worried-business-owner-video-stuck.webp)` に置き換える
4. 本文の最初に証跡コメントを足す：`<!-- product-article-character-sheets: (使った正本シート) -->` と `<!-- product-article-character-check: hero-and-body-verified -->`
5. `check_product_article.py` でエラー0を確かめ、`npm run build` を通す
