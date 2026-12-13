# 画像の引き継ぎ：lineworks-ai-secretary-events

- 状態：設置済み（2026-12-14 Gemini API の Nano Banana 2 で生成・正本と目視で照合）

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

2026-12-12、Codex CLI の利用枠が切れた（「Your workspace is out of credits」）ため、この記事の挿絵2枚は作れなかった。図（diagram-・screen-）はそろっている。

画像を置いたら：ヒーローはフロントマターに `heroImage` を足してコメントを消す。本文の挿絵はプレースホルダーのコメントを `![alt](../../assets/blog/<slug>/<名前>.webp)` に置き換える。記事の冒頭（フロントマターの直後）に証跡コメント2行を足す：

```md
<!-- product-article-character-sheets: rira-character-sheet-v3.png, tamashiro-yusuke-character-sheet-v5.png, tl-four-character-style-master-v2.png -->
<!-- product-article-character-check: hero-and-body-verified -->
```

## ヒーロー

- 保存先パス：`src/assets/blog/lineworks-ai-secretary-events/hero-tamashiro-yusuke-rira-morning-notice.webp`
- 用途：ヒーロー
- alt：朝、Rira🌸が壁のカレンダーを指さし、スマホを持った玉城祐輔にこの数日の準備を知らせているイラスト
- 添付する正本シート：tamashiro-yusuke-character-sheet-v5.png、rira-character-sheet-v3.png、2026-09-19_style-unified/tl-four-character-style-master-v2.png（正本の場所：`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`）
- 縦横比：3:2（1536x1024）。切らずにそのまま使う
- 完了: - [x]

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Use tl-four-character-style-master-v2.png as the shared drawing-style reference so both characters share one consistent outline weight, eye rendering, and shading. Keep each character identical to their own sheet; do not blend faces or exchange clothing.

Scene/action: Morning scene. Rira, as an AI secretary, stands next to a large wall calendar with a few colored event marks and a short checklist board, cheerfully pointing at the next few days. Tamashiro Yusuke holds a smartphone that has just received a single tidy message bubble from Rira, and nods with a smile, a cup of coffee on the desk beside him. A small sunrise through the window shows it is early morning. Any phone screens, papers, or cards must show only simple abstract shapes, lines and icons, with no readable letters, numbers, or logos.
Expression/pose: Rira delighted, pointing; Tamashiro smiling and nodding while reading the phone.
Background: bright morning office with a window, warm sunlight, soft lilac accents.
Aspect ratio: 3:2
```

## 本文「AIの残高が切れて、約4週間止まっていた」

- 保存先パス：`src/assets/blog/lineworks-ai-secretary-events/tamashiro-yusuke-silent-phone.webp`
- 用途：本文「AIの残高が切れて、約4週間止まっていた」
- alt：何も届いていないスマホの画面を見つめ、玉城祐輔があごに手を当てて考えているイラスト
- 添付する正本シート：tamashiro-yusuke-character-sheet-v5.png（正本の場所：`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`）
- 縦横比：3:2（1536x1024）。切らずにそのまま使う
- 完了: - [x]

```text
Use the attached tamashiro-yusuke-character-sheet-v5.png as the canonical illustration identity reference. Do not use a portrait photo to regenerate his face.
Draw the exact same Tamashiro Yusuke: a petite 160 cm Japanese adult business professional rendered as an approximately 2.0-head-tall cute-pop chibi. His oversized head occupies about half the total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve the exact broad rounded-square face, neatly swept short dark-brown hair silhouette with the lifted front and small viewer-right side tuft, thick straight brows, large warm-brown eyes, medium ears, peach cheeks, and friendly broad tooth-showing smile from the reference sheet. Preserve the canonical deep navy two-button suit, crisp white button-down shirt, solid dark navy tie, matching short trousers, and masculine black lace-up Derby shoes. No long legs, tall or slim proportions, child identity, face redesign, hairstyle change, costume variant, lapel pin, logo, watermark, photorealism, or 3D.

Scene/action: Tamashiro Yusuke stands in an office looking at his smartphone, which shows an empty chat screen with no new messages. Beside him floats a small robot-assistant speech bubble icon that is greyed out with a nearly empty battery symbol, suggesting the AI assistant has quietly stopped. A wall calendar behind him has several days that passed without marks. He realizes something is wrong. Any phone screens, papers, or cards must show only simple abstract shapes, lines and icons, with no readable letters, numbers, or logos.
Expression/pose: thinking / slightly concerned, one hand on chin.
Background: plain office wall with a calendar, calm muted tones.
Aspect ratio: 3:2
```
