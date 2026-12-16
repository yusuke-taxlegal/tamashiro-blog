---
title: 'かざすだけで、入会ページが開く。NFCカードとNFC Toolsで入会の入口を作る'
description: 'NFCカードに入会ページのURLを書き込み、相手のスマホにかざして開いてもらう方法です。iPhoneでの書き込み手順と、つまずきやすい所をまとめました。'
pubDate: '2026-12-16'
category: '仕事と暮らしの道具'
accent: 'coral'
heroImage: '../../assets/blog/nfc-card-nyukai-link/hero-tamashiro-yusuke-riku-nfc-card-kouryukai.webp'
---

<!-- product-article-character-sheets: tamashiro-yusuke-character-sheet-v5.png, riku-character-sheet-v3.png, rira-character-sheet-v3.png, worried-business-owner-character-sheet-v1.png, tl-four-character-style-master-v2.png -->
<!-- product-article-character-check: hero-and-body-verified -->

日本JCの観光事業部会で、会員を増やす取り組みをしています。

その一つが、入会ページのURLを書き込んだNFCカードです。お会いした方にカードを出し、その方のスマホにかざしてもらうと、その場で入会ページが開きます。

このカードについて「どうやって設定するの？」と、よく聞かれます。そこで、用意するものから書き込み、渡すときのコツまでをまとめました。

## 先に結論：カードにURLを1つ書くだけ

やることは、NFCカードに入会ページのURLを1つ書き込むだけです。書き込みには、iPhoneの無料アプリ「NFC Tools」を使います。

NFCは、スマホを近づけるだけでデータをやりとりする仕組みです。交通系ICカードやスマホ決済と同じ仲間です。

書き込んだカードに相手がスマホをかざすと、画面に通知が出ます。それを押すと、ブラウザで入会ページが開きます。

![NFCカードで入会ページが開くまでの縦長の図。カードにURLを書き込む、相手がスマホをかざす、画面に通知が出る、押すと入会ページが開く、の4段が下向きの矢印でつながっている](../../assets/blog/nfc-card-nyukai-link/diagram-flow.webp)

QRコードとの違いは、相手がカメラを開かなくてよいことです。名刺交換の流れのまま、「ここにスマホを当ててみてください」で済みます。

## 用意するものは3つ

用意するのは、次の3つです。

- **NFCカード**：URLを書き込める、何も書かれていないカード
- **iPhone（XS以降）とNFC Tools**：カードに書き込むための道具
- **入会ページのURL**：観光事業部会なら `https://jckanko.taxlegal.dev/apply`

私が使っているカードは、Amazonで買ったものです。

<a href="https://www.amazon.co.jp/dp/B08WRV4NHM?linkCode=ll2&tag=tamashirotool-22&linkId=7c47e309851b875add5889d3634239da" target="_blank" rel="sponsored noopener noreferrer">Amazon.co.jpでカードを見る</a>（広告・アフィリエイトリンクです）

<!-- 商品の仕様（チップの種類・枚数・大きさ・材質）は、Amazonの商品ページで確かめてから書き足す。購入枠も、商品画像のURLが分かってから置く。 -->

カードを選ぶときは、中に入っている小さな部品（チップ）の種類を見ます。

「NTAG213」「NTAG215」「NTAG216」と書かれたものは、NFC Toolsで動くとwakdevの公式サイトに案内されています。

入会ページのURLのような数十文字のものなら、いちばん小さいNTAG213（144バイト）でも収まります。

### 書き込む側のスマホ

NFC Toolsは、wakdevという会社が作っているアプリです。無料で、日本語の画面に対応しています。iPhone XS・XR以降で、iOS 17以降が必要です。

有料の「Pro Edition」（600円）もありますが、URLを1つ書くだけなら無料のままで足ります。

Androidのスマホでも、Android版のNFC Toolsで同じように書き込めます。この記事では、iPhoneの画面で説明します。

## NFC ToolsでURLを書き込む手順

書き込みは、5つの手順で終わります。ボタンの名前は、NFC Toolsの公式の案内にある英語のまま書いています。日本語の画面では、訳された名前で出ることがあります。

![NFC ToolsでURLを書き込む5つの手順の縦長の図。1 Writeを押す、2 Add a recordを押す、3 URL / URIを選ぶ、4 URLを入れてValidateを押す、5 Write / ○ Bytesを押してカードを当てる](../../assets/blog/nfc-card-nyukai-link/diagram-write-steps.webp)

1. NFC Toolsを開き、「Write」を押す
2. 「Add a record」を押す
3. 一覧から「URL / URI」を選ぶ
4. 入会ページのURLを入れて、「Validate」を押す
5. 「Write / ○ Bytes」を押し、カードをiPhoneに当てて、終わるまで待つ

URLの入力欄は、最初から「https://」が選ばれていることがあります。そのときは、`jckanko.taxlegal.dev/apply` の部分だけを入れます。「https://」を二重に入れると、ページが開きません。

書き込みの途中でカードを動かすと、失敗することがあります。終わりの合図が出るまで、カードを当てたままにします。

## 書いたら、自分のスマホで確かめる

![玉城祐輔とAI秘書のRiraが、書き込んだNFCカードを自分のスマホにかざし、入会ページが開くか確かめているイラスト](../../assets/blog/nfc-card-nyukai-link/tamashiro-yusuke-rira-nfc-check.webp)

