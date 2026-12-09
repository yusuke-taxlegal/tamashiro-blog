---
title: 'アプリに組み込むAIは、Geminiがちょうどいい。会話で使うAIと選び方が違う理由'
description: '自作のWebアプリに組み込むAIは、会話で使うAIと選ぶ基準が違います。3社の料金表を見比べて、私がGeminiを選ぶ理由をまとめました。'
pubDate: '2026-11-13'
category: 'AIの使い方'
accent: 'olive'
heroImage: '../../assets/blog/gemini-api-web-app/hero-tamashiro-yusuke-compare.webp'
---

<!-- product-article-character-sheets: tamashiro-yusuke-character-sheet-v5.png, tl-four-character-style-master-v2.png, tamashiro-yusuke-business-casual-character-sheet-v3.png, rira-character-sheet-v3.png -->
<!-- product-article-character-check: hero-and-body-verified -->

「Geminiより、ChatGPTやClaudeを仕事で使いたい」

私の会社で、この声が増えています。Google Workspace（Gmailやドライブがまとまった、Googleの仕事用サービス）を使っているので、AIもこれまではGeminiが中心でした。

気持ちはよく分かります。経営の分析や相談では、ChatGPTやClaudeのほうが的を射た答えを返す場面が多いからです。

あいまいな頼み方でも意図をくんでくれますが、Geminiは外れた答えが返ってくることがあります。

ところが、Webアプリを作る立場になると、見え方が変わりました。

**人が会話で使うAIは賢さで選び、アプリに組み込むAIは「同じ品質で、手頃な費用で、動き続けること」で選ぶ**。この基準で見ると、GeminiのAPIがちょうどよく思えます。

3社の公式の料金表も見比べました。予想と違っていたところも書きます。

## 会話で使うAIと、アプリに組み込むAIは、求めるものが違う

API（ほかのソフトからAIを呼び出すための窓口）を使うと、自分で作ったアプリの中でAIを働かせられます。相談のメモを決まった形の報告書にまとめる、問い合わせの文を種類ごとに分ける、といった仕事です。

同じAIでも、会話で使うときとは条件がずいぶん違います。

![上に会話で使うAI、下にアプリに組み込むAIを並べた図。会話で使うAIは、自分がその場で読んで聞き直せて、頼む内容が毎回違い、深い答えを求める。アプリに組み込むAIは、使う人が結果をそのまま受け取り、頼む内容が毎回同じで、いつも同じ品質を求める](../../assets/blog/gemini-api-web-app/diagram-chat-vs-app.webp)

会話なら「ここは違う」と言い直せますが、アプリでは使う人が結果をそのまま受け取ります。100回動かして100回とも同じ出来で返ることが、何より大事です。

指示の文も渡す情報も、作り手が先に決めておけます。だから、料金表でいちばん上の賢いモデル（AIの種類）でなくても、足りる仕事が多いのです。

## 3社の公式の料金表を見比べる

APIの料金は、トークン（AIが文章を処理するときの単位）の量で決まります。AIに渡す文が「入力」、返ってくる文が「出力」で、それぞれ100万トークンあたりの値段があります。

2026年11月13日に、各社の公式ページで見た値段です。

| 会社 | 上位のモデル（入力／出力） | 小さいモデル（入力／出力） |
| --- | --- | --- |
| OpenAI（ChatGPTの会社） | gpt-6-astra：10ドル／50ドル | gpt-6-luna：0.10ドル／0.50ドル |
| Anthropic（Claudeの会社） | Claude Fable 5.2：8ドル／40ドル | Claude Haiku 5.5：0.10ドル／0.50ドル |
| Google | Gemini 4 Carbon：2ドル／10ドル | Gemini 3.5 Flash-Lite：0.30ドル／2.50ドル |

Claude Haiku 5.5は、一度に渡す量が10万トークンまでのときの値段です。Gemini 4 Carbonは、2026年12月1日から4ドル／20ドルに上がります。

