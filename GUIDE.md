# UI奉行（UI BUGYO）

バージョン 1.0.0（Codex専用）

Webデザイン未経験のVibe Coderによる、Webデザイン未経験のVibe Coderのための、Webデザイン未経験のVibe CoderのSkill

**UI奉行に、お任せあれぃ！**

AIR_MOUS / Kutoku Works（空匿ワークス）

## まず動かしてみる

インストール前でも、[通常版](skills/ui-bugyo/assets/demo.html)と[地味版](skills/ui-bugyo/assets/jimi/index.html)をブラウザで試せます。ファイルはフォルダごと展開してください。

どちらの見本も初期設定は端末と同じ配色です。画面上部の「システム設定」で「ライト」か「ダーク」を選ぶと、入力中でも配色を切り替えられます。再読込すると端末の設定に戻ります。配色の切替には CSS の `light-dark()` に対応したブラウザが必要です。

Codexには `$ui-bugyo 在庫管理をダークで作って` や `$ui-bugyo jimi 経費精算を端末の配色に合わせて作って` のように依頼できます。

地味版で「封筒 長形3号」の行を選び、区分を「出庫」にします。数量に3を入れて登録すると、P-102の在庫が12個から9個になります。試用データの保存先は、このブラウザ内です。通常版と地味版でデータは共有しません。

## Codexで使う

