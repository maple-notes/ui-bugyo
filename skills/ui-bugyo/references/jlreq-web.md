# HTML・Webの組版

日本語の範囲に合う言語指定と、既存のスタイルを確認する。本文の折り返しは表示幅に任せる。

- 行頭に句読点や閉じ括弧、行末に開き括弧が残らないかを見る。横書きの「1,200」の途中も確認する。必要に応じて CSS の `line-break` や `word-break` を見直す。本文全体への `break-all` や、特定の幅に合わせた `<br>` の挿入を避ける。[約物と分割](https://www.w3.org/International/jlreq/?lang=ja#line-composition-sec1)
- 日本語と英数字の境目の空きはフォントやスタイルで調整する。長いURLがはみ出すときは表示部分に限って折り返しを許し、リンク先と文字列を保つ。[和欧文混植](https://www.w3.org/International/jlreq/?lang=ja#line-composition-sec2)
- ルビがあるときは親文字と読みの対応を保ち、行をまたぐ箇所や隣の行との重なりを確認する。[ルビと圏点](https://www.w3.org/International/jlreq/?lang=ja#line-composition-sec3)・[行間](https://www.w3.org/International/jlreq/?lang=ja#line_gap_arrangement_with_ruby_and_other_objects)

表示を確認できる場合は、通常幅と狭い幅で見比べ、文字を拡大しても文字の欠けや重なりがないかを見る。

[JLReqの出典・変更内容・W3Cの権利表示](W3C-NOTICE.txt)
