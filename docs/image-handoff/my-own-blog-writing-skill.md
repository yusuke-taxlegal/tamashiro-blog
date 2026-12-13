# 画像の引き継ぎ：ブログは、自分専用の「書き方スキル」で書く

- 状態：設置済み（2026-12-14 Gemini API の Nano Banana 2 で生成・正本と目視で照合）

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

PC の Claude Code なら「イラスト含め、仕上げたい」と言えば、`ysk-sashie-shiage` スキルで Codex CLI から作れます（2026年12月12日は Codex の利用枠が切れていて作れませんでした）。

正本シートの場所：`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`（画風見本は `2026-09-19_style-unified/tl-four-character-style-master-v2.png`）

## 1. ヒーロー（フロントマターの heroImage）

- [x] 生成・目視確認・設置
- 保存先：`src/assets/blog/my-own-blog-writing-skill/hero-tamashiro-yusuke-rira-blog-skill.webp`
- alt：玉城祐輔がノートパソコンの記事とスマホの記事を見比べ、横でRira🌸が点検表を持ってうなずいているイラスト
- 添付する正本シート：tamashiro-yusuke-character-sheet-v5.png、rira-character-sheet-v3.png、tl-four-character-style-master-v2.png
- 大きさ：1536x1024（3:2）。切って比率を変えない

プロンプト：

```text
Use the attached individual character sheets as the canonical identity and outfit references, and tl-four-character-style-master-v2.png as the shared drawing-style reference. Keep each face, hair silhouette, outfit, palette, accessories and body proportions identical to the corresponding sheet. Do not blend facial features or exchange clothing. Use one consistent outline weight, eye rendering, lighting and shadow softness for both characters.
Draw the exact same Tamashiro Yusuke (from tamashiro-yusuke-character-sheet-v5.png): a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.
Draw the exact same Rira (from rira-character-sheet-v3.png): an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.
Scene/action: Tamashiro sits at a desk with an open laptop showing an abstract blog article layout (title bar, short paragraph blocks, one small illustration box). He holds up a smartphone that shows the same article in a narrow mobile layout with short paragraphs and wide spacing. Rira stands beside him holding a clipboard with a checklist of tick marks, nodding.
Expression: Tamashiro confident friendly smile; Rira delighted
Background: calm home-office corner with a bookshelf and a plant, soft cream and olive tones. Absolutely no readable text, letters, numbers, Japanese characters, logos or UI labels anywhere in the image; screens and papers show only simple abstract shapes, icons and blank lines.
Aspect ratio: 3:2
```

## 2. 本文「挿絵は、正本のキャラクターと見比べて作る」

- [x] 生成・目視確認・設置
- 保存先：`src/assets/blog/my-own-blog-writing-skill/rira-compare-canonical-sheet.webp`
- alt：Rira🌸が机の上でキャラクターの見本の紙と新しく描いた挿絵を並べ、虫めがねで髪型や服がそろっているか見比べているイラスト
- 添付する正本シート：rira-character-sheet-v3.png、tl-four-character-style-master-v2.png
- 大きさ：1536x1024（3:2）。切って比率を変えない

プロンプト：

```text
Use the attached rira-character-sheet-v3.png as the canonical identity reference, and tl-four-character-style-master-v2.png as the shared drawing-style reference.
Draw the exact same Rira (from rira-character-sheet-v3.png): an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.
Scene/action: Rira stands at a large table and compares two picture cards side by side with a big magnifying glass. The left card is a reference sheet with small chibi character poses; the right card is a newly drawn small chibi illustration of the same character. She checks that hairstyle, clothes and accessories match, with a small green tick icon floating above.
Expression: thinking, focused
Background: simple light studio desk with colored pencils and a laptop, pale lilac and cream tones. Absolutely no readable text, letters, numbers, Japanese characters, logos or UI labels anywhere in the image; screens and papers show only simple abstract shapes, icons and blank lines.
Aspect ratio: 3:2
```

## 画像がそろった後の手順

1. 画像を `src/assets/blog/my-own-blog-writing-skill/` に置く
2. フロントマターに `heroImage: '../../assets/blog/my-own-blog-writing-skill/hero-tamashiro-yusuke-rira-blog-skill.webp'` を足し、冒頭のヒーローのプレースホルダーのコメントを消す
3. 本文のプレースホルダーのコメントを `![alt](../../assets/blog/my-own-blog-writing-skill/rira-compare-canonical-sheet.webp)` に置き換える
4. 本文の最初に証跡コメントを足す：`<!-- product-article-character-sheets: (使った正本シート) -->` と `<!-- product-article-character-check: hero-and-body-verified -->`
5. `check_product_article.py` でエラー0を確かめ、`npm run build` を通す