[CodexのSkillの使い方](https://developers.openai.com/codex/skills/)に沿って、使いたいプロジェクトの `.agents/skills/` に、この配布物の `skills/` の中身を置きます。すべてのプロジェクトで使う場合の配置先は `~/.agents/skills/` です。同名のフォルダがある場合は、変更内容を確認してから更新してください。

- **本体だけ使う**　`ui-bugyo` フォルダを置くと、`$ui-bugyo jimi 在庫管理を作って` のように本体から10通りの使い方を指定できます。
- **用途別に呼び出す**　本体と使いたい用途別のフォルダを同じ階層に置くと、`$ui-bugyo-jimi` なども選べます。全ての入口を使う場合は、本体1個と用途別の8個を置きます。

Skills CLIで導入する場合は、プロジェクトの直下で次のコマンドを実行します。接頭辞による選択にはSkills CLI 1.10.0以降が必要です。1.12.2で導入を確認しました。

```sh
npx skills add maple-notes/ui-bugyo --skill 'ui-bugyo*' -a codex --copy -y
```

配置後はCodexのSkill一覧で「UI奉行」を探してください。旧版の `business-tool-design` は別の名前です。両方あるときは使いたい方を明示してください。

## お品書き（10通り）

UI奉行は10通りの使い方があり、導入するSkillは本体1個と用途別8個の計9個です。野暮払いに専用Skillはなく、本体から呼び出します。お任せはお通し・定食・舟盛りの3段階です。単体のお触れ書きは別配布の1個です。

左の呼び名はUI奉行の中で使います。Codexで入力するときは中央の例を使います。単独のスラッシュコマンドは登録しません。野暮払いは本体に含まれます。

| 呼び名 | Codexでの依頼例 | 何をするか |
|---|---|---|
| `/ui-bugyo` | `$ui-bugyo 在庫の一覧と明細を作って` | 業務画面や創作ツールを設計・実装 |
| `/jimi` | `$ui-bugyo-jimi 在庫管理を作って` | 必要な操作だけを見せる、動く初稿を作成 |
| `/kaizen` | `$ui-bugyo-kaizen 誤出庫の原因を調べて` | 問題の根拠、優先順位、改善案を提示 |
| `/konmari` | `$ui-bugyo-konmari 入力の二度手間を探して` | 残す・まとめる・移す・省く候補を提案 |
| `/moriawase` | `$ui-bugyo-moriawase 在庫管理を3案で` | 同じ要件の3案を比較 |
| `/omakase` | `$ui-bugyo-omakase funamori この画面を作り替えて` | 初稿の作成から大胆な再設計まで実装 |
| `/teyandee` | `$ui-bugyo-teyandee` | 直前の難しい説明を原則3行に短縮 |
| `/ofuregaki` | `$ui-bugyo-ofuregaki この画面の文言を直して` | UI文言を整える。一般文書の作成・推敲にも対応 |
| `/yabobarai` | `$ui-bugyo yabobarai このLPの改善案を出して` | 野暮払い。既存Webの個性を保ち、必要なら構造から改善 |
| `/oshinagaki` | `$ui-bugyo-oshinagaki` | 用途と変更範囲を案内 |

### お任せ：3段階の変更規模

| 規模 | Codexでの依頼例 | 変更の目安 |
| --- | --- | --- |
| お通し | `$ui-bugyo-omakase otoshi この画面を改修して` | 画面の役割と大まかな操作順を保ち、局所的または軽い改修をする。対象範囲内ではHTMLも変更できる。 |
| 定食 | `$ui-bugyo-omakase teishoku この画面を改修して` | 指定画面内で情報構成と一連の操作を整え、必要なら再構成する。省略時の基準。 |
| 舟盛り | `$ui-bugyo-omakase funamori この画面を改修して` | 指定範囲を大胆に再設計する。画面間の導線や情報設計も変更できる。 |

本体からは `$ui-bugyo omakase otoshi` のようにも指定できます。3段階とも、お任せの使い方を選んだ後に指定するもので、別のSkillではありません。

## UI文言と野暮払い（WebのUnslop）

お触れ書きはボタン・見出し・エラーなどの文言を、実際の操作に合わせて整えます。一般文書の作成・推敲も、対象を明示すれば依頼できます。ブログや小説の校正には、別配布の単体版を使います。
`$ui-bugyo yabobarai` は既存のLPやブランドサイトなどの改善に使い、業務台帳の見た目を一律に押し付けません。CSSだけでなく、必要ならHTMLの構成や表示制御から改善します。

## AIR_MOUSの編集ルールで校正する（文書の明示指定）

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

## お触れ書きで出力形式を指定する

`$ui-bugyo ofuregaki 受付案内.md を推敲してPDFにしてください` と依頼すると、PDF向けに改ページや見出しの位置を点検します。利用者の環境に yomiyasu が必要です。

[お触れ書き](skills/ui-bugyo/references/ofuregaki.md)は、W3Cのワーキンググループノート『[日本語組版処理の要件（JLReq）](https://www.w3.org/International/jlreq/?lang=ja)』を参考に、最終出力に合わせて[Markdown・テキスト](skills/ui-bugyo/references/jlreq-text.md)、[Word・PDF・印刷物](skills/ui-bugyo/references/jlreq-page.md)、[HTML・Web](skills/ui-bugyo/references/jlreq-web.md)の手順を選びます。

## 最初は地味に。次に、どう変えるかを選ぶ

1. 地味版を一度動かします。例えば在庫管理なら、商品を探して出庫し、在庫が減ったことを確認します。この段階で、必要な項目や操作の順番を決めます。
2. 既存画面で間違えやすい箇所は「改善」、何度も入力させられる箇所は「片付け」で調べます。どちらも提案までです。
3. 見た目や配置に迷ったら「盛り合わせ」で3案を比べます。`画像で` と指定すると、利用できる場合はCodexの Product Design と連携します。別の画像生成ツールを自分で使うなら `プロンプトだけ` と指定します。各案の指示文を渡すので、気に入った画像を実装時の参考にできます。
4. 「お任せ」に「2案目の配置と1案目の検索欄を使って実装して」のように伝えます。局所的・軽い改修は `otoshi`（お通し、HTMLも変更可）、画面内の再構成は `teishoku`（定食）、画面間の導線まで組み替える再設計は `funamori`（舟盛り）です。省略時は定食です。

## 検索と保存を試す

1. 在庫一覧で P-101 を選びます。数量を入れる前に P-102 を検索します。明細には P-101 が残り、登録ボタンが無効になります。検索語を消すと、同じ品番に登録できます。
2. 経費精算で「下書き」を選び、E-20 を検索します。初回は3件です。E-202 を選んで金額を確認し、申請します。「下書き」と検索語が残り、一覧は2件になります。明細で E-202 が一覧から外れた理由を確認できます。

## 必要なもの

- UIの作成や点検にPstackは不要です。
- お触れ書きでUI文言や文書を整えるには、別途 [yomiyasu](https://github.com/nanaism/yomiyasu) が必要です。Skills CLIを使う場合はプロジェクトの直下で `npx skills add nanaism/yomiyasu --skill yomiyasu -a codex --copy -y` を実行します。
- 「盛り合わせ」で画像を希望すると、利用できる環境でCodexの Product Design と連携します。画像を生成できない場合や「プロンプトだけ」と指定した場合は、3案分の画像生成用プロンプトを返します。

Product Design と yomiyasu は同梱せず、自動で導入しません。

[同梱書体のライセンス](skills/ui-bugyo/assets/fonts/OFL.txt)と[公的資料の参照表](skills/ui-bugyo/references/public-guidance.md)もご覧ください。実装例の試験結果は作成する画面の規格適合を保証するものではありません。

## ライセンス

公用文の資料は文化庁掲載の建議と解説、訓令、告示をAIR_MOUSが要約・編集したものです。原典の利用には文部科学省ウェブサイト利用規約が適用されます。[出典・編集内容と利用条件](skills/ui-bugyo/references/bunka-notice.md)をご覧ください。

JLReqをもとにした `skills/ui-bugyo/references/jlreq-text.md`、`jlreq-page.md`、`jlreq-web.md` にはW3C Software and Document License (2023) が適用されます。これらの資料を含む複製物や変更版を再配布するときは、出典、変更内容、W3Cの利用条件と短い告知を記した[W3C-NOTICE.txt](skills/ui-bugyo/references/W3C-NOTICE.txt)を添えてください。

Copyright (c) 2026 AIR_MOUS

UI奉行の独自の文章、スクリプト、画面見本のコードには[MITライセンス](LICENSE)を適用します。商用利用、改変、再配布、販売ができます。独自部分の複製物やその相当部分を配布するときは、著作権表示と許諾文を残してください。各Skillフォルダにも同じ `LICENSE` を収録しています。

同梱書体の Gen Interface JP には [SIL Open Font License 1.1](skills/ui-bugyo/assets/fonts/OFL.txt) が適用されます。書体を配布するときは著作権表示を含む `OFL.txt` を添えてください。参照した公的資料や外部のSkillにはそれぞれの利用条件があります。
