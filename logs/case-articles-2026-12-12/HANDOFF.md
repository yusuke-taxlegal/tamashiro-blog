# 事例ブログ56本の引き継ぎ（2026-12-14 更新）

新しいセッションは、このメモから始めてください。最初に言う一言の例：「ysk.life の事例記事の挿絵の続きをやって。引き継ぎは logs/case-articles-2026-12-12/HANDOFF.md」。

## いまの状態（2026-12-14 4時）

- 作業場所：worktree `~/Cursor/_worktrees/ysk-case-articles`、ブランチ `claude/case-articles`。origin に push 済みで、未コミットの変更は無い
- 下書きの PR：https://github.com/yusuke-taxlegal/tamashiro-blog/pull/21 （まとめて合流しない。記事ごとに玉城さんの OK をもらってから公開する）
- プレビュー：https://claude-case-articles.tamashiro-blog.pages.dev （push のたびに自動で新しくなる）
- 挿絵がそろった記事：**56本のうち21本**。残りの記事は本文と図だけが表示され、挿絵の場所には HTML のコメントが入っている
- 残りの挿絵：**63枚**（一覧は作業フォルダの `run2/left.txt`）
- 12/13 21時20分からの生成で12枚できた。そのうち6本分は記事に置いた。12/14 2時20分に予約していた次の生成は、セッションが終わったため動いていない（新しい画像は無い）

### 作ったが、まだ記事に置いていない画像（その記事の残りの挿絵が無いため）

`run2/png/` にある。記事の挿絵がそろったら置く。

- freee-ai-journal-suggestions：tamashiro-yusuke-two-trays
- jizokuka-plan-29-questions：tamashiro-yusuke-worried-business-owner-redpen
- keiei-kakushin-plan-qa：riku-building-app
- lecture-acceptance-letter-auto：hero-tamashiro-yusuke-rira-acceptance-letter
- household-contracts-ledger：tamashiro-yusuke-car-five-minute-check
- lecture-request-hearing-page：hero-accounting-staff-tamashiro-yusuke-hearing-form

## 作業フォルダ（git の外）

`~/Cursor/_worktrees/ysk-case-articles-work/`（一時フォルダから写した。中の住所もここに直してある）

- `run2/jobs.json`：挿絵ごとの保存先・alt・プロンプト・渡す正本シート
- `run2/png/<slug>__<name>.png`：できた画像。`run2/left.txt`：まだの挿絵
- `run2/apply.py <run2> <slug>...`：worktree の中で動かす。挿絵がそろった記事だけ、WebP にして置き、heroImage・本文の画像の行・証跡のコメント・引き継ぎのチェックを書く（足りない記事は SKIP）
  - 本文にヒーローのプレースホルダーが無い記事は「NOPLACEHOLDER / NOHERO」で止まる。daily-todo-company-portal はこれで、手で置いた
- `agy/batch.sh <番号> <ID...>`：Antigravity CLI（agy）で、1回に6枚までまとめて作らせる
- `agy/collect.py <run2>`：agy の出力（`~/.gemini/antigravity-cli/brain/*/`）を `run2/png/` に集め、`left.txt` を作り直す
- `agy/later.sh`：集める → `left.txt` の先頭36枚を6枚ずつ3つ並べて作る → 集める → `agy usage`。バッチの番号は前の続きから付く
- `record.py`：生成の記録（CSV）を作り直す

## 画像の作り方（決まったこと）

- **画風は Nano Banana（Antigravity CLI の generate_image）で決まり**（玉城さんが「この画風で残りも作って」と承認）
- agy はいま個人アカウント（Google AI Pro）でログインしている。ビジネスアカウントの画像の枠は使い切っていて、戻るのは約1週間後
- 個人アカウントは **5時間で約12枚**が上限。上限に当たると 429 で止まる。`agy usage` で戻る時刻が分かる（表示は UTC）
- 正本シートは1枚あたり3枚まで渡せる。4枚以上になるときは style-master を外す（mkreq.py が自動で外す）
- Codex は、個人とビジネスのどちらも「クレジット切れ」で止まっている。時間がたっても戻らない。ChatGPT でクレジットを足さない限り使えない
- 生成の記録と分析は `logs/image-generation/`（2026-12-13-analysis.md と CSV 2つ）

