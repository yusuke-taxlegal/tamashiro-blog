# ysk.life（tamashiro-blog）｜Claude Code・Codex 共通の指示

このリポジトリで作業するAIが読む決まりです。Claude Code は CLAUDE.md の `@AGENTS.md` から、Codex はこのファイルを直接読みます。直すときはこのファイルを直します。

記事を書く・直すときは、`tamashiro-product-article` スキル（保管庫 `00_AI共通/skills/`。Claude Code は `~/.claude/skills/`、Codex は `~/.agents/skills/` から同じものが見える）と、`yasashii-bunsho` スキルを先に読みます。

## サイト概要

- **ドメイン**: https://ysk.life
- **位置づけ**: 玉城祐輔の**個人**サイト（発信・道具箱・アフィリエイト）
- **構成**: Astro + Cloudflare Pages（production branch: `main`、build: `npm run build`、output: `dist`）
- **移行・インフラの経緯**: `HANDOFF.md` を参照（DNS・Cloudflare移行は完了済み。再実行しないこと）

### ブランドの区別（重要）

`ysk.life`（個人）、個人アフィリエイト、T&Lサポート株式会社（法人）、顧客サイトのブランドを**混同しない**。
ysk.lifeの記事にT&Lの法人CTA・サービス紹介をそのまま流用しないこと。

## 記事の作り方

### ファイル配置

| 用途 | パス |
|------|------|
| 記事本文 | `src/content/blog/<slug>.md` |
| 記事の画像 | `src/assets/blog/<slug>/<name>.webp` |
| スキーマ定義 | `src/content.config.ts` |
| 記事レイアウト | `src/layouts/BlogPost.astro` |
| 作業ログ | `logs/YYYY-MM-DD-<topic>.md` |

### フロントマター

```yaml
---
title: '記事タイトル'
description: '一覧・OGPに出る説明文'
pubDate: '2026-08-15'
category: '仕事と暮らしの道具'   # 3つのどれか: AIの使い方 / 仕事と暮らしの道具 / 経営と仕事の仕組み（ほかの値はビルドで止まる）
accent: 'olive'              # olive | coral | ink のみ
heroImage: '../../assets/blog/<slug>/hero-xxx.webp'   # 任意。画像が実在する時だけ書く
---
```

- `updatedDate` は任意。中身を直したときだけ書き、記事の最後の「更新履歴」の最後の日付とそろえる（下の「書き足し・直しは更新履歴に書く」）。

### 本文の書き出し

- 記事冒頭に「T&Lサポート株式会社の玉城祐輔です。」などの自己紹介を**入れない**（ysk.lifeは本人のサイトで、名乗りは不要。法人名を出すとブランドの区別も崩れる）。
- `heroImage` は `z.optional(image())`。**未指定でもビルドは通り、記事も一覧も正常に表示される**（`ArticleCard.astro` / `BlogPost.astro` は `&&` でガード済み）。

### スマホで読みやすく書く（2026-12-10 玉城さん指示）

玉城さんから「スマホで読むと改行が少なく読みづらい。文章も少し長い。説明も長くない方がいい」と言われ、全記事をこの形に直した。新しい記事も最初からこの形で書く。詳しい見本と手順は `tamashiro-product-article` の「スマホで読みやすい形にする」にある。

- 1段落は1〜2文（短い文なら3文まで）。段落の間は空行を入れる（1行改行だけでは画面で1段落につながる）
- 長いかっこ書きは次の文に出す。前置き（「ここからが本題です」など）や言い直しは書かない
- `description` は2文まで・80字以内（目安60字）
- 数字・金額・日付・手順・ボタンの名前・注意書き・出典は削らない
- タイトルが言葉の途中で割れたら、タイトルの文は変えずに `src/lib/phrases.ts`（文節の区切り）を直す
- 書いたら `python3 ~/.agents/skills/tamashiro-product-article/scripts/check_product_article.py src/content/blog/<slug>.md` を流し、`long paragraph`・`joined lines`・`long description` の警告を0件にする

### 書き足し・直しは更新履歴に書く（2026-12-10 玉城さん指示）

公開した記事に書き足したことや直したことを、記事の冒頭に「2026年○月○日に書き足しました。」と書かない。読む人が本題に入る前に、古い経緯を読まされるため。記事の最後の「更新履歴」に書く。2026-12-10 に、JC規則財審アシスタントの記事の冒頭の追記を移し、更新日のある6本にも更新履歴を足した。