仕事に置きかえてみます。相談のメモを1件渡し、要点を数段落で返してもらう処理を「入力2,000トークン、出力1,000トークン」と置きました。

これを1,000回動かした費用を、1ドル150円で計算したのが次の図です。

![同じ仕事を1,000回動かしたときの費用を比べた図。上位のモデルはgpt-6-astraが10,500円、Claude Fable 5.2が8,400円、Gemini 4 Carbonが2,100円。小さいモデルはGemini 3.5 Flash-Liteが465円、gpt-6-lunaとClaude Haiku 5.5が105円](../../assets/blog/gemini-api-web-app/diagram-cost-1000-runs.webp)

調べる前の私は、「ChatGPTやClaudeのAPIは賢いけれど高い。安く作るならGemini」と考えていました。料金表を見ると、合っていたのは半分でした。

上位のモデルどうしでは、Geminiは他の2社の4分の1から5分の1です。12月の値上げのあとも、半分以下に収まります。

一方、小さいモデルではOpenAIとAnthropicのほうが安く、値段を分けていたのは会社よりモデルの大きさでした。OpenAIでは、上位と小さいモデルで100倍の差があります。

どの会社でも、小さいモデルなら1,000回で数百円までです。費用は「どの会社にするか」より先に「どの大きさのモデルで足りるか」で決まる。ここが、いちばん考えが変わったところです。

なお、Geminiの料金表には、モデルが考えるために使った分も出力に数えるとあります。実際の請求は、この計算より増えることがあります。

### 「安く作るなら中国の会社のAI」も調べた

DeepSeekの公式の料金表では、小さいモデルのdeepseek-flashが入力0.15〜0.30ドル、出力0.60〜1.20ドルでした。時間帯によって値段が変わります。

同じ計算で、1,000回135〜270円です。アメリカの3社の小さいモデルと、大きな差はありません。

お客様の情報を扱う道具では、データをどの国のどの会社に預けるかも、選ぶ理由になります。値段の差がこれだけ小さいので、私は候補に入れていません。

## それでも私がGeminiのAPIを選ぶ理由

値段だけなら、gpt-6-lunaやClaude Haiku 5.5のほうが安い。それでも私は、自分の道具にはGeminiが合うと考えています。

![ホワイトボードに描いた高い棒と低い棒のグラフの前で、Rira🌸が低い棒を手で示し、玉城祐輔が電卓を持って見比べているイラスト](../../assets/blog/gemini-api-web-app/tamashiro-yusuke-rira-cost-chart.webp)

### 無料の枠で、何度でも試せる

Gemini 3.5 Flash-Liteと、その上のGemini 3.8 Flash、Gemini 4 Hydrogenには、無料で使える枠があります。

新しい道具を作るときは指示の文を何十回も書き直すので、費用を気にせず試せるのは助かります。

ただし料金表には、無料の枠で送った内容はGoogleの製品をよくするために使われる、とあります。有料の枠で送った内容は、この目的には使われません。

お客様の情報を入れる段階になったら、有料の枠に切りかえてください。

### 資料が、すでにGoogleの中にある

Google Workspaceを使っている会社は、メールも書類も表も、Googleの中にあります。

道具の出来は、AIの賢さより、何をどう渡すかで決まることが多いと感じています。材料がGoogleの中にあるなら、AIもGoogleにしておくと、つなぎやすくなります。

### 日本語の読みやすさと、上位のモデルの値段

案内文や要約を書かせたときの日本語が、Geminiは自然だと私は感じています。数字で測った結果はなく、私の使用感です。

小さいモデルで足りない仕事が出ても、替える先の上位のモデルが、表のとおり他の2社より安く済みます。

## 料金は動く。モデルを差しかえられる作りにしておく

