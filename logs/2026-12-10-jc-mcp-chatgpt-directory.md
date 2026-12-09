# 2026-12-10 JC規則財審アシスタントの MCP の記事：ChatGPT のプラグインの一覧に載ったので手順を書き直す

- 12/10 6:02 OpenAI から承認のメール。玉城さんが「1.0.1 を公開」を押し、ChatGPT のプラグインの一覧に載った
- 記事の ChatGPT の手順を、URL を貼る6つの手順から、一覧から足す4つの手順（探す→インストール→合言葉→@で質問）に書き直した。URL を貼るやり方は「一覧に出てこないとき」に文だけで残した
- 図：新しく `fig-install.html`（一覧で探して［プラグインをインストール］）。`fig-routes.html` を「どちらも一覧から」に、`fig-step5`・`fig-step6` の番号を③④に。Playwright（tl-seminar-console-mcp2 の node_modules を NODE_PATH で借りた）で2倍で撮り、cwebp -q 82
- 使わなくなった画像（screen-step1-plugins・screen-step3-form・screen-step4-create）は残してある
- yasashii-bunsho の14項目の点検と、流れを知らない読み手（別のAI）の点検をした。指摘10件のうち、今回書いた所の「合言葉を入れるページ」が手順3の許可のページと結びつかない、を直した。ほかは前からの文で、今回は直していない
- スマホのアプリから入れられるかは、OpenAI のヘルプに書かれていない。玉城さんが iPhone の ChatGPT アプリで入れられることを確かめたので、手順1とよくある質問に書いた

## 2回目（同じ日・玉城さんの指示「前からの9件も直して」「合言葉の取得申請方法も掲載して」）

- 合言葉の申し込み方を「つなぐ前に用意するもの」に4つの手順と図（`fig-passcode.html` → `screen-passcode-request.webp`）で足した。画面は玉城さんのスクリーンショットの kisoku-zaishin.com/check/ の入口をもとに見本を作った
- 前からの指摘を直した：規則財政審査の一言説明、MCP の説明を冒頭へ、コンプラ番号の呼び名をそろえる、合言葉の管理の文、つまずいた話を削る、データの扱いの言い直しを削る、「公式の情報」を「確かめた資料」に（kisoku-zaishin.com は「私のサイト」と書いた）。「データの扱い」のページはもともとリンクがあったので変えていない
- 2回目の流れを知らない読み手の指摘9件のうち、7件を直した。「合言葉を教えてくれた方」は、gian-marugoto-check の src/worker/moushikomi.ts で、申し込み直すと今の合言葉（env.PASSCODE）がメールで届くことを確かめて、「もう一度申し込む」に書き換えた。冒頭の会話の「コンプラ番号」（JC の人の言葉のまま）と、ChatGPT が出どころを省いた話（作った経緯として残す）は直していない

## 3回目（同じ日・玉城さんの指示「イラストを、スマホで使っているイメージに差し替えて」）

- 挿絵3枚（ヒーロー・「なぜ MCP にしたのか」・「うまくつながらないとき」）を、ノートパソコンからスマホを使う場面に描き直した。ファイル名は前と同じで上書き
- Codex CLI（-m gpt-6-astra）。tamashiro-product-article の generate_character_image.sh に -m を足した写しで、3枚を同時に作った。正本シート tamashiro-yusuke-character-sheet-v5.png・worried-business-owner-character-sheet-v1.png・tl-four-character-style-master-v2.png を毎回渡し、CHARACTER_GUIDE.md のコピペ用プロンプトに場面だけを足した。「ノートパソコンを出さない・文字を入れない」も書き足した
- 正本と並べて見た：玉城（ネイビーのスーツ・青いネクタイ・黒い紐の革靴・髪と笑顔）、悩める社長（無精ひげ・グレーのブルゾン・縞のポロ・ベージュのパンツ・茶色のワークブーツ）ともに正本どおり。ノートパソコンは出ていない
- 本文の2枚の説明文（alt）を「スマホで質問」「スマホを手に」に直した

## 4回目（同じ日・玉城さんの指示「ブログ記事にもこの連携のことを書き足して」）

- 節「答えから、図解マニュアルの画面へ移れる」を「AI に聞くと、出どころを付けて答える」の後に足した。冒頭の12月10日の書き足しにも一文足した
- 図 diagram-ai-web-link.webp（docs/figures/jc-kisoku-zaishin-mcp/fig-link.html を shot.cjs で撮った）。ChatGPT の答えの見本と、図解マニュアルの見本（AI につなぐ案内・有効期限の見出し）を並べた。答えの文は get_manual_topic mitsumori#kigen の本番の答えに合わせた
- ご支援の案内（Web 版だけ・3回目から30日に1回）は、記事の話から外れるので書いていない
- 流れを知らない読み手に2回読ませた。1回目4件（「画面で見る」の形・「画面が動く」の意味・「リンクが付く」と言い切って後で「AI が決める」の食い違い・どの合言葉か）、2回目3件（URL の実例・押し方・合言葉の画面が出る理由）をすべて直した
- 本体のフォルダ（tamashiro-blog）は別のセッションが codex-kimari のブランチで CLAUDE.md→AGENTS.md の改名を進めていたので触らず、worktree（tamashiro-blog-renkei・ブランチ renkei-ai-web）で作業した
