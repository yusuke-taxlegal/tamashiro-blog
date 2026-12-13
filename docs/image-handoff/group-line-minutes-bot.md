# 画像の引き継ぎ：group-line-minutes-bot

- 状態：設置済み（2026-12-13 Codex CLI で生成・正本と目視で照合）

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

2026-12-12、Codex CLI の利用枠が切れた（「Your workspace is out of credits」）ため、この記事の挿絵2枚は作れなかった。図（diagram-・screen-）はそろっている。

画像を置いたら：ヒーローはフロントマターに `heroImage` を足してコメントを消す。本文の挿絵はプレースホルダーのコメントを `![alt](../../assets/blog/<slug>/<名前>.webp)` に置き換える。記事の冒頭（フロントマターの直後）に証跡コメント2行を足す：

```md
<!-- product-article-character-sheets: accounting-staff-character-sheet-v1.png, rira-character-sheet-v3.png, tl-four-character-style-master-v2.png -->
<!-- product-article-character-check: hero-and-body-verified -->
```

## ヒーロー

- 保存先パス：`src/assets/blog/group-line-minutes-bot/hero-rira-accounting-staff-chat-memo.webp`
- 用途：ヒーロー
- alt：Rira🌸がチャットの吹き出しを「決まったこと」と「まだ決まっていないこと」の2つのメモに仕分け、総務・経理担当者がうなずいているイラスト
- 添付する正本シート：rira-character-sheet-v3.png、accounting-staff-character-sheet-v1.png、2026-09-19_style-unified/tl-four-character-style-master-v2.png（正本の場所：`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`）
- 縦横比：3:2（1536x1024）。切らずにそのまま使う
- 完了: - [x]

```text
Use the attached rira-character-sheet-v3.png as the canonical identity reference.
Draw the exact same Rira: an approximately 2.0-head-tall cute-pop Japanese chibi AI secretary. Her oversized head occupies about half her total height; keep the torso, arms, and legs visibly short, with a low center of gravity, small rounded feet, and compact round silhouette. Preserve her rounded short dark-brown bob, side-swept bangs, large deep plum-brown eyes, peach cheeks, and gentle smile. Keep the canonical asymmetry unchanged: on the viewer-right hair side, a compact cluster of TWO pale-lilac five-petal blossoms, one large above and one small below, with mint leaves; on the viewer-left side, one tiny pale-lilac blossom and two small mint leaves. The slim silver-lilac earpiece must always remain on the viewer-right ear area. Preserve the white long-sleeve blouse, rounded pale-lilac collar and cuffs, deep-plum A-line midi skirt, and dark-plum low heels. No long legs, tall or slim proportions, child identity, mirrored accessories, costume variant, logo, watermark, photorealism, or 3D.

Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

Use tl-four-character-style-master-v2.png as the shared drawing-style reference so both characters share one consistent outline weight, eye rendering, and shading. Keep each character identical to their own sheet; do not blend faces or exchange clothing.

Scene/action: A large smartphone stands in the center showing a long group chat of many small speech bubbles flowing upward. Rira stands to the left of the phone, gathering the scattered bubbles with both hands and neatly stacking them into a tidy two-section memo sheet (one section marked with a check icon, the other with a question-mark icon). The accounting staff member stands on the right holding her own phone, looking at the neat memo with relief. Any phone screens, papers, or cards must show only simple abstract shapes, lines and icons, with no readable letters, numbers, or logos.
Expression: Rira gentle smile, focused; accounting staff relieved.
Background: soft pastel office background with pale lilac and light blue accents.
Aspect ratio: 3:2
```

## 本文「グループLINEは、決まったことが流れていく」

- 保存先パス：`src/assets/blog/group-line-minutes-bot/accounting-staff-endless-chat.webp`
- 用途：本文「グループLINEは、決まったことが流れていく」
- alt：総務・経理担当者が、どこまでも続くグループLINEの吹き出しをスクロールしながら、決まったことを探して困っているイラスト
- 添付する正本シート：accounting-staff-character-sheet-v1.png（正本の場所：`00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/`）
- 縦横比：3:2（1536x1024）。切らずにそのまま使う
- 完了: - [x]

```text
Use the attached accounting-staff-character-sheet-v1.png as the canonical identity and outfit reference.
Draw the exact same accounting staff member: an adult Japanese female accounting and back-office professional rendered as an approximately 2.0-head-tall cute-pop chibi. Her oversized head occupies about half the total height; keep the torso, arms, and especially the legs short, with a low center of gravity and compact rounded adult silhouette. Preserve her warm medium-brown hair with side-swept fringe, one slim face-framing strand, and low side ponytail over her right shoulder, large warm-brown eyes, tidy eyebrows, rounded face, and peach cheeks. Preserve the light-blue long-sleeve collared blouse, deep-navy buttoned office vest, charcoal-gray knee-length straight skirt, practical medium-gray open cardigan with ribbed cuffs, and dark-brown flat office loafers with rounded toes and flat sturdy soles. Keep the same face, hair, proportions, and clothing in every pose. No long legs, tall or slim proportions, child identity, school uniform, mini skirt, pumps, ballet flats, pointed shoes, high heels, flowers, headset, logo, watermark, photorealism, or 3D.

Scene/action: The accounting staff member sits at her desk scrolling endlessly up a smartphone group chat. A tall column of speech bubbles stretches far above the phone, and she cannot find the one message where something was decided. A notebook in front of her is open but blank, pen in hand. Any phone screens, papers, or cards must show only simple abstract shapes, lines and icons, with no readable letters, numbers, or logos.
Expression: tired / worried
Background: simple office desk, muted afternoon tones.
Aspect ratio: 3:2
```
