# 2026-12-10 記事「スマホ2台持ちをやめた。iPhone 16で仕事と個人の番号」

## 頼まれたこと

玉城さんの iPhone 16 で、個人の番号（日本通信・SIMカード）と仕事の番号（日本通信・eSIM）を1台で使うようになった話を記事にする。日本通信SIMの記事（nihontsushin-sim-minna-plan）へ、本文の中でしっかり案内する。

## 玉城さんから聞いた事実（記事の体験はこの範囲だけで書いた）

- iPhone 16。デュアルSIM
- 個人用：前から日本通信SIMを物理SIMで使っていた
- 業務用：今回、日本通信に変え、eSIMで申し込んだ
- 2台持ちが1台になり快適。個人あての連絡も業務用番号への着信も1台で受けられる。発信時にどちらの番号を使うか分かりやすく選べる。持ち物が減った
- 日本通信は安くデータを多く使え、Webで管理できて快適

## 公式で確かめたこと（2026-12-10）

- Apple「eSIMでデュアルSIMを活用する」（support.apple.com/ja-jp/109317）：ラベル（仕事・個人の例）、デフォルトの番号、データ通信は1回線、発信前の番号の切り替え、連絡先は前回の番号、通話中のもう一方の着信の条件（Wi-Fi通話・「モバイルデータ通信の切り替えを許可」）、副回線の不在着信通知
- Apple iPhone 16 技術仕様：デュアルSIM（nano-SIMとeSIM）、デュアルeSIM対応、DSDS
- 日本通信：プラン料金（290円/1GB・1,390円/20GB・2,178円/50GB）、音声は同一名義5回線まで、eSIM発行・再発行は年3回まで0円（4回目から1,100円）、クイック転送非対応、APN構成プロファイルはiPhoneに1つだけ（他社と組み合わせるならプロファイル不要の他社SIMを推奨）、留守番電話月330円、マイページ（データ量・上限・通話オプション・請求明細と支払証明書15か月分）、法人契約の条件（料金は個人と同じ・法人eSIMは1台に1つ・個人eSIMのある端末に追加不可・口座振替・スターターパック不可・個人事業主は不可）

## 玉城さんに確かめたいこと

- 仕事の番号の契約が、個人の名義か会社（法人）の名義か。記事ではどちらとも書いていない
- 仕事の番号のプラン名。記事では書かず、プラン一覧だけ載せた

## 作ったもの

- 記事：src/content/blog/iphone16-dual-sim-nihontsushin.md（見出し7・よくある疑問4・公式リンク6）
- キャラクター挿絵3枚（Codex CLI・`-m gpt-6-astra`。正本 v5・共通画風 v2・カジュアル v3・Rira v3・Riku v3 を参照画像で渡し、生成後に正本と並べて目視で確かめた）
  - hero-tamashiro-yusuke-one-iphone-two-numbers.webp
  - tamashiro-yusuke-rira-incoming-work-call.webp
  - tamashiro-yusuke-riku-call-waiting-caution.webp
- 図2枚（docs/figures/iphone16-dual-sim-nihontsushin/ の HTML を撮影）：diagram-two-phones-to-one.webp・screen-line-label-and-choice.webp
- 日本通信SIMの記事への案内：冒頭・「仕事の番号も日本通信にした理由」・最後の申込みの章の3か所。Amazon のスターターパックの枠は最後に1つ

## やさしい文章の点検

- 14項目の点検で、主語の抜け（「日本通信は」）を直した
- 流れを知らない読み手に2回読ませた。1回目11件のうち9件を直した（Wi-Fi通話・クイック転送・スターターパックの説明を足す、同じ説明のくり返しを削る、他記事の題を「別の記事『…』」と書く など）。最後の章の他記事への案内は、玉城さんの「しっかり誘導」の指示を優先して残した。2回目5件は全部直した

## 確かめたこと

- 機械検査：エラー・警告0件。npm run build 成功。npm run check:affiliate 問題なし（注意3件は前からのもの）
- 手元のプレビュー（astro preview・4331）で1440px と 375px：タイトルの折り返し、全画像の表示（Amazon の商品画像を含む）、og:image がヒーロー画像、canonical、横はみ出しなし
- 公開・コミットはしていない

## 追記：図解をスマホ向けの縦長に作り直した（2026-12-10）

- 玉城さんの指示：「読む人の大半はスマホ。横長の図解はスマホで見づらいので、全記事の図解を縦長に直す。ブログのスキルも直す」（画面の図はそのままでよい）
- 対象：diagram- の図解 26枚（11記事）。台紙を幅360px・本文15px以上で組み直し、3倍で撮って 1080px 幅の WebP に差しかえた（ファイル名は同じ）
- 共通CSS：src/styles/global.css に `.prose img[src*="/diagram-"]`（パソコンでは幅440pxで真ん中）
- 位置の言葉（左・右）が入っていた alt を「上・下」に直した：jc-kisoku-zaishin-mcp・company-setup-capital-deposit（4枚）・hidock-p1-setup-guide（2枚）・jc-gian-marugoto-check・gemini-api-web-app（2枚）・grill-me（2枚）
- 縦に収めるために短くした言い回し・削った見本の行は、担当ごとの報告のとおり（事実・数字・名前は変えていない）。「版」「印」は使わない言葉の決まりで言い換えた（hidock 注記・free-paid、company-setup の binding）
- jc-gian-marugoto-check は元の HTML が無かったので docs/figures/jc-gian-marugoto-check/ を新しく作った
- 確かめたこと：全記事の点検で wide diagram 0件、build と check:affiliate が通った、375px で図の幅347px（文字はほぼ原寸）・横はみ出しなし、1440px で全26枚が幅440pxで真ん中
- スキル（tamashiro-product-article）：references/character-illustration.md に「図解はスマホで読める縦長で作る」、SKILL.md と verification.md に一言、check_product_article.py に wide diagram の警告（テスト16件通過）、generate_character_image.sh に `-m gpt-6-astra`
- ミス帳：feedback_ysk_life_zukai_tategata.md
