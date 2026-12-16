# 2026-12-16 記事：NFCカードで入会ページを開く（下書き・未公開）

- ブランチ：article/nfc-card-nyukai-link（main には入れていない。公開は玉城さんの OK 待ち）
- 記事：src/content/blog/nfc-card-nyukai-link.md
- 挿絵3枚（Codex 生成・正本と目視照合済み）：ヒーロー（玉城＋Riku）、確かめる場面（玉城＋Rira・1回目はスマホが2台描かれたので作り直し）、読めないとき（マサさん＋玉城）
- 縦長の図3枚：diagram-flow・diagram-write-steps・diagram-tap-tips（元は docs/figures/nfc-card-nyukai-link/）
- 共通の直し：src/lib/phrases.ts に KEEP_TOGETHER（「NFC Tools」を空白で割らない）を足した。タイトルに「NFC Tools」を含む記事はこの1本だけなので、ほかの記事の区切りは変わらない

## まだのこと

- カードの商品ページ（Amazon B08WRV4NHM）が読めず、チップの種類・枚数・大きさ・材質と、商品画像付きの購入枠が未。記事の「用意するもの」に HTML コメントで目印を置き、文字のリンク（広告表記つき）だけ入れている
- NFC Tools の日本語の画面でのボタン名は未確認（記事は公式の英語のまま）

## 確かめた資料（2026-12-16）

- App Store の NFC Tools（無料・Pro Edition 600円・iOS 17 以降・日本語対応）
- wakdev：NFC Tools for iOS（iPhone XS/XR 以降）、URL の書き込み手順、ロック（元に戻せない）、読めない・書けない理由
- Apple Developer：バックグラウンドの読み取り（iPhone XS 以降・読まない条件5つ）
- NXP：NTAG213/215/216 のユーザーメモリ 144/504/888 バイト
