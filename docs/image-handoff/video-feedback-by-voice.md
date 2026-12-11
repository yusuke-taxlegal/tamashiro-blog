# 画像引き継ぎ｜動画の修正依頼を、止めて声で残してもらう仕組み

対象記事: `src/content/blog/video-feedback-by-voice.md`
作成日: 2026-12-12

## 状態

説明の図（`diagram-`・`screen-`）は、HTMLで組んで Chromium で撮影し、設置済みです。道具は `docs/figures/video-feedback-by-voice/`（`base.css`・図ごとのHTML・`shot.cjs`）。

キャラクターの挿絵2枚（ヒーロー1枚＋本文1枚）は**未設置**です。記事を書いたときに Codex CLI の画像生成が「workspace のクレジット切れ（out of credits）」で止まったため、引き継ぎにしました。記事にはヒーローの `heroImage` を書かず、2枚とも HTML コメントのプレースホルダーにしてあります。

## 使い方

ChatGPTで GPT Image 2 を選び（または Codex CLI の `generate_character_image.sh`）、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

正本シートの場所（Obsidian Vault側）:
`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`

設置したら、次の順で仕上げます。

1. ヒーロー：フロントマターに `heroImage: '../../assets/blog/video-feedback-by-voice/hero-worried-business-owner-tamashiro-yusuke-voice-comment.webp'` を足し、本文先頭のヒーロー用プレースホルダーのコメントを消す
2. 本文1枚：プレースホルダーのコメントを `![alt](…)` に置き換える（altは下記と同じ文）
3. frontmatter の直後に証跡コメントを足す（実際に添付した正本だけを書く）
   - `<!-- product-article-character-sheets: worried-business-owner-character-sheet-v1.png, tamashiro-yusuke-character-sheet-v5.png, tl-four-character-style-master-v2.png, rira-character-sheet-v3.png -->`
   - `<!-- product-article-character-check: hero-and-body-verified -->`
4. `python3 ~/.agents/skills/tamashiro-product-article/scripts/check_product_article.py src/content/blog/video-feedback-by-voice.md` でエラー0を確かめる
5. `npm run build` が通ることを確かめてからコミットする

### この記事固有の注意

- 動画の画面には、一時停止の記号とマイクの形だけを描かせる。字幕や秒数などの読める文字は入れない
- 実在の動画・会社名・物件を思わせるものを描かない
- 画面・紙には読める文字・数字・ロゴを描かせない（プロンプトにも書いてある）
- 比率は3:2のまま使い、切って合わせない

---

## 1. ヒーロー画像

- 保存先パス: `src/assets/blog/video-feedback-by-voice/hero-worried-business-owner-tamashiro-yusuke-voice-comment.webp`
- 用途: 記事のヒーロー画像（フロントマターの `heroImage`）
- alt文言: 記事本文には書かず、フロントマターの `heroImage` に指定する
- 添付する正本シート: `worried-business-owner-character-sheet-v1.png`、`tamashiro-yusuke-character-sheet-v5.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`
- アスペクト比: 3:2（1536x1024）
- 完了: - [ ]

```text
Render the following characters together in one illustration. Use each attached individual character sheet as that character's identity and outfit reference, and tl-four-character-style-master-v2.png as the shared drawing-style reference. Keep each face, hair, outfit, palette, accessories and approximately 2.0-head chibi proportions identical to its sheet. Do not blend features or exchange clothing.

Use the attached worried-business-owner-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same worried business owner: an adult Japanese small-business owner rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve his tousled medium-dark brown hair with its lifted crown tuft and side-swept fringe, large warm-brown eyes, thick eyebrows, subtle under-eye tiredness, and light short stubble along the upper lip and jaw. Preserve the charcoal-gray functional work blouson with collar, two chest pockets and two lower slanted pockets, gray-and-white striped polo, beige work trousers, and masculine dark-brown lace-up work boots with broad rounded toes and flat sturdy soles. Keep the same face, hair, stubble, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, elderly identity, suit, tie, dress shoes, loafers, pumps, high heels, logo, watermark, photorealism, or 3D.

Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Scene/action: On the viewer-left, the worried business owner sits on a small stool holding a smartphone; the phone screen shows a paused video frame with a large pause symbol and a small round microphone button glowing, and he is speaking toward the phone with a small empty speech bubble containing only a sound-wave icon. On the viewer-right, Tamashiro Yusuke stands beside a desk with an open laptop, smiling and giving a gentle thumbs-up toward him.
Expression: owner: relieved, slightly surprised at how easy it is; Tamashiro: friendly broad smile
Background: warm, simple small-office interior in soft beige and olive tones, a potted plant, uncluttered
Screens, papers and devices show only simple shapes, icons and blank lines. No readable text, no letters, no numbers, no real logos, no real names. No photorealism, no photography, no realistic 3D.
Aspect ratio: 3:2
```

---

## 2. 本文の挿絵

- 保存先パス: `src/assets/blog/video-feedback-by-voice/rira-tamashiro-yusuke-comment-cards.webp`
- 用途: 本文の挿絵（プレースホルダーのある見出しの中）
- alt文言: Rira🌸がノートパソコンの画面を指さし、止めた画面の小さな画像と時計のマークが付いたコメントの一覧を玉城祐輔に見せている。玉城祐輔は机で画面を見ている
- 添付する正本シート: `rira-character-sheet-v3.png`、`tamashiro-yusuke-character-sheet-v5.png`、`2026-09-19_style-unified/tl-four-character-style-master-v2.png`
- アスペクト比: 3:2（1536x1024）
- 完了: - [ ]

```text
Render the following characters together in one illustration. Use each attached individual character sheet as that character's identity and outfit reference, and tl-four-character-style-master-v2.png as the shared drawing-style reference. Keep each face, hair, outfit, palette, accessories and approximately 2.0-head chibi proportions identical to its sheet. Do not blend features or exchange clothing.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Scene/action: Tamashiro Yusuke sits at a desk looking at a large laptop screen. The screen shows a vertical list of three comment cards, each card with a tiny video thumbnail image on the left, a small clock icon, and blank lines for text. Rira stands next to the laptop on the viewer-left, pointing at the first comment card with one hand, presenting it helpfully.
Expression: Rira: gentle smile, helpful; Tamashiro: focused, then relieved
Background: calm office desk scene, soft off-white wall, a coffee mug, simple shapes
Screens, papers and devices show only simple shapes, icons and blank lines. No readable text, no letters, no numbers, no real logos, no real names. No photorealism, no photography, no realistic 3D.
Aspect ratio: 3:2
```

---
