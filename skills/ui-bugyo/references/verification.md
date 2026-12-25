# Verification and handoff

Read when verifying or handing off. Turn applicable items into observable checks for the actual product and revision. Record the environment, data setup, steps, observed result, and evidence; distinguish passed, failed, and not run. Do not treat the source example's past tests as evidence for a new implementation.

- **Task and layout:** complete a representative task on desktop and a narrow viewport. Check order, readable real content, long labels, zoom, and absence of unintended page overflow. Test layout transitions around the product's chosen breakpoints. If a data region needs horizontal scrolling, confirm controls and context remain usable.
- **Input and state:** operate with pointer, keyboard, and touch or an appropriate touch simulation; verify visible focus, semantic names and states, selection versus active activity, disabled behavior, and an alternative to dragging. Test editing with IME and keyboard shortcuts where relevant. Compare primary-control bounds across state changes when layout stability matters.
- **Data:** test loading, empty, pending, completion, failure, cancellation, and conflict as applicable. Edit and reload against the real persistence layer or a clearly identified test substitute; verify the authoritative saved value. Exercise a lost response or concurrent update if the workflow must handle it, and verify that work can be recovered without silent overwrite.
- **Motion and accessibility:** repeat the essential task with reduced motion; check keyboard order, visible focus, text and control contrast, zoom, and meaningful announcements. Use assistive technology and real devices when available; simulation and automated checks do not establish full accessibility or device compatibility.
- **Geometry and interruption:** where position or size represents a value, compare the displayed geometry with the actual value, including edge and small cases. Exercise the actual gesture, intermediate state, cancellation, and alternate input—not just the final numeric value.
- **Handoff:** record changed decisions and reasons, source of truth, test results and evidence, relevant deviations, known limitations, and untested browsers, devices, integrations, or assistive technology. Do not claim deployment or a connection that was not performed.

## 共通デザインの必須確認

各項目を達成・未達・未確認で記録する。未達は修正して再確認し、未達・未確認が一つでも残っていれば要件をすべて満たしたとは報告しない。