- 記事のいちばん最後（「確かめた資料」の後）に `## 更新履歴` を置く。1行目は公開した日。古い順に並べる
- 1行は「- 2026年12月10日：〜しました。」の形。何が変わったかを読む人の言葉で1〜2文で書く
- 載せるのは、中身が変わった直し（情報や手順の追加・書き直し、挿絵の追加・描き直し、題の変更）。言い回し・段落の分け方・図の形だけを全記事まとめて直したものは載せない
- 更新履歴に1行足したら、`updatedDate` を同じ日にする。最後の行の日付と `updatedDate` はいつも同じ
- 新しい記事には、最初は付けない。初めて中身を直したときに、公開の行と一緒に足す
- 本文で日付が要る説明（「画面の名前は、2026年12月10日に私が見たときのものです」「○月○日に公式情報を確認しました」）は、追記ではないので本文に残す
- 見本：`src/content/blog/jc-kisoku-zaishin-mcp.md` の最後

### 本文中の画像

```markdown
![日本語の具体的なalt](../../assets/blog/<slug>/office-entry.webp)
```

- 形式は `.webp`、実寸は横1500〜1700px程度（ヒーローは 1536x1024 実績あり）。表示は Astro の `<Image>` が最適化する。
- 商品写真は Amazon 提供元のリモートURLを直接使い、自サイトへ再アップロードしない。
- **楽天は逆**。楽天の商品画像はダウンロードして自サイトに置く（`src/assets/blog/<slug>/` または `public/toolbox/`）。楽天サーバーからの直接読み込みはしない。
- 挿絵は実物写真ではなく「利用場面を伝えるイメージイラスト」とする。

---

## アフィリエイト（Amazon・楽天）

- 設定の正本は `src/lib/affiliate.ts`。広告表記の文章、許可するリンクのホスト、画像の扱いをここに集約している。**表示文言を各ページに直接書かない。**
- 楽天アフィリエイトの手順・リンク形式・記事への貼り方は `docs/rakuten-affiliate.md` を参照する。
- 使ってよいリンクの形は次のとおり。素の商品ページURLを貼ると紹介料が出ない。
  - Amazon: `https://amzn.to/...`、`https://link.amazon/...`（2026年9月以降SiteStripeが発行する新形式）、または `tag=tamashirotool-22` 付きの商品URL
  - 楽天: `https://hb.afl.rakuten.co.jp/...` または `https://a.r10.to/...`
- 購入リンクの `<a>` には必ず `target="_blank" rel="sponsored noopener noreferrer"` を付け、すぐ下に「広告・アフィリエイトリンクです」と明記する。
- 貼り間違いは `npm run check:affiliate` で検出できる。記事を書いたら実行する。
- 楽天は**掲載サイトの事前登録が必須**。`src/lib/affiliate.ts` の `stores.rakuten.enabled` が `false` のうちは、楽天リンクを本番に出さない。

---

## 画像の作り方（Claude Code環境）

**Claude Code 自体に画像生成機能は無いが、Codex CLI の標準画像生成ツールを呼び出して生成する。**
ChatGPTのサブスク枠で動き、APIキーは要らない。これが既定の手順。「生成したふり」をしない。

```bash
codex login status   # 「Logged in using ChatGPT」を確認してから着手する
```

手順の正本は `tamashiro-product-article` スキルの `references/claude-code-runtime.md`。
生成は同スキルの `scripts/generate_character_image.sh` を使う。要点だけ再掲する。

- **モデル名を書かない。** 「gpt-image-2.5で」と指定すると `OPENAI_API_KEY` を要求されて失敗する。
- **正本シートを参照画像として渡す。** Codexに `view_image` でローカルPNGを読ませ、画像生成ツールへ渡させる。
  参照なしで名前だけ似せた人物や一般人物を代替にしない。
- 生成後は **Readツールで画像を開き、正本シートと並べて目視照合する**。`CHARACTER_GUIDE.md` の「生成後の確認項目」を使う。
- WebPへ変換して `src/assets/blog/<slug>/` へ置く。リポジトリの `sharp` を使う。
- 比率は横長。**生成物を切って比率を合わせない。** 1536x1024（3:2）で出たものは3:2のまま使う。
- 画像を置いたら `heroImage` 追記 → プレースホルダー置換 → 証跡コメント追加 → 機械検査 → `npm run build` の順で仕上げる。

