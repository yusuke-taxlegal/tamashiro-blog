# 画像引き継ぎ｜スマホの Claude から業務アプリを確かめる

対象記事: `src/content/blog/smartphone-claude-business-apps.md`
作成日: 2026-12-12

## 状態

図・画面の見本（`diagram-*`・`screen-*`）は HTML で組んで撮影し、設置済みです。道具は `docs/figures/smartphone-claude-business-apps/`。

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
4. `python3 ~/.agents/skills/tamashiro-product-article/scripts/check_product_article.py src/content/blog/smartphone-claude-business-apps.md` のエラーが0件になり、`npm run build` が通ることを確かめてからコミットする

### この記事固有の注意

- 絵の中に読める文字・ロゴ・実在の画面を描かせない
- 玉城祐輔の靴は黒い紐付き革靴。Rira🌸 の花（視聴者から見て右に2つ・左に小さく1つ）とイヤーピース（視聴者から見て右）を確かめる

---

## 1. ヒーロー画像

- 保存先パス: `src/assets/blog/smartphone-claude-business-apps/hero-tamashiro-yusuke-phone-apps.webp`
- 用途: 記事のヒーロー画像（フロントマターの heroImage）
- alt: （ヒーローは alt 不要）
- 添付する正本シート: tamashiro-yusuke-character-sheet-v5.png
- [ ] 生成した
- [ ] 正本と見比べた
- [ ] WebP にして設置した

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Scene/action: Outdoors on a bench under a tree near a small office street. Tamashiro Yusuke sits holding a smartphone near his mouth, talking to it casually. Above the phone float a few simple rounded app-tile icons (a document, a calendar, a house, a group of people) connected to the phone by thin dotted lines, without any letters or logos. A small speech bubble from Tamashiro contains only a question mark.
Expression/pose: relaxed friendly smile, relieved that he does not need to open a laptop.
Background: soft daylight, simple green trees and a pale sky, uncluttered.
Aspect ratio: 3:2
```

## 2. 本文の挿絵

- 保存先パス: `src/assets/blog/smartphone-claude-business-apps/tamashiro-yusuke-rira-two-step-check.webp`
- 用途: 本文「間違って書き換えないための工夫」
- alt: `玉城祐輔がスマホの確認の画面を読み、緑のボタンを押そうとしている。となりで Rira🌸 が鍵の付いた青い盾を掲げているイラスト`
- 添付する正本シート: tamashiro-yusuke-character-sheet-v5.png、rira-character-sheet-v3.png
- [ ] 生成した
- [ ] 正本と見比べた
- [ ] WebP にして設置した

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Scene/action: Tamashiro Yusuke (viewer-left) holds a large smartphone and reads a confirmation card on the screen carefully. The card shows only simple lines and one big green round button with a check mark; his finger hovers just above the button. Rira (viewer-right) stands beside him holding up a small blue shield with a padlock symbol, gently reminding him to check before pressing. A small numeral "2" badge floats near the phone to suggest a second step. No readable text, no app logos.
Expression/pose: Tamashiro careful, focused smile; Rira gentle smile.
Background: plain light office wall, soft pastel tones.
Aspect ratio: 16:9
```
