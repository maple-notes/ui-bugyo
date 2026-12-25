# Interaction and implementation

Read when designing or implementing a business interface. Select the points relevant to the workflow.

## Working context

- Put the object and action in context. Keep selection separate from transient hover or currently running activity. Redraw, silence, or pointer exit should not silently reset a user's selection or position.
- Keep a primary action's dimensions stable across its ordinary labels and pending states when a size change would shift nearby controls. Use bounded text, reserved space, or a suitable minimum size; do not truncate the action's meaning.
- For direct manipulation, separate the data geometry from hit-target size. Offer an equivalent numerical, keyboard, or other accessible path for precise or small targets. Make cancellation restore the pre-gesture value when appropriate, and do not commit a canceled gesture.
- Use the shared magnetic highlight only in adjacent choice groups, as specified in [the design language](design-language.md). It must not obscure content, move targets, intercept input, or interfere with dragging. Do not apply it to geometry-sensitive handles.
- Maintain native control behavior. For example, a decorative select arrow should leave room for long labels and must not intercept pointer events; keyboard and mobile selection still need to work.

## State and persistence

- Define what is transient, what is persisted, and who can approve it. Communicate where data is saved. Pending, failed, and uncertain outcomes are not success.
- Where concurrent editing or retries matter, use the backend's supported version or conflict mechanism. Stop unsafe overwrite, preserve recoverable edits, and reconcile an uncertain response by reading authoritative state where possible. Undo and recovery should match the data model; do not assume all tools need event sourcing.
- Loading and empty states should explain the current situation and a useful next action without pretending data exists. Keep recovery and history discoverable without displacing the primary task.
- Render external or user-authored content safely: treat HTML, scripts, event handlers, and URLs as untrusted; sanitize or render as text according to the product's needs. Check provenance and rights before reusing images, icons, or fonts.

## Accessibility and language

- Use semantic controls with accessible names, visible keyboard focus, appropriate state attributes, and announcements for consequential asynchronous changes. Avoid noisy live announcements. Check contrast and text at zoom; do not make tiny auxiliary labels carry essential information.
- Support reduced motion without changing the result. Respect touch scrolling and provide non-drag alternatives. Do not intercept shortcuts while the user types or composes text with an IME.
- Write concise, concrete labels in the user's language. Allow Japanese line breaks and mixed Latin text; use suitable fallback fonts, avoid assuming equal glyph widths, and test real strings. Avoid icon-only controls without accessible names.
- If the product includes a Markdown reader, a rendered view can be the default with an accessible source view that preserves the original text. Restrict rendering and links to the product's intended trust boundary; do not add a reader to unrelated workflows.

## 創作中の操作と保存

- 目次や設定の開閉、表示倍率の変更、集中表示の切替で、編集中の内容、選択範囲、カーソル位置、取り消し履歴を保つ。再配置後も作業していた箇所が見えるようにする。書式ボタンを押しても選択範囲を失わない。
- 補助パネルの開閉ボタンに操作名と開閉状態を持たせる。閉じたパネルの中にフォーカスを残さない。集中表示は解除ボタンとEscapeで戻せるようにする。日本語変換、ダイアログ、メニューがEscapeを使用中なら、その処理を優先する。
- 通常時は作品名と保存状態を確認できるようにする。集中表示中も保存失敗や競合は隠さない。外部編集を取り込む場合、未保存の変更があれば双方を保持し、自動上書きを止めて内容を比較できるようにする。
- 磁気ハイライトは章の一覧など、移動先を選ぶ領域に使う。作品の文字選択、描画面、ドラッグハンドルには重ねない。

## 一覧からの更新

- 詳細を開く一覧では行全体のクリックとタップを、番号ボタンと同じ選択処理に渡す。ボタンのEnterとSpaceも同じ処理を一度だけ呼ぶ。行に別のTab停止点やボタン役割を足さない。独立した操作部品、文字のドラッグ選択、スクロールは行選択から除外する。行を選ぶだけで登録や申請を実行しない。
- 表は名前、列見出し、行の識別子を持たせる。行番号や翻訳後の品名を保存キーにしない。表と詳細の両方に同じ業務IDを表示し、詳細の見出しにも含める。内側のスクロール領域と外側の一覧を同じ役割・同じ名前で重ねない。
- 一覧の検索語・分類・並び順、選択ID、入力中の値、保存状態を分ける。選択IDは初期表示時の決定、利用者の明示的な行選択、明細を閉じる操作などで変更する。再描画や検索結果の先頭行から決め直さない。入力の有無でこの原則を変えない。
- 選択中の行が見えなくなったら、IDと入力を保ち、確定を止める。明細に理由と「P-102 を一覧に戻す」のような復帰操作を置く。明示的に復帰したときだけ必要な条件を緩める。別の行に移る場合は未保存の入力を保護する。消失や権限変更による閲覧不可と、絞り込みによる非表示を区別する。
- 保存先の照合後、元の条件で一覧と件数を更新する。結果が0件でも条件を保つ。例えば「Z02を修正待ちに変更しました。校正中の一覧から外れました」と伝える。保存済みの内容を再確認できるようにし、別の原稿への自動移動や同じ申請の再送を防ぐ。利用者が自分で選んだ連続処理は、次に何を開くか事前に示す。
- 日付が判断材料なら、基準日と対象工程を先に確かめる。過去・当日・翌日、対象・除外を別々に扱う。固定の基準日を実行日の時計に置き換えない。締切変更、工程変更、再読込でも同じ判定を使い、当日を期限超過に含めない限り分けて示す。
- クリック、Enter、確認画面からの送信に同じ判定を使う。書込直前にも対象ID、現在の条件、権限、版を再確認する。条件を解除しても結果不明、競合、読取専用などの制約を解除しない。成功は保存先のIDと値を照合した後に伝える。
- 入力前に単位・範囲・形式を表示する。たとえば出庫の上限は選択した商品の残数と連動させる。残数0なら出庫できない理由を示す。エラーを欄に関連付ける際も元の説明を維持する。結果の通知には対象IDと数量・金額・版のいずれかを含める。

## 人とエージェントが同じ結果を確認するために

- 見出し、行の識別子、操作名、結果を画面に残す。例えば「P-102を3個出庫しました。在庫は9個です」と示す。一時的な通知や色だけに結果を託さない。再読込後にも明細や履歴から照合できるようにする。
- 表は `table`、列と行の見出しは `th scope="col"` と `th scope="row"` を使う。選択を示す番号ボタンの `aria-pressed`、選択行の背景、明細のIDを同じ状態から描画する。絞り込みや並べ替えに行番号を使わない。
- 入力欄には見える `label` を付ける。ボタンは「処理」「OK」より「出庫を登録」「申請を取り消す」のように結果が分かる名前にする。日本語入力の変換確定で送信しない。日英の切替時は画面と読み上げの言語をそろえ、業務IDや元の値を保つ。
- 日付や数量の表示形式と保存値を分ける。出力機能がある場合は1件1行、1項目1値を基本とし、単位、桁区切り、先頭ゼロ、空値とゼロの扱いを決める。結合セルや省略表示に依存しない。出力後に再読込してIDと値を照合する。権限外の値をDOMや出力に含めない。