### 画像ハンドオフ（Codexが使えないときの退避）

`codex` が未ログイン・未インストール、**ChatGPTの利用枠切れ**、または記事だけ先に仕上げたい場合は、
記事本文を先に完成させ、画像は後日ユーザーが **ChatGPT（GPT Image 2）** で生成する。
枠切れは生成の途中で起きるため、**作れた分は設置し、残りだけを引き継ぐ**。

#### クラウド（スマホ・ブラウザの Claude Code）で書いたときは、PC で仕上げるよう促す

クラウドのセッションには Codex CLI が無いので、キャラクター挿絵は作れない。記事・図・引き継ぎファイルまでをブランチに push して下書きの PR にし、最後の報告で次の3つを伝える（2026-10-26 玉城さん指示）。

1. 「続きは PC で仕上げてください」と、残っているのが挿絵と公開だけであること
2. PC での再開の仕方：PC のターミナルでこのセッションの最初のリポジトリのフォルダ（このリポジトリなら `~/Cursor/tamashiro-blog`）へ移り、`claude --teleport` を実行してこのセッションを選ぶ。クラウドのセッションで `/teleport` と打つと、貼るコマンドが出る。会話の履歴とブランチが PC に移る。そのフォルダに未コミットの変更があると止まるので、別のセッションが作業中なら終わってから行う
3. PC で言う一言：「イラスト含め、仕上げたい」

PC で「イラスト含め、仕上げたい」（または「ysk.lifeの挿絵仕上げ：〇〇の記事」）と言われたら、`ysk-sashie-shiage` スキル（保管庫 `00_AI共通/skills/`）の手順で仕上げる。要点は、`docs/image-handoff/<slug>.md` のとおりに Codex CLI で挿絵を作り、正本シートと並べて目視で確かめ、「画像がそろった後の手順」で仕上げる。push まで行い、main への合流（公開）は玉城さんの OK を待つ。

### ⚠️ ysk.life固有の最重要制約：存在しない画像パスを書かない

Astro は `heroImage` と本文の相対画像パスをビルド時に解決する。
**実在しないファイルを指すパスを書くと `npm run build` が失敗し、Cloudflare Pages のデプロイも落ちる。**
したがって、**画像ハンドオフへ退避して画像が未生成のままコミットする場合**は、次を厳守する。

1. **`heroImage` はフロントマターから丸ごと省略する**（空文字やダミーパスを書かない）。
2. **本文の画像は `![]()` 記法を書かず、HTMLコメントのプレースホルダーにする**。

```markdown
<!-- 画像プレースホルダー: 会社の玄関での鍵運用シーン
     生成後の保存先: src/assets/blog/<slug>/office-entry.webp
     alt: 小さな会社の入口で総務担当者が指紋認証パッドを使い、社長が見守っているイメージイラスト
     → 画像設置後、この行を ![alt](../../assets/blog/<slug>/office-entry.webp) に置き換える -->
```

### 引き継ぎファイルを作る（ハンドオフへ退避したときだけ）

記事ごとに `docs/image-handoff/<slug>.md` を作成し、以下を画像1枚ごとに記載する。
Codexで生成しきれた記事では不要（生成の記録は `logs/` に残す）。

- 保存先パス（`src/assets/blog/<slug>/xxx.webp`）
- 用途（ヒーロー／本文セクション名）
- alt文言（記事本文のプレースホルダーと完全一致させる）
- 生成プロンプト（`CHARACTER_GUIDE.md` のコピペ用プロンプト全文 ＋ `Scene/action` `Expression` `Background` `Aspect ratio` を埋めたもの。ユーザーがそのまま貼れる完成形で書く）
- 添付する正本シートのファイル名
- 完了チェックボックス `- [ ]`

冒頭に使い方メモを置く:

> ChatGPTで GPT Image 2 を選び、記載の正本シートを画像添付のうえ、下記プロンプトをそのまま貼り付けて生成してください。
> 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」で崩れがないか確認し、`.webp` に変換して指定パスへ保存し、チェックを入れてください。

### キャラクター参照画像（正本）

イラストは**約2頭身のちびキャラ**で統一する（写真ベースにしない）。
**正本と、キャラごとのコピペ用プロンプトは、Obsidian Vault側の下記ガイドが唯一の正本**（このリポジトリには含まれない）。