- **配色**　[ライトとダーク](design-language.md#ライトとダーク)の両方で、端末への追従と明示した設定の優先を確認する。編集中に切り替え、対象IDと入力値を照合する。入力欄、標準部品、チェックの有無、選択、フォーカス、エラー、読み取り専用、未保存、ダイアログに別の配色が混ざっていないか確かめる。文字は4.5対1、操作の識別に必要な枠と印は3対1を目安に実際の隣接色と測る。

- **文言**：対象画面にキャッチコピーや宣伝調のサブタイトルがなく、操作と判断に必要な案内だけがある。
- **アイコン**：表示と要素を確認し、アイコンがSVGで、絵文字やUnicode記号を代用していない。アイコンだけのボタンには操作名がある。
- **開閉矢印**　全画面の選択欄、メニュー、折りたたみで、部品の右端から矢印の右端までが12pxか確認する。狭い画面、長い選択肢、ホバー、フォーカス、開閉時も矢印が消えたり文字と重なったりしないか調べる。
- **選択とフォーカス**：通常・ホバー・選択・キーボードフォーカスを操作し、片側だけの色付き強調線やタブの下線がないことを確かめる。選択とフォーカスを区別できることも確認する。
- **書体**　操作部のページタイトルと主要見出しは Gen Interface JP Display 400、本文・フォームは Gen Interface JP 400を基本とする。作品の書体は作品側の指定と照合する。実際に描画した日本語の書体をブラウザの Rendered Fonts などで確かめる。CSSの宣言だけでは確認済みにならない。取得不可や代替書体での表示は未達、確認手段がなければ未確認とする。
- **ハイライト**：隣接項目へ移動しても選択を失わず、当たり判定が動かない。初回は位置をアニメーションさせず、スクロールとリサイズ後も位置が合う。カード間の溝、ドラッグ中、タッチ、縮小モーションでは装飾を出さない。
- **狭幅・拡大**：320 CSS px相当と文字200%を別々に確認する。長い日本語の見出し、ボタン、実データに近い長さの値を使う。必要な横スクロールは表やキャンバスの中に収める。Webでは初期表示・選択後・保存後にページ全体の `scrollWidth` と `clientWidth` を比べる。差があれば、はみ出した要素の位置と幅を調べる。検索欄ではアイコンと入力文字の重なりも見る。ページ全体を `overflow-x: hidden` で切って済ませない。
- **見本の範囲**　[業務台帳](../assets/demo.html)は日英の表示と操作を試すための見本。試用データはブラウザの `localStorage` に保存する。初期状態を試すときは新しいブラウザコンテキストを使う。本番の認可、同時更新、同期は対象システムで別途確認する。

## 創作ツールで追加する操作試験

1. 同じ画面寸法、作品、用紙、表示条件で、初期表示とパネルを開いた状態を撮る。操作欄の段数と高さ、紙面やキャンバスの見える幅と高さを記録する。作品を縮小して見かけ上の表示範囲を増やしていないか確認する。
2. 編集箇所を選択して書式を適用し、設定を開閉して取り消す。選択範囲、編集位置、未保存の内容を確認する。集中表示があれば、解除ボタンとEscapeの両方を試す。日本語変換の取消と競合しないか確かめる。
3. 狭幅、文字拡大、タッチで、隠した操作を再び呼び出せるか試す。操作領域の実寸、キーボードフォーカス、開閉状態を確認する。保存失敗や競合の通知は集中表示中も確認する。
4. 印刷や書き出しに対応する場合は、同じ原稿から生成した出力と画面を照合する。用紙寸法、改ページ、書式、文字の欠けを確認し、操作部が出力に混ざらないことを確かめる。

## 台帳で追加する操作試験

1. Aに入力し、検索または分類変更でBだけを表示する。クリックとEnterのどちらでもA、Bとも更新されないか確かめる。Aを一覧に戻し、入力が残ること、1回の確定でAだけが変わることを保存先で照合する。結果不明のまま条件を解除しても再送を許さない。
2. 画面上のID、DOM上の行見出し、アクセシビリティツリーの名前と選択状態を別々に読み取る。表示言語や並びが変わっても、同じ対象と結果を特定できるか調べる。座標の再生、エージェントの自律操作、実際の読み上げは別々に記録する。
3. 入力条件が事前に分かり、エラー後も説明を読めることを確認する。通常時、選択時、エラー時の入力枠と背景の色を測る。強制配色で選択とフォーカスが区別できるか目視する。
4. 一覧の通常行の高さ、文字サイズ、見える列を記録する。分類と一覧の隣接項目の間で磁気ハイライトが動き、選択した面とフォーカスが残るか確認する。タッチで操作領域を測る。行数だけで効率向上を判断しない。
5. 同じ行の品番、品名、数値、余白を順に押し、いずれも同じIDの詳細が開くか調べる。文字のドラッグでは選択行が変わらず、未保存のまま別行への移動を取り消すと入力が残ることを確かめる。
6. 入力する前にAを選ぶ。Bだけになる検索、0件の検索、検索解除、並べ替えを行い、明細が常にAか確認する。Aが条件外の間はBを選択済みにせず、保存を止める。未選択から始めた画面では明示的な選択まで未選択のままにする。
7. 「校正中」3件のうち1件を「修正待ち」に変えて保存する。検索語と分類を保ったまま残り2件が表示され、保存したID・新工程・一覧から外れた理由を照合できるか確かめる。最後の1件が外れる場合も試す。台帳の見本では「下書き」の経費を申請して再現する。
8. 締切の前日・当日・翌日と完了扱いの例外を用意する。日付と工程の変更前後、再読込後の判定を照合する。幅320pxと390pxでは主な識別情報と判断する値を横スクロールなしで読めるか、日付が途中で改行されていないかを見る。文字200%は別に確認する。
9. 地味版の初期画面で、依頼にないロゴや全工程に付く色記号が増えていないかを点検する。通常行と折り返した行の実測を分け、必要な警告まで消していないかも確かめる。
