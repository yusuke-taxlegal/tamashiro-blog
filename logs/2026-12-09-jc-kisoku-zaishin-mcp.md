# 2026-12-09 JC規則財審アシスタントを MCP にした記事

## 何をしたか

自作の JC規則財審アシスタント（kisoku-zaishin.com）を MCP にして、ChatGPT・Claude から図解マニュアルを読めるようにした話と、ChatGPT につなぐ6つの手順の記事を書いた（`src/content/blog/jc-kisoku-zaishin-mcp.md`）。

## 確かめた事実

- MCP の入口は `https://kisoku-zaishin.com/check/mcp`。道具は読むだけの4つ（list_manual_topics・get_manual_topic・search_manual・check_agenda_numbers）
- 許可のページ（/check/oauth/authorize）の文言は `~/Cursor/gian-marugoto-check/src/worker/mcp/oauth.ts` から写した。開いてから10分で切れる
- Claude は 2026-12-08 にコネクタの一覧に載った。ChatGPT のプラグインの一覧は同じ日に申し込み、審査中
- OpenAI のヘルプでは、URL を貼ってつなぐ設定は ChatGPT web のもので、Business・Enterprise・Edu のプランの案内。Plus で使えるかは書かれていない。記事では「使える」と書かず、手順2で項目が出るかで分かると書いた
- 議案番号 610-01K-0926K → 想定のコンプラ番号 C26-610-□□26S-01K（末尾の01は沖縄地区の扱い）。出典はコンプライアンスマニュアル［協議会用］p.4

## 画像

- 挿絵3枚（Codex CLI・gpt-6-astra）：玉城祐輔と悩める社長。正本シート tamashiro-yusuke-character-sheet-v5.png・worried-business-owner-character-sheet-v1.png・tl-four-character-style-master-v2.png を毎回渡し、並べて目視で確かめた
- 画面の見本・図8枚：`docs/figures/jc-kisoku-zaishin-mcp/` の HTML を Playwright で2倍で撮り、WebP（品質82）にした。合言葉は「••••」で隠した。ChatGPT の注意の文は作らず、灰色の帯にした

## 検査

- check_product_article.py：問題なし
- yasashii-bunsho の14項目と、流れを知らない読み手に2回読ませる点検（1回目の指摘を直し、2回目の3件も直した）
- npm run build：成功。1440px・390px で記事の画像がすべて表示、横のはみ出しなし、共有ボタン4つ、og:image と canonical を確認