**ガイド**: `00_Obsidian/01_T&L_収益化プロジェクト/brand-assets/tl-support/character-sheets/CHARACTER_GUIDE.md`
**正本画像**: 同ディレクトリ

| キャラクター | 正本ファイル | 主な用途 |
|---|---|---|
| 玉城祐輔（標準） | `tamashiro-yusuke-character-sheet-v4.png` | 講師、専門家、公式な場面 |
| 玉城祐輔（ビジネスカジュアル） | `tamashiro-yusuke-business-casual-character-sheet-v3.png` | DX支援、SNS、親しみやすい解説 |
| Rira | `rira-character-sheet-v2.png` | AI秘書、案内、整理、提案 |
| Riku | `riku-character-sheet-v2.png` | PC操作、ファイル操作、現場実行 |
| 悩める社長 | `worried-business-owner-character-sheet-v1.png` | 経営課題、資金繰り、相談前後の変化 |
| 総務・経理担当者 | `accounting-staff-character-sheet-v1.png` | 経理、書類整理、バックオフィス改善 |

**ysk.life では上記6キャラすべてを使ってよい。** 記事の場面に合うキャラを選ぶ。

- ※ 古い `01_T&L_Projects/T&L_マーケ02/キャラ画像/` は「元設定」であり正本ではない。**参照しない**（ガイド内で元設定として明示されている）。
- プロンプトは**自作しない**。`CHARACTER_GUIDE.md` の各キャラ「コピペ用プロンプト」（英語の同一性固定ブロック）をそのまま使い、末尾の
  `Scene/action:` / `Expression:` / `Background:` / `Aspect ratio:` だけを記事の場面に合わせて埋める。
  複数キャラを同時に出す場合は、ガイド末尾の「3人を同時に出す場合」のブロックを使う。
- ChatGPTには**該当キャラの正本シートを画像添付**する（プロンプト本文が添付ファイル名を参照している）。
- **Aspect ratio**: ysk.lifeは横長。ヒーローは 3:2（1536x1024 実績）、本文挿絵は 16:9（1672x941 実績）のいずれかに合わせる。
- ※ note向けの「白い正方形キャンバス＋上下ホワイトレターボックス」制約は **Nano Banana Pro 固有のもの。GPT Image 2 では付けない**。
- 生成後は `CHARACTER_GUIDE.md` の「生成後の確認項目」チェックリストで確認する（Riraの花の位置、Rira/Rikuのイヤーピースが視聴者から見て右側、頭身、靴の種類など、崩れやすい箇所が列挙されている）。

### 画像がそろった後の手順

1. 画像を `src/assets/blog/<slug>/` に配置する。
2. フロントマターに `heroImage` を追加する。
3. 本文のプレースホルダーコメントを `![alt](../../assets/blog/<slug>/xxx.webp)` へ置換する。
4. `docs/image-handoff/<slug>.md` のチェックを埋める。
5. **`npm run build` を実行し、成功を確認してからコミットする**（画像パス解決の検証を兼ねる）。

---

## note記事（T&L_マーケ02）との関係

Obsidian Vault の `01_T&L_Projects/T&L_マーケ02/T&L支援_統合マスタープロンプト_V39.md` は、
**note・SNS向けのT&L法人コンテンツ**を生成するフロー（C1〜C10）で、**このリポジトリには適用されない**。

| | note（T&L_マーケ02） | ysk.life（本リポジトリ） |
|---|---|---|
| 主体 | T&Lサポート株式会社 | 玉城祐輔 個人 |
| 成果物 | Vault内Projectフォルダの `.md` | Astroのcontent collection |
| 画像パス | `Image/thumbnail/`・`Image/sections/` | `src/assets/blog/<slug>/` |
| 未生成時 | プレースホルダーでも実害なし | **ビルドが落ちる**（上記制約を厳守） |
| 画像比率 | 1:1キャンバス＋16:9レターボックス | 横長そのまま |
| CTA | T&L法人CTA必須 | 法人CTAを流用しない |

同じテーマを両方で出す場合も、記事は書き分ける。

## Git運用

- 作業ブランチで進め、`main` へ直接コミットしない。
- **`git add .` を使わない**（未追跡の引き継ぎメモ等を巻き込むため、対象ファイルを明示して `git add` する）。
- 記事公開の変更と、道具箱・OGP画像などの別作業を同じコミットに混ぜない。
- 作業内容は `logs/YYYY-MM-DD-<topic>.md` に記録する。