Gemini 3.8 Flashは、2026年12月31日までは入力0.75ドル／出力3.75ドルで、2027年1月1日から1.50ドル／7.50ドルになります。Gemini 4 Carbonも、12月1日から2倍です。いま手頃なモデルが、来年も手頃とは限りません。

道具を作るときに次のことを決めておくと、値段が変わっても慌てずに済みます。

- AIを呼び出す部分を1か所にまとめ、モデルの名前を設定で替えられるようにする
- 月に使ってよい金額の上限を決め、近づいたら知らせが届くようにする
- 同じ入力の見本を10件ほど残し、モデルを替えたら出力を見比べる

最後の一つは、品質をそろえるための備えです。「前より雑になった」ことに、使う人からの連絡で気づくのでは遅いからです。

## AIエージェントでは、Googleは追いかける側に見える

2026年は、エージェントを各社が出した年でした。エージェントは、頼んだ仕事をAIが自分で手順を考えて進める仕組みです。

- 6月：Metaが、店や会社がWhatsAppやMessengerで使う「Business Agent」を発表（[ロイターの記事](https://www.thestar.com.my/tech/tech-news/2026/06/03/meta-enters-enterprise-ai-race-with-new-business-agent)）
- 8月：SpaceXAI（イーロン・マスク氏のAIの会社。以前の名前はxAI）が、AIがチームのように働く「Grok Bot」を発表（[ブルームバーグの記事](https://www.thestar.com.my/tech/tech-news/2026/08/12/spacexai-unveils-grok-bot-to-work-like-a-team-of-ai-agents)）
- 10月：Googleが、仕事用の「Geminiエージェント」を発表。まず企業向けに出し、個人向けはそのあとになる（[TechCrunchの記事](https://techcrunch.com/2026/10/08/google-brings-agentic-ai-to-gemini-starting-with-businesses/)）

私の目には、会話とエージェントの分野はChatGPTとClaudeが前を走っています。SpaceXAIやMetaも力を入れていて、Googleは追いかける側に見えます。

注目したのは、GoogleのGeminiエージェントが、他社のAIも選べる作りになっていることです。最初の相手は、AnthropicのClaudeだと報じられています。

Google自身が、Geminiだけで済ませず、ほかのAIとつないで使う方向を示したと私は受け取りました。

私は、会話もエージェントも、すべてをGeminiに求めるのはやめます。Googleには資料の置き場所とアプリの裏方を任せ、深く考える仕事はChatGPTやClaudeに回します。

そのために、Googleの中の資料を、ほかのAIにも渡せる形に整えていきます。

## 役割を分けると、選びやすくなる

私の使い分けは、次の形に落ち着きました。

![いちばん上のGoogle Workspaceに資料を置き、その下に並べた2つの役割、分析や相談の相手のChatGPTとClaude、アプリに組み込むAIのGeminiの小さいモデルの、どちらにも資料を渡す形を示した図](../../assets/blog/gemini-api-web-app/diagram-roles.webp)

「Geminiは弱い」という評判は、会話の相手として比べたときの話です。

アプリの裏方として見ると、無料で試せて、資料のそばにいて、上位のモデルも手頃なGeminiには、選ぶ理由がいくつもあります。

自分の道具にAIを組み込むなら、1回の処理で渡す文の量と、月に動かす回数を書き出してみてください。この2つが分かれば、料金表から月の費用を計算できます。

## 公式の料金表

- [Gemini APIの料金（Google）](https://aistudio.google.com/docs/pricing)
- [OpenAI APIの料金](https://developers.openai.com/api/docs/pricing)
- [Claude APIの料金（Anthropic）](https://platform.claude.com/docs/en/about-claude/pricing)
- [DeepSeek APIの料金](https://api-docs.deepseek.com/quick_start/pricing)

*料金とサービス情報を見た日：2026年11月13日。料金・無料の枠・提供の条件は変わることがあります。使う前に、公式ページで最新の内容を見てください。*
