# お触れ書き

単体のお触れ書きは、UI奉行の9個のSkillとは別に配布する1個のSkillです。UI奉行本体は不要です。

バージョン 1.0.1（Codex専用）

[yomiyasu][yomiyasu] に、公用文を基準にした文書の作成・推敲とAIR_MOUSの編集ルールによる校正を加える拡張スキルです。通知では対象と適用時期、報告書では確認済みの事実と未確認事項、手順書では操作の順番を確かめます。ブログや小説の校正では、文体・台詞・表現を保って誤字・脱字・誤用と指定表記を点検します。

## Codexで使う

1. [yomiyasu][yomiyasu] を利用できる環境で、`ofuregaki` フォルダをプロジェクトの `.agents/skills/` に置きます。すべてのプロジェクトで使う場合は `~/.agents/skills/` に置きます。必要なスキルはこの二つです。
2. Codexで `$ofuregaki` に続けて、作成の指示や推敲する文書を渡します。

   ```text
   $ofuregaki 添付の受付案内を、対象と期限を保って推敲してください。
   ```

Skills CLIを使う場合は、プロジェクトの直下で次の順に実行します。CLI 1.12.2で導入を確認しました。

```sh
npx skills add nanaism/yomiyasu --skill yomiyasu -a codex --copy -y
npx skills add maple-notes/ui-bugyo --skill ofuregaki -a codex --copy -y --full-depth
```

yomiyasu を利用できるかは、呼び出したときに確認します。

## AIR_MOUSの編集ルールで校正する

お触れ書きは添削・推敲・校正のたびに、同梱の[汎用日本語校正リファレンス](references/air-mous-proofreading.md)の全7節を読みます。新しく書いた文書の仕上げにも使います。このリファレンスは同梱しています。お触れ書きの利用には別途 yomiyasu が必要です。

公用文を基本に、提出先の指定がない箇所ではAIR_MOUSの編集ルールを使います。同じ読みでも「評判が良かった」は評価、「間に合ってよかった」は安堵の表現です。

人数の表し方や括弧と句点の位置も文脈に合わせて確認します。読みの指定や提出先の様式を優先し、引用や固有名詞は原文を保ちます。

```text
$ofuregaki 受付案内.md を校正してください。構成を保ち、表記と句読点だけを直してください。
```

## ブログ・小説の校正

`$ofuregaki 小説.md を校正してください。文体・台詞・表現は維持してください。`

[専用手順](references/proofread-creative.md)に従います。新聞社の指定資料があれば添付してください。資料がない場合は同梱の表記資料とAIR_MOUSの規則の範囲で点検し、参照していない資料を根拠にしません。校正と推敲は区別します。

## 公用文の基準と原典PDF

お触れ書きの基準は文化審議会『公用文作成の考え方』（令和4年1月7日建議）と解説です。[文書の目的と読み手](references/administrative.md)に合わせて、[表記](references/koyobun-notation.md)、[用語](references/koyobun-terms.md)、[文体と構成](references/koyobun-writing.md)を点検します。例えば、通知で「手続」と書くところも、住民向けの案内では「手続き」と書けます。

原典と照合する機会が多い方には、[文化庁の掲載ページ](https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/93657201.html)から解説と索引が付いた[PDF（2.1 MB）](https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/93651301_01.pdf)をPCに保存しておくことをおすすめします。通常の作成・推敲には yomiyasu と同梱資料を使うので、PDFは任意です。

作業するプロジェクトの直下に `公用文作成の考え方_R40107.pdf` という名前で置くと、原典の確認が必要なときに該当する節を参照します。別の場所に置く場合は、Codexが読めるファイルのパスを依頼に添えてください。

```text
$ofuregaki 受付案内.md を住民向けに推敲してください。送り仮名は「資料/公用文.pdf」の解説と照合してください。
```

### 漢字と送り仮名の原典

同梱の[漢字と送り仮名の判断手順](references/koyobun-kanji.md)では、動詞の「見積もる」、名詞の「見積り」、書類名の「見積書」を例に、どの規則を使うかを説明しています。お触れ書きはこの手順も毎回読みます。

文化庁ホームページで原典を確認するときは、次のリンクを新しいウィンドウで開いてください。

- [平成22年内閣訓令第1号『公用文における漢字使用等について』（PDF・5ページ）](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/sanko/koyobun/pdf/kunrei.pdf)で、行政機関が使う漢字や送り仮名の基準を確認できます。
- [昭和48年内閣告示第2号『送り仮名の付け方』](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/okurikana/)で、通則1〜7と付表の語を確認できます。複合語は[通則6](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/okurikana/honbun06.html)、慣用が定着した「受付」「見積書」などは[通則7](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/okurikana/honbun07.html)を参照してください。[一括版PDF（8ページ）](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/okurikana/pdf/94380801_02.pdf)もあります。

原典と直接照合したい場合は、保存した資料のパスを依頼に添えてください。通常の校正には同梱資料を使います。

## 出力形式を指定する

たとえば `$ofuregaki 受付案内.md を推敲して、Web掲載用のHTMLにしてください` と依頼すると、HTML向けの組版を点検します。

W3Cのワーキンググループノート『[日本語組版処理の要件（JLReq）](https://www.w3.org/International/jlreq/?lang=ja)』を参考に、出力形式ごとの確認方法をまとめました。

- [Markdown・テキスト](references/jlreq-text.md)では、手動改行で句読点が行頭に来たり、数字が途中で分かれたりしていないかを確かめます。
- [Word・PDF・印刷物](references/jlreq-page.md)では、ページ末に見出しだけが残っていないか、ルビが隣の行に重なっていないかを確かめます。
- [HTML・Web](references/jlreq-web.md)では、画面幅に応じた折り返しや、日本語と英数字の間隔を確かめます。

## ライセンス

公用文の資料は文化庁掲載の建議と解説、訓令、告示をAIR_MOUSが要約・編集したものです。原典の利用には文部科学省ウェブサイト利用規約が適用されます。[出典・編集内容と利用条件](references/bunka-notice.md)をご覧ください。

同梱の[MITライセンス](LICENSE)は、AIR_MOUS独自の文章とコードに適用します。JLReqをもとにした `references/jlreq-text.md`、`references/jlreq-page.md`、`references/jlreq-web.md` にはW3C Software and Document License (2023) が適用されます。これらの資料を含む複製物や変更版を再配布するときは、出典、変更内容、W3Cの利用条件と短い告知を記した[W3C-NOTICE.txt](references/W3C-NOTICE.txt)を添えてください。

[yomiyasu]: https://github.com/nanaism/yomiyasu
