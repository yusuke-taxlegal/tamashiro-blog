# 2026-12-11 記事：Typeless×Soundcore Work（小さな声でもMacに文字が入る）

- 記事：`src/content/blog/typeless-soundcore-work.md`（分類「AIの使い方」）
- 元にした下書き：Claude Doc「下書き：Typeless×Soundcore Workの記事（ysk.life）」
- 玉城さんの体験（本人の言葉から）：襟元に付けている／主に事務所の自分の席／50ドル分の特典は申し込んだ（とてもありがたい）／周りに人がいても相当小さい声で入力できる

## 公式で確かめたこと（2026-12-11）

アンカー・ジャパンのお知らせとよくある質問、Typeless の製品ページ・設定ガイド・料金、Soundcore の特典ページの6つ。

- 下書きの「不具合で配信が一時止まった」は、公式に理由が書いていないので「新規の配信がいったん止まっていた」に直した
- 下書きの「2回たたくのは Mac と Windows だけ」は公式に書いていないので、「スマホではキーボードのボタンで動かす」に直した
- 内蔵マイクが使われるときの対処は、アンカーのよくある質問（ホーム画面の「Soundcore Work」で［接続］）に合わせた
- Pro の料金の数字（年払い月12ドル・月払い月30ドル）は、変わりやすいので本文に書かず「年払いのほうが安い」とした

## 確かめきれなかったこと（本文では断定していない）

- ファームウェアの番号：よくある質問は「03.58 以降」、お知らせは「改善版 v03.68」。本文は「最新にする」とだけ書いた
- 日本で買った本体が50ドル特典の対象か：公式に条件が無い。本文に「公式の案内に書かれていない」と書いた
- 特典の申し込み期限：公式に記載なし
- Typeless 無料プランの週の語数の上限：公式に数字なし

## 画像

- キャラクター挿絵3枚（Codex CLI で生成。正本：玉城 v5・共通見本 v2・カジュアル v3（衣装だけ）・Rira v3・総務経理 v1。生成後に正本と並べて目視）
  - hero-tamashiro-yusuke-rira-whisper-office.webp
  - tamashiro-yusuke-accounting-staff-quiet-desk.webp
  - tamashiro-yusuke-rira-credit-thanks.webp
- 図解3枚（幅360pxの縦長、元は `docs/figures/typeless-soundcore-work/`）：diagram-flow・diagram-setup・diagram-modes

## 点検

- 機械検査（check_product_article.py）：警告0件
- 初見の読み手（別のAI）に読ませ、13件の指摘のうち10件を直した。直さなかったのは、玉城さん本人の感想（「とてもありがたい特典です」）と、見出しの言い直しに近い1文
- npm run build：成功。390px・1440px で横はみ出しなし、本文の画像6枚すべて表示

## 残り

- 公開（main への合流）は玉城さんの OK 待ち
- Soundcore Work 本体の Amazon の紹介リンクは無いので付けていない。付けるなら SiteStripe のリンクが要る

## 2026-12-12 追記

- 玉城さんから Soundcore Work の Amazon のアソシエイトリンク（link.amazon）をもらい、購入枠を2か所（前の記事の章の前・Typeless の枠の前）に足した。行き先は ASIN B0GVH52FLS「Anker Soundcore Work (64GB) ブラック」（for Notta ではない）、tag=tamashirotool-22 を確かめた
- 商品画像は Amazon の画像URL（m.media-amazon.com）を直接参照。ブラウザで2枚とも表示（1149×1500）を確かめた
- 玉城さんの「公開してオッケー」で main に合流して公開
