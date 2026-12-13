# 画像引き継ぎ｜エラーが起きると AI が直し案を作って知らせる仕組み

- 状態：設置済み（2026-12-13 Codex CLI で生成・正本と目視で照合）

対象記事: `src/content/blog/error-auto-fix-notify.md`
作成日: 2026-12-12

## 状態

図・画面の見本（`diagram-*`・`screen-*`）は HTML で組んで撮影し、設置済みです。道具は `docs/figures/error-auto-fix-notify/`。

キャラクターの挿絵2枚（ヒーロー1枚＋本文1枚）は**未生成**です。2026-12-12 に Codex CLI で生成しようとしましたが、ChatGPT の利用枠切れ（out of credits）で1枚も作れませんでした。記事の該当箇所は HTML コメントのプレースホルダーにしてあり、`heroImage` はフロントマターから外してあります。

## 使い方

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

PC の Codex CLI で作るときは、`tamashiro-product-article` の `scripts/generate_character_image.sh` に、下の正本シートを `-s` で渡し、`-z 1536x1024`（16:9 の本文挿絵は `-z 1672x941`）で生成します。

正本シートの場所: `00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`

設置したら、次の順で仕上げます。

1. ヒーロー：フロントマターに `heroImage` を足し、本文先頭のヒーロー用プレースホルダーのコメントを消す
2. 本文の挿絵：プレースホルダーのコメントを `![alt](…)` に置き換える（alt は下記と同じ文）
3. フロントマターの直後に証跡コメントを足す（実際に添付した正本だけを書く）
   - `<!-- product-article-character-sheets: tamashiro-yusuke-character-sheet-v5.png, rira-character-sheet-v3.png -->`
   - `<!-- product-article-character-check: hero-and-body-verified -->`
4. `python3 ~/.agents/skills/tamashiro-product-article/scripts/check_product_article.py src/content/blog/error-auto-fix-notify.md` のエラーが0件になり、`npm run build` が通ることを確かめてからコミットする

### この記事固有の注意

- 絵の中に読める文字・ロゴ・実在の画面を描かせない
- 玉城祐輔の靴は黒い紐付き革靴。Rira🌸 の花（視聴者から見て右に2つ・左に小さく1つ）とイヤーピース（視聴者から見て右）を確かめる

---

## 1. ヒーロー画像

- 保存先パス: `src/assets/blog/error-auto-fix-notify/hero-tamashiro-yusuke-rira-error-notice.webp`
- 用途: 記事のヒーロー画像（フロントマターの heroImage）
- alt: （ヒーローは alt 不要）
- 添付する正本シート: tamashiro-yusuke-character-sheet-v5.png、rira-character-sheet-v3.png
- [x] 生成した
- [x] 正本と見比べた
- [x] WebP にして設置した

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Scene/action: Early morning in a small bright office. Tamashiro Yusuke (viewer-left) sits at a desk holding a smartphone and looks at it with relief. A small chat bubble floats from the phone showing only a green check mark and a tiny wrench icon. Rira (viewer-right) stands beside the desk, gently pointing at a laptop screen where a red warning triangle icon has turned into a green check mark, with a small curved arrow between them. A mug of coffee on the desk.
Expression/pose: Tamashiro relieved friendly smile; Rira gentle smile, explaining.
Background: simple warm office interior, window with soft morning light, uncluttered.
Aspect ratio: 3:2
```

## 2. 本文の挿絵

- 保存先パス: `src/assets/blog/error-auto-fix-notify/tamashiro-yusuke-rira-approve-or-not.webp`
- 用途: 本文「直したら本番まで出す。ただし6つの場所は私に聞く」
- alt: `玉城祐輔がスマホを両手で持ち、画面の緑のチェックと赤のバツの2つのボタンを前に考えている。となりで Rira🌸 がクリップボードを持って説明しているイラスト`
- 添付する正本シート: tamashiro-yusuke-character-sheet-v5.png、rira-character-sheet-v3.png
- [x] 生成した
- [x] 正本と見比べた
- [x] WebP にして設置した

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Scene/action: Tamashiro Yusuke (viewer-left) stands holding a large smartphone with both hands, thinking carefully. On the phone screen there are only two big round buttons: one green with a check mark and one red with a cross mark. Rira (viewer-right) stands next to him holding a small clipboard with a few simple lines and a small shield icon, calmly explaining that this change needs his decision. A small padlock icon and a coin icon float softly above the phone to suggest sensitive areas.
Expression/pose: Tamashiro thinking (hand on chin is fine); Rira gentle smile.
Background: plain light office wall, soft pastel tones.
Aspect ratio: 3:2
```
