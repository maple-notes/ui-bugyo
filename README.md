# UI奉行（UI BUGYO）

バージョン 1.0.0（Codex専用）

[![UI奉行 WebCM「奉行登場」篇 15秒](https://img.youtube.com/vi/Q-s6-7zwq1g/maxresdefault.jpg)](https://youtu.be/Q-s6-7zwq1g)

**UI奉行に、お任せあれぃ！**

Webデザイン未経験のVibe Coderによる、Webデザイン未経験のVibe Coderのための、Webデザイン未経験のVibe CoderのSkill

UI奉行は、空匿ワークスが開発したCodex向けのSkillです。業務画面や創作ツールを作るときに、初稿の作成から使いにくい箇所の点検、改善案の比較まで、10通りの使い方を用意しています。

[配布サイト](https://kutoku.shinnomura.com/ui-bugyo/) ・ [導入ガイド](GUIDE.md) ・ [コマンド一覧](#お品書き) ・ [変更履歴](CHANGELOG.md) ・ [ライセンス](#ライセンス)

## まずは地味に、動く画面を作る

同人誌の入稿進行表で、校正中の原稿を1件差し戻したら、残りの原稿を続けて確認したい。そんなときは「地味」で検索と差し戻しができる一覧を作り、実際に1件保存してみてください。次の原稿を探すたびに「校正中」を選び直していたら、そこが最初の改善点です。

| 通常版 | 地味版 |
| --- | --- |
| ![在庫一覧と、選択した商品の入出庫登録欄を並べた通常版](docs/standard.png) | ![一覧を広く使い、行を選ぶと明細が開く地味版](docs/jimi.png) |
| 一覧と明細を見比べながら入力する | 一覧を眺め、必要なときだけ明細を開く |

上の在庫管理は導入前にも試せます。ZIPを展開し、`skills/ui-bugyo/assets/demo.html` または `skills/ui-bugyo/assets/jimi/index.html` をブラウザで開いてください。試用データの保存先は手元のブラウザです。

どちらの見本も端末の配色に合わせて開きます。画面上部で「ライト」と「ダーク」を選べます。[通常版のダーク表示](docs/standard-dark.png)と[地味版のダーク表示](docs/jimi-dark.png)もご覧ください。

## 改修前後の作例

架空のデータを使った機能試験です。左が改修前、右が改修後です。AIによる生成結果にはばらつきがあります。

- [業務画面](docs/examples/business.png)・[LP](docs/examples/landing.png)・[製品紹介](docs/examples/product.png)・[ブランドサイト](docs/examples/brand.png)：`$ui-bugyo yabobarai`
- [お通し](docs/examples/otoshi.png)：`$ui-bugyo-omakase otoshi` で既存の作業順を保った軽い改修

## Codexで使う

### Skills CLIから導入

プロジェクトの直下で次のコマンドを実行すると、UI奉行の本体と用途別のスキルを導入できます。1.0.0では本体1個と用途別の8個、計9個です。接頭辞で選択するにはSkills CLI 1.10.0以降が必要です。1.12.2（Node.js 22.20.0以降が必要）で導入を確認しました。特定のバージョンを使う場合は、Releasesの配布用ZIPを選んでください。

```sh
npx skills add maple-notes/ui-bugyo --skill 'ui-bugyo*' -a codex --copy -y
```

UI奉行の「お触れ書き」でUI文言や一般文書を整える場合は、先に `npx skills add nanaism/yomiyasu --skill yomiyasu -a codex --copy -y` を実行してください。ブログや小説の校正には、同じく yomiyasu を導入したうえで[単体のお触れ書き](ofuregaki/README.md)を使います。

```sh
npx skills add maple-notes/ui-bugyo --skill ofuregaki -a codex --copy -y --full-depth
```

### ZIPから導入

1. GitHubの「Releases」を開き、「Assets」から `ui-bugyo-<バージョン>.zip` を選んで展開します。照合用の `SHA256SUMS` も同じ欄にあります。「Source code」は開発用です。
2. 展開した `ui-bugyo/skills/` の中にある9個のフォルダを、作業するプロジェクトの `.agents/skills/` に並べます。同名のフォルダがすでにある場合は上書きする前に差分を確認してください。
3. CodexのSkill一覧に「UI奉行」があることを確認し、次の依頼を試します。

```text
$ui-bugyo-jimi 同人誌の入稿進行表を作ってください。原稿を検索し、工程と締切を編集して、再読込後にも保存結果を確かめられるようにしてください。
```

本体だけで使う場合は `skills/ui-bugyo/` のみを配置し、`$ui-bugyo jimi` と続けて指定します。用途別の8個は本体を参照します。詳しくは[導入ガイド](GUIDE.md)と[CodexのSkillの説明](https://developers.openai.com/codex/skills/)をご覧ください。

## お品書き（10通り）

UI奉行は10通りの使い方があり、導入するSkillは本体1個と用途別8個の計9個です。野暮払いに専用Skillはなく、本体から呼び出します。お任せはお通し・定食・舟盛りの3段階です。単体のお触れ書きは別配布の1個です。

左はUI奉行での呼び名です。Codexには `$` で始まる依頼例を貼り付けてください。単独のスラッシュコマンドは登録しません。野暮払いは本体に含まれます。

| 呼び名 | Codexでの依頼例 | 何をするか |
|---|---|---|
| `/ui-bugyo` | `$ui-bugyo 在庫の一覧と明細を作って` | 業務画面や創作ツールを設計・実装 |
| `/jimi` | `$ui-bugyo-jimi 在庫管理を作って` | 必要な操作だけを見せる、動く初稿を作成 |
| `/kaizen` | `$ui-bugyo-kaizen 誤出庫の原因を調べて` | 問題の根拠、優先順位、改善案を提示 |
| `/konmari` | `$ui-bugyo-konmari 入力の二度手間を探して` | 残す・まとめる・移す・省く候補を提案 |
| `/moriawase` | `$ui-bugyo-moriawase 在庫管理を3案で` | 同じ要件の3案を比較 |
| `/omakase` | `$ui-bugyo-omakase funamori この画面を作り替えて` | 初稿の作成から大胆な再設計まで実装 |
| `/teyandee` | `$ui-bugyo-teyandee` | 直前の難しい説明を原則3行に短縮 |
| `/ofuregaki` | `$ui-bugyo-ofuregaki この案内を推敲して` | UI文言を整える。一般文書の作成・推敲にも対応 |
| `/yabobarai` | `$ui-bugyo yabobarai このLPを改修して` | 野暮払い。既存Webの個性を保ち、必要なら構造から改善 |
| `/oshinagaki` | `$ui-bugyo-oshinagaki` | 用途と変更範囲を案内 |

既存画面を変更せずに相談したいときは「改善」か「片付け」を使います。案を比べるなら「盛り合わせ」、決めた案の実装は「お任せ」です。

### お任せ：3段階の変更規模

| 規模 | Codexでの依頼例 | 変更の目安 |
| --- | --- | --- |
| お通し | `$ui-bugyo-omakase otoshi この画面を改修して` | 画面の役割と大まかな操作順を保ち、局所的または軽い改修をする。対象範囲内ではHTMLも変更できる。 |
| 定食 | `$ui-bugyo-omakase teishoku この画面を改修して` | 指定画面内で情報構成と一連の操作を整え、必要なら再構成する。省略時の基準。 |
| 舟盛り | `$ui-bugyo-omakase funamori この画面を改修して` | 指定範囲を大胆に再設計する。画面間の導線や情報設計も変更できる。 |

本体からは `$ui-bugyo omakase otoshi` のようにも指定できます。3段階とも、お任せの使い方を選んだ後に指定するもので、別のSkillではありません。

## AIR_MOUSの編集ルールで校正する

お触れ書きで文書を添削・推敲・校正するときは、同梱の[汎用日本語校正リファレンス](skills/ui-bugyo/references/air-mous-proofreading.md)の全7節を読みます。新しく書いた文書の仕上げにも使います。このリファレンスは同梱しています。お触れ書きの利用には別途 yomiyasu が必要です。

公用文を基本に、提出先の指定がない箇所ではAIR_MOUSの編集ルールを使います。同じ読みでも「評判が良かった」は評価、「間に合ってよかった」は安堵の表現です。

人数の表し方や括弧と句点の位置も文脈に合わせて確認します。読みの指定や提出先の様式を優先し、引用や固有名詞は原文を保ちます。

```text
$ui-bugyo ofuregaki 受付案内.md を校正してください。構成を保ち、表記と句読点だけを直してください。
```

## 公用文の基準と原典PDF

お触れ書きの基準は文化審議会『公用文作成の考え方』（令和4年1月7日建議）と解説です。[文書の目的と読み手](skills/ui-bugyo/references/administrative.md)に合わせて、[表記](skills/ui-bugyo/references/koyobun-notation.md)、[用語](skills/ui-bugyo/references/koyobun-terms.md)、[文体と構成](skills/ui-bugyo/references/koyobun-writing.md)を点検します。例えば、通知で「手続」と書くところも、住民向けの案内では「手続き」と書けます。

原典と照合する機会が多い方には、[文化庁の掲載ページ](https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/93657201.html)から解説と索引が付いた[PDF（2.1 MB）](https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/93651301_01.pdf)をPCに保存しておくことをおすすめします。通常の作成・推敲には yomiyasu と同梱資料を使うので、PDFは任意です。

作業するプロジェクトの直下に `公用文作成の考え方_R40107.pdf` という名前で置くと、原典の確認が必要なときに該当する節を参照します。別の場所に置く場合は、Codexが読めるファイルのパスを依頼に添えてください。

```text
$ui-bugyo ofuregaki 受付案内.md を住民向けに推敲してください。送り仮名は「資料/公用文.pdf」の解説と照合してください。
```

### 漢字と送り仮名の原典

同梱の[漢字と送り仮名の判断手順](skills/ui-bugyo/references/koyobun-kanji.md)では、動詞の「見積もる」、名詞の「見積り」、書類名の「見積書」を例に、どの規則を使うかを説明しています。お触れ書きはこの手順も毎回読みます。

文化庁ホームページで原典を確認するときは、次のリンクを新しいウィンドウで開いてください。

- [平成22年内閣訓令第1号『公用文における漢字使用等について』（PDF・5ページ）](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/sanko/koyobun/pdf/kunrei.pdf)で、行政機関が使う漢字や送り仮名の基準を確認できます。
- [昭和48年内閣告示第2号『送り仮名の付け方』](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/okurikana/)で、通則1〜7と付表の語を確認できます。複合語は[通則6](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/okurikana/honbun06.html)、慣用が定着した「受付」「見積書」などは[通則7](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/okurikana/honbun07.html)を参照してください。[一括版PDF（8ページ）](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/okurikana/pdf/94380801_02.pdf)もあります。

原典と直接照合したい場合は、保存した資料のパスを依頼に添えてください。通常の校正には yomiyasu と同梱資料を使います。

## 必要なもの

- UIの作成や点検にPstackは不要です。特定のUIライブラリを前提にしません。
- お触れ書きを使うときは利用者の環境に [yomiyasu](https://github.com/nanaism/yomiyasu) が必要です。
- 「盛り合わせ」で画像案を作る場合は、利用できる環境でCodexの Product Design と連携します。画像を生成できない場合や「プロンプトだけ」と指定した場合は、3案分の画像生成用プロンプトを返します。文章で比較する場合は Product Design は不要です。

yomiyasu と Product Design は同梱していません。見本での動作確認は生成されたすべての画面の動作や公的基準への適合を保証するものではありません。

## 対応環境・更新・サポート

対応環境はCodexのみです。Claude Codeなどの他エージェントは未検証・サポート対象外です。フォークは歓迎しますが、モデルが異なれば野暮払いなどの生成結果は変わり得ます。

Kutoku Worksでは、開発者自身のための道具を公開しています。更新は不定期で、継続的な開発・修正・サポートは約束しません。IssuesやPull Request、フォークは歓迎しますが、原則として返信・対応・取り込みは行いません。共同開発を目的として運営するものではありません。

## ライセンス

公用文の資料は文化庁掲載の建議と解説、訓令、告示をAIR_MOUSが要約・編集したものです。原典の利用には文部科学省ウェブサイト利用規約が適用されます。[出典・編集内容と利用条件](skills/ui-bugyo/references/bunka-notice.md)をご覧ください。

AIR_MOUS / Kutoku Works（空匿ワークス）

独自の文章・実装には [MIT](LICENSE)、同梱書体の Gen Interface JP には [SIL Open Font License 1.1](skills/ui-bugyo/assets/fonts/OFL.txt) を適用します。[公的資料の参照表](skills/ui-bugyo/references/public-guidance.md)には資料の出典とUI奉行での解釈を分けて記載しています。

JLReqをもとにした `skills/ui-bugyo/references/jlreq-text.md`、`jlreq-page.md`、`jlreq-web.md` にはW3C Software and Document License (2023) が適用されます。これらの資料を含む複製物や変更版を再配布するときは、出典、変更内容、W3Cの利用条件と短い告知を記した[W3C-NOTICE.txt](skills/ui-bugyo/references/W3C-NOTICE.txt)を添えてください。

自分で検証・改変する方は[動作確認の手順](CONTRIBUTING.md)をご覧ください。
