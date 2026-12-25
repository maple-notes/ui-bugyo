# UI奉行の公的資料参照表

2026年12月13日の調査で確認した資料を基に、UI奉行向けに要約・編集した。左の2列は出典と原典での扱い、右の2列はAIR_MOUSの提案。原典の要求を民間の業務画面に一律に課さない。適合を判断する際は対象、適用版、試験範囲、実測結果を確認する。

表と入力はD1〜D5、操作と誤操作防止はD6〜D13、データ出力はS1〜S5、アクセシビリティの運用はS6〜S10、日本語表現はS11〜S16を参照する。

## デジタル庁デザインシステム β版 v2.18.4

部品ごとの仕様と推奨例を区別する。

|出典と箇所|原典の対象と強さ|UI奉行での応用|試験例|
|---|---|---|---|
|D1 [テーブル Rev 004・アクセシビリティ 例1〜7](https://design.digital.go.jp/dads/components/table/accessibility/)|推奨。セルと見出しの対応を単純にする。表の分割や1レコード1行は例。|台帳は原則1件1行とし、列見出しと行IDを明示する。|並べ替え後も対象IDと数量の列を、画面とアクセシビリティツリーの両方で識別できるか確認する。|
|D2 [インプットテキスト Rev 003・使い方「サポートテキスト」「エラーテキスト」](https://design.digital.go.jp/dads/components/input-text/usage/)|部品指示。入力条件を事前に示し、誤りがあれば内容と直し方を具体的に伝える。|数量の単位と範囲を欄の近くに常置し、違反時に修正例を添える。|入力の前後で条件を読めるか、範囲外の値を修正して再送できるか確かめる。|
|D3 [同 Rev 003・アクセシビリティ「エラーテキストの読み上げ」](https://design.digital.go.jp/dads/components/input-text/accessibility/)|部品指示。欄のエラーの即時読み上げに `aria-live` や `role="alert"` を使わない。必要なら `aria-describedby` で関連付ける。|欄の静的な説明と保存結果の通知を分ける。|不正値の入力時に割り込みがないか、欄に戻ると理由が分かるか、D10の結果通知も届くかを読み上げで試す。|
|D4 [同 Rev 003・アクセシビリティ「最大長」「コピー＆ペースト」](https://design.digital.go.jp/dads/components/input-text/accessibility/)|部品指示。`maxlength` による切り捨てとコピー・貼り付けの禁止を避ける。|文書名の上限を超えた場合は全文を残し、超過を知らせる。|長い日本語を貼り付け、意図せず短い名前で確定しないことを確認する。|
|D5 [カラー・共通カラー](https://design.digital.go.jp/dads/foundations/color/)（2026年8月5日更新）|DADSの指定。文字と背景は4.5対1以上、必要な枠や区切りなどの非テキスト要素と隣接背景は3対1以上。|通常、選択、エラーの状態別に、識別に使う枠と文字を記録する。|描画時の前景・背景色から比を算出し、装飾と必要な境界を分けて報告する。|

## デジタル社会推進標準ガイドライン群

各府省の対象業務に適用する。DS-670.1は2026年6月12日改定、DS-680.1とDS-680.2は2025年9月30日策定。DS-671.2は2025年10月16日編入の参考文書。

|出典と箇所|原典の対象と強さ|UI奉行での応用|試験例|
|---|---|---|---|
|D6 [DS-670.1](https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/a0942cf4/20260612_usability_guidelines.pdf) §3.4.1、§3.4.3 pp.14–15|要求。主要手続ごとに有効性・効率性・満足性等の目標を設定。段階的な試作評価は努力規定。利用者等の模擬操作で課題を特定し、仕様案に反映する。|在庫・経費・文書ごとに完了条件を定める。|人の完遂率、時間、満足度を記録する。自動操作だけで満足度を判定しない。|
|D7 [DS-670.1](https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/a0942cf4/20260612_usability_guidelines.pdf) §4.1、§4.2.1–4.2.3 pp.17–18|要求。重大な危険を特定し、誤操作の予防と被害の軽減、入力検証・支援を行う。適用が難しい製品では調達上の対策を示す。|過剰な出庫と申請の重複を試す。|在庫超過時は残数が変わらず、二重操作でも申請が1件にとどまるか保存先で照合する。|
|D8 [DS-680.1](https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/cbd5b6f6/20250930_website_guidelines.pdf) §7.1–7.3 pp.17–18|要求。見出しや関係を構造化し、役割・状態・属性を支援技術に伝える。動的な操作等には段階的な機能拡張の例外がある。|HTMLの標準部品を使い、動的に更新した後のDOMも確認する。|絞り込み・再描画後も名前と役割から操作先を特定できるか検査する。JSが必須なら無効時の案内も見る。|
|D9 [DS-671.2](https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/08ed88e1-d622-43cb-900b-84957ab87826/bf5f4482/20251016_introduction_to_web_accessibility.pdf#page=28) 第3章 p.26、図3.6|参考文書内で必須。全機能にキーボードで到達でき、フォーカスが見え、移動だけで意図せず実行されないこと。|検索から確定・取消までポインタなしで行えるようにする。|Tabと逆順の移動、EnterやSpaceによる実行、移動だけでは更新しないことを確認する。|
|D10 [DS-671.2](https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/08ed88e1-d622-43cb-900b-84957ab87826/bf5f4482/20251016_introduction_to_web_accessibility.pdf#page=28) 第3章 p.35、図3.22|参考文書内で個別対応。検索結果や通知の変化を読み上げ、ダイアログ開閉時にフォーカスを移す。|保存結果には対象IDを含める。取消時は起点に戻す。|実際の読み上げで結果を確認する。ツリーだけを調べた場合は読み上げ未確認と記録する。|
|D11 [DS-680.1](https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/cbd5b6f6/20250930_website_guidelines.pdf) §8.1–8.2.2 p.19|努力。端末に応じた表示と、国民向けフロントサービスのある行政サービスサイトでのDADS採用。調達開始時は最新版を参照し、その後の更新は費用対効果等を考慮する。|書体や配色は自社仕様に置き、参照した部品の版を別に記録する。|狭幅と拡大時の読順と操作を別々に試す。参照版を上げるときは変更箇所を再試験する。|
|D12 [DS-680.2](https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/a02f877e/20250930_web_content_guidelines.pdf) §9.6 p.29、第10章 p.31|努力。色・形・位置だけに頼らない表現が例。多言語対応には言語別の作成、対訳、抄訳の選択肢がある。|状態名と操作名を日英で対応付ける。|色なしでも状態が読めるか、言語を変えても同じID・金額・処理結果になるか照合する。|
|D13 [DS-680.2](https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/a02f877e/20250930_web_content_guidelines.pdf) §14.1.2 p.38|努力。データカタログ所収の資料群等について情報を提供する場合、タイトルや作成日等の共通メタデータを付ける。|内部文書にも文書ID、件名、日付の定義を用意する。|一覧と出力データの同じ文書を照合する。社内文書を公開する必要はない。|

## 総務省の統計表の表記方法（2020年12月18日）とe-Statの結果表 Ver.1.2

各府省がe-Statで公表する対象表についての取り決め。

|出典と箇所|原典の対象と強さ|UI奉行での応用|試験例|
|---|---|---|---|
|S1 [指定版 別紙1-1](https://www.soumu.go.jp/main_content/000723697.pdf#page=4)／[1.2 項目1 p.4](https://www.e-stat.go.jp/estat/html/machine-readable-stats-format.pdf#page=5)|要求。標準化された形式等で提供し、説明付きの報告書を掲載する場合も基データを別に登録する|帳票の印刷と、権限内の明細出力を分ける|期間・部門を絞り、出力した明細と画面の対象件数・合計を照合する|
|S2 [指定版 別紙1-2〜1-4](https://www.soumu.go.jp/main_content/000723697.pdf#page=3)／[1.2 項目2-1〜2-3、2-5](https://www.e-stat.go.jp/estat/html/machine-readable-stats-format.pdf#page=2)|要求。Excelでは1セルに1データを入れ、数値の属性を保ち、セル結合や項目名の省略を避ける|品番・品名・在庫数を別々に持つ。複合見出しの画面からも独立した明細を出せるようにする|品番「0012」を文字列として保持し、表を並べ替えた後も各行の倉庫を復元できるか調べる|
|S3 [1.2 項目4-1〜4-3 pp.24–26](https://www.e-stat.go.jp/estat/html/machine-readable-stats-format.pdf#page=25)・[4-5〜4-7 pp.28–29](https://www.e-stat.go.jp/estat/html/machine-readable-stats-format.pdf#page=29)|要求。CSVは先頭に変数名を置き、1行に1件、1項目に1値を収める。単位は変数名と同じ欄に付す|金額は見出しを「金額（円）」、値を半角数字にする。画面の日英表記と出力仕様を別に定める|画面の「12,500円」が出力では12500になり、合計を再計算できるか確認する|
|S4 [1.2 項目4-9 pp.30–32](https://www.e-stat.go.jp/estat/html/machine-readable-stats-format.pdf#page=31)・[4-11 p.34](https://www.e-stat.go.jp/estat/html/machine-readable-stats-format.pdf#page=35)|要求と例外。時間軸に指定コードや西暦を使い、和暦には西暦を併記する。秘匿等の特殊記号を同じ数値列に置ける条件がある|日付の交換形式を YYYY-MM-DD に固定し、数量のゼロ・未集計・非開示を区別する|元号をまたぐ日付の順序を確認する。未集計や非開示が0に変わらないか調べる|
|S5 [1.2 項目4-12〜4-14 pp.35–36](https://www.e-stat.go.jp/estat/html/machine-readable-stats-format.pdf#page=36)|引用符でコンマの誤読を防ぐ例。空行で分断せず、1ファイルに1組のデータとするよう求める|CSV専用の読み書き処理を用いる。見栄えのための空行や別の集計表を混ぜない|コンマと二重引用符を含む品名を出力して別のCSV処理系で読み、列数・値・件数を照合する|

## 総務省「みんなの公共サイト運用ガイドライン」2024年版

公的機関向け。国立国会図書館WARPの保存版を参照。

|出典と箇所|原典の対象と強さ|UI奉行での応用|試験例|
|---|---|---|---|
|S6 [5.1.1 pp.60–61](https://warp.ndl.go.jp/20250821/20250802071407/www.soumu.go.jp/main_content/000945249.pdf#page=65)|要求。公式サイトを優先する。組織が運用する職員向けWebシステムやPDFも対象に含む|ログイン後の作業と出力帳票も評価範囲に記載する|申請者・承認者の画面、エラー、添付資料、出力を列挙し、試験から外した範囲と理由を残す|
|S7 [3.2 p.37](https://warp.ndl.go.jp/20250821/20250802071407/www.soumu.go.jp/main_content/000945249.pdf#page=42)|要求。新規構築前に方針を策定し、構築時にJIS X 8341-3:2016のAA準拠と試験・公開を求める。WCAG 2.2への対応は可能な限り推進|案件ごとに規格・版・評価範囲を決め、試作の達成状況を個別に示す|合格の表示に対応する基準別の証拠があるか確認する。未試験項目を合格数に含めない|
|S8 [6.3.2 p.115](https://warp.ndl.go.jp/20250821/20250802071407/www.soumu.go.jp/main_content/000945249.pdf#page=120)・[9.3 p.162](https://warp.ndl.go.jp/20250821/20250802071407/www.soumu.go.jp/main_content/000945249.pdf#page=167)|公開前の確認を要求。複数の方法を併用するよう推奨。キーボード操作は理解を深める方法の一例|自動検査、キーボード、支援技術でそれぞれ確認する|マウスを使わずに抽出・編集・取消・再選択を行い、フォーカスと読み上げ内容を別に記録する|
|S9 [6.3 p.99](https://warp.ndl.go.jp/20250821/20250802071407/www.soumu.go.jp/main_content/000945249.pdf#page=104)|更新時の確認と指摘への対応を求める。障害者・高齢者等からの意見収集は努力事項|不具合を再現できるように、操作と期待値を対で残す|同じ手順・環境で修正前後を比べる。当事者の確認がなければその旨を記す|
|S10 [3.2 p.37](https://warp.ndl.go.jp/20250821/20250802071407/www.soumu.go.jp/main_content/000945249.pdf#page=42)・[7.2 pp.146–148](https://warp.ndl.go.jp/20250821/20250802071407/www.soumu.go.jp/main_content/000945249.pdf#page=151)|年1回の取組評価と年度末までの結果公開を要求。別に年1回のJIS試験と結果公開も求める。専門知識を持つ第三者への依頼は検討事項|運用体制の評価と画面の技術試験を分けて管理する|規格の版、対象、環境、判定、残課題を記録し、画面変更時に再試験する。外部公開は承認の対象とする|

## 文化庁掲載の文化審議会建議「公用文作成の考え方」（2022年1月7日）

S11〜S16は、AIR_MOUSが建議と解説を画面設計向けに要約・編集したもの。[出典と利用条件](bunka-notice.md)を参照。文書の作成・推敲には[お触れ書きの手順](ofuregaki.md)を使う。

公用文の読み手に応じた表現の手引。

|出典と箇所|原典の対象と強さ|UI奉行での応用|試験例|
|---|---|---|---|
|S11 Ⅰ-1、2 [建議（3）／PDF 5](https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/93651301_01.pdf#page=5)|公用文の表記原則。一般向けの解説等では、読み手に応じた仮名書きや送り仮名の補足も認める|帳票の正式名称は保持し、入力案内は読み手に合わせる|制度名・帳票名・人名を機械的な置換で変えていないか照合する|
|S12 Ⅰ-4 [建議（3）／PDF 5](https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/93651301_01.pdf#page=5)、[解説 p.15／PDF 27](https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/93651301_01.pdf#page=27)|横書きの算用数字と大きな数の3桁区切りが原則。概数などには例外がある|金額表示には桁区切りを使う。入力値、識別子、交換用数値には別の規則を設ける|S3と併せて、金額と先頭ゼロ付き伝票番号を保存・再表示・出力して照合する|
|S13 Ⅰ-6、Ⅱ-2〜4 [建議（5）／PDF 7](https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/93651301_01.pdf#page=7)、[解説 pp.22–24／PDF 34–36](https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/93651301_01.pdf#page=34)|推奨。略語には元の語を示し、専門語や外来語は場面に合わせて維持・説明・言い換えを選ぶ|「引当」の意味を在庫の画面内で確認できるようにする。日英の用語と業務上の意味を対応付ける|初めて使う人が実在庫と引当可能数を区別できるか確かめる|
|S14 Ⅱ-5、6 [建議（6）／PDF 8](https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/93651301_01.pdf#page=8)、[解説 pp.25–27／PDF 37–39](https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/93651301_01.pdf#page=37)|推奨。程度・期間の曖昧さや重複を避け、読み手に合う語を選ぶ|申請期限には規定された締切日時と必要な場合は時間帯を示す|期限直前・ちょうど・直後の処理が表示の意味と一致するか判定する|
|S15 Ⅲ-1、2 [建議（7）／PDF 9](https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/93651301_01.pdf#page=9)、[解説 pp.30–31／PDF 42–43](https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/93651301_01.pdf#page=42)|推奨。相手に合う文体を統一し、標題で主題と文書の性格を示す|「確認」だけで済ませず「経費申請の取消」のように対象と操作を示す|見出しとボタン名だけで、申請を取り消す操作と確認画面を閉じる操作を区別できるか調べる|
|S16 Ⅲ-3、4 [建議（8）／PDF 10](https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/93651301_01.pdf#page=10)、[解説 pp.32–34／PDF 44–46](https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/93651301_01.pdf#page=44)|推奨。一文の論点を絞り、結論を早めに示す|「保存できませんでした。金額を1円以上にしてください。」のように結果と修正方法を分ける。下限は業務に合わせる|検証エラーを起こし、利用者が保存の成否と修正対象を言い当て、入力を失わず再試行できるか確認する|
