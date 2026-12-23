# 2026-12-23 Gemini for business の記事

- 記事：`src/content/blog/gemini-for-business.md`（未公開。ブランチ `claude/gemini-for-business`）
- 挿絵3枚（Codex CLI）：ヒーロー＝玉城・Rira、本文＝総務・経理担当者、悩める社長・Riku。正本シートを画像で渡し、できた絵と見比べた
- 図解3枚：`docs/figures/gemini-for-business/`（縦長・幅360px）
- 事実：Google の公式ページを 2026-12-23 に確かめた。原文は `~/research/gemini-for-business/sources/`
- 公式で確かめられなかったこと：画面の日本語対応と、メモが英語になることがある点は、玉城さん作の案内ページをもとに書いた
- 文章：14項目の点検のあと、流れを知らない読み手に2回読ませ、6件と7件を直した
- 確かめ：機械検査は警告0件、`npm run build` と `npm run check:affiliate` は成功。390px と 1440px で横はみ出しなし、画像はすべて表示、og:image は 200
- 手元では `/api/engagement` が 404 になる（本番の Functions だけで動くため）
- していないこと：imozuru の map.md・report、imogui の検算（記事に計算した数字は無い）