## 1回分の進め方

1. `agy usage` で5時間の枠が戻っているか確かめる
2. `zsh ~/Cursor/_worktrees/ysk-case-articles-work/agy/later.sh` を動かす（時間がかかるので、裏で動かす）
3. できた画像を Read で開き、正本シートと見比べる。とくに見るところは次のとおり
   - Rira：花が見る人から見て右に2つ・左に1つ。イヤーピースは見る人から見て右
   - Riku：イヤーピースは見る人から見て右
   - 玉城：顔・紺のスーツ
   - 読める文字・ロゴが入っていないか
4. worktree で `python3 <作業フォルダ>/run2/apply.py <作業フォルダ>/run2 <slug>...` を動かす
5. `check_product_article.py` と `npm run build` を通す
6. 記事ごとに add と commit を1つのコマンドで行い、`claude/case-articles` に push する
7. 次の回は、5時間後に予約する

## 玉城さんに見てもらうこと（返事待ち）

- 前に聞いた7つの質問の答え
  - CHAT_WEBHOOK_SCHEDULE
  - 動画の記事の「1分約2円」と約60本
  - JC の AI 秘書は止めたか
  - office-morning-task-mail と、よつばのメールの不具合
  - ポータルの記事の分け方
  - decision-log の例
  - 記事の長さをそろえるか
- 作り直すかもしれない絵
  - annual-fee のヒーロー（玉城が机の上にいる）
  - incoming-documents-auto-filing の rira-unknown-document-keep（トレーに「INBOX」と読める文字がある。置いたが、まだ伝えていない）

## 公開するとき

- 記事ごとに OK をもらってから、git-main-release で行う。pubDate（いまはすべて 2026-12-12）を公開する日に直す
- ysk.life には会社名・法人の案内を出さない

## その他のやり残し

- 保管庫のあさと事務所の作業ログ（`01_T&L_収益化プロジェクト/projects/司法書士法人あさと事務所/2026-12-12_ysk.lifeの事例記事_事務所の仕組みを名前を伏せて書いた.md`）が、未コミットのまま。保管庫では add と commit を1つのコマンドで行う

## 最初に決めたこと（玉城さんの答え・12/12）

- 名前：宜野湾JCは実名、ほかの事務所・団体・お客様は伏せる
- 数字：効果の数字の文は最初から書かない（【 】の空欄も置かない）
- 下書き10本（tl-ai-academy 06_cases）：事実を確かめる材料にだけ使う
- 1-A1（代表メールとFAX）と1-A2（グループの連絡）は、比べる1本（shared-inbox-mail-fax-chat）にまとめた
- チェックの意味の「印」を、本文・alt・引き継ぎ・図2枚（paper-circular-digital-read-check）から外した

## 2026-12-14 追記：挿絵がすべてそろった

- 56本すべてに挿絵を置き、claude/case-articles に push した。残りは公開（記事ごとに玉城さんの OK → git-main-release）だけ
- 残りの63枚は Gemini API の Nano Banana 2（gemini-3.1-flash-image）で作った。道具は ~/Cursor/_worktrees/ysk-case-articles-work/gen_gemini.py、鍵は 1Password の YSK_BLOG_GEMINI_API_KEY（個人のアカウント）
- 作り直しを含めて生成は145回（gemini-log.csv）。崩れやすいのは、Rira のイヤーピースの左右、指示文の英単語（invoice・receipt・bank）が絵の文字になること、スタイル見本を渡すと人物が増えること
- 対策：スタイル見本を外す（NO_MASTER=1）、Rira を絵の右側に立たせる、指示文から英単語を言い換える。shared-inbox のヒーローは丸ごと左右逆だったので反転して使った
- まだ聞いていること（7つの質問）、incoming-documents の「INBOX」の文字、会社の Google Cloud のプロジェクトの片づけは、前の項目のまま