書き込んだら、配る前に自分のスマホで開くかを確かめます。iPhoneなら、アプリを開かずにホーム画面のままかざします。

通知が出て、押すと入会ページが開けば成功です。

できれば、iPhoneとAndroidの両方で試します。家族や仲間のスマホを借りると、相手の立場で試せます。

## 相手にかざしてもらうときのコツ

カードを渡すときに知っておくと、その場で慌てずに済むことがあります。

![相手にかざしてもらうときのコツの縦長の図。iPhoneは画面がついているときに読む、Androidは設定でNFCをオンにする、当てる場所は機種で違うので少しずつずらす、反応しないときはQRコードを見せる、の4つのカード](../../assets/blog/nfc-card-nyukai-link/diagram-tap-tips.webp)

### iPhoneは、画面がついているときに読む

iPhoneがアプリを開かずにカードを読めるのは、iPhone XS以降です。Appleの資料では、iPhoneを使っているときだけ読むと書かれています。

画面がついていても、次のときは読みません。

- 電源を入れてから、一度もロックを解除していない
- Apple Payのウォレットを使っている
- カメラを使っている
- 機内モードになっている

「画面をつけて、カメラを閉じてから当ててみてください」と一言添えると、うまくいきやすくなります。

### AndroidはNFCがオンになっているか

Androidは、設定でNFCがオフになっていると読みません。反応がないときは、設定でNFCがオンかを見てもらいます。

iPhoneには、NFCのオン・オフの切り替えはありません。

### 当てる場所は、機種で違う

スマホの中で、NFCを読む部品（アンテナ）の場所は機種ごとに違います。wakdevの案内では、多くはバッテリーの近くにあります。

反応がないときは、スマホの背面に当てたまま、少しずつずらしてもらいます。厚いスマホケースも、読みにくくなる原因になります。

### 念のため、QRコードも用意しておく

古いスマホなど、どうしても読めないこともあります。カードの裏にQRコードを印刷しておくか、スマホでQRコードを見せられるようにしておくと安心です。

## ロックは、URLが決まってから

NFC Toolsには、カードの中身を書きかえられなくする「ロック」があります。他人に書きかえられるのを防げます。

ただし、wakdevの案内には、ロックは元に戻せないと書かれています。ロックしたカードには、二度と書き込めません。

入会ページのURLが変わる可能性があるうちは、ロックしないでおくのがおすすめです。URLが変わっても、書き込み直せば同じカードを使い続けられます。

ロックするときは、「Other」→「Lock a tag」→「Yes」と進み、カードを当てます。

## 読めないときに見るところ

![カードをスマホに当てても反応せず困っている悩める社長に、玉城祐輔が横から当てる場所を教えているイラスト](../../assets/blog/nfc-card-nyukai-link/worried-business-owner-tamashiro-yusuke-nfc-help.webp)

書き込めない、または読めないときは、次の順に見ていきます。wakdevの案内をもとにしています。

- **カードを動かしていないか**：書き込み中に動くと失敗します。もう一度、当てたままで試します
- **ロックされていないか**：ロック済みのカードには書き込めません。NFC Toolsの「Read」で確かめられます
- **容量は足りているか**：URLのほかに長い文章などを入れると、入らないことがあります
- **金属の上に置いていないか**：金属の面の上では、うまく動かないことがあります
- **スマホケースが厚くないか**：ケースを外すと読めることがあります

交通系ICカードやクレジットカード、社員証などには書き込めません。必ず、何も書かれていないNFCカードを使います。

## よくある質問

### 書き込んだURLは、あとから変えられますか

ロックしていなければ、変えられます。同じ手順で新しいURLを書き込むと、上書きされます。

### 相手のスマホに、アプリは要りますか

いりません。iPhone XS以降なら、アプリなしで開けます。Androidも、NFCがオンなら多くの機種でそのまま開けます。

### 1枚のカードに、URLを2つ入れられますか

入れても、iPhoneがアプリなしで開くのは最初の1つだけです。入会ページのカードには、URLを1つだけ入れるのが分かりやすいです。

### 電池は要りますか

いりません。カードは、かざしたスマホの電波で動きます。

## 確かめた資料

- [NFC Tools（App Store・wakdev）](https://apps.apple.com/jp/app/id1252962749)
- [NFC Tools for iOS（wakdev・英語）](https://www.wakdev.com/en/apps/nfc-tools-ios.html)
- [How to write a link (URL) on an NFC chip?（wakdev・英語）](https://www.wakdev.com/en/knowledge-base/how-to-guides/how-to-write-a-link-url-on-an-nfc-chip.html)
- [How to lock an NFC chip?（wakdev・英語）](https://www.wakdev.com/en/knowledge-base/how-to-guides/how-to-lock-an-nfc-chip.html)
- [Why I cannot read or write my NFC chips?（wakdev・英語）](https://www.wakdev.com/en/knowledge-base/troubleshooting/why-i-cannot-read-or-write-my-nfc-chips.html)
- [Adding Support for Background Tag Reading（Apple Developer・英語）](https://developer.apple.com/documentation/corenfc/adding-support-for-background-tag-reading)
- [NTAG213/215/216 データシート（NXP・英語）](https://www.nxp.com/docs/en/data-sheet/NTAG213_215_216.pdf)

アプリの対応機種・料金・手順は、2026年12月16日に公式情報で確かめました。
