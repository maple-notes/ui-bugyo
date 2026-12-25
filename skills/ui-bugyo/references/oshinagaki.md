# お品書き /oshinagaki

指定がなければ次の10件を案内する。目的があれば合うものを先に一つ挙げ、違いが分かる場合だけ別案を添える。案内にとどめ、例にある作業を実行しない。

| 呼び名 | Codexでの指定 | 用途 | 変更範囲 |
|---|---|---|---|
| `/ui-bugyo` | `$ui-bugyo` | 一覧や入力欄を備えた業務画面、作業面の広い創作ツールを設計・実装する | 依頼の範囲 |
| `/jimi` | `$ui-bugyo-jimi` | 作業に必要なものだけを残し、選んだときに明細が開くミニマルな画面を作る | 実装 |
| `/kaizen` | `$ui-bugyo-kaizen` | 既存の画面を点検し、影響と優先順位を添えて改善案を出す | 提案のみ |
| `/konmari` | `$ui-bugyo-konmari` | 重複する表示や操作を見つけ、残すものと省く手間を提案する | 提案のみ |
| `/moriawase` | `$ui-bugyo-moriawase` | 同じ要件で画面を3案比較し、希望があれば画像化を支援する | 比較のみ |
| `/omakase` | `$ui-bugyo-omakase` | お通し、定食、舟盛りから変更幅を選び、新規画面や既存画面を実装する | 実装 |
| `/teyandee` | `$ui-bugyo-teyandee` | 直前の難しい説明を、重要な注意点を残して原則3行以内に言い直す | 返答のみ |
| `/ofuregaki` | `$ui-bugyo-ofuregaki` | UI文言を自然で正確にする。文書の明示指定は従来手順 | 依頼範囲 |
| `/yabobarai` | `$ui-bugyo yabobarai` | 野暮払い。既存Webの個性を保ち、必要なら構造から改善 | 提案又は明示された実装 |
| `/oshinagaki` | `$ui-bugyo-oshinagaki` | UI奉行の10コマンドから目的に合うものを案内し、呼び出し例を示す | 案内のみ |

本体だけでも `$ui-bugyo jimi 在庫管理を作って` の形で使える。短い呼び名は本体に渡す指定。単独のスラッシュコマンドとしては登録しない。

- 新しい画面は `$ui-bugyo-jimi` で作業を試す。既存画面の問題は `$ui-bugyo-kaizen`、重複は `$ui-bugyo-konmari` で調べる。
- `$ui-bugyo-moriawase 画像で` は利用可能な Product Design と連携する。`プロンプトだけ` なら生成しない。
- `$ui-bugyo-omakase otoshi` は局所的・軽い改修（HTMLも変更可）、`teishoku` は画面内の再構成、`funamori` は画面間の導線まで再設計。省略時は定食。
- お触れ書きには利用者側の yomiyasu が必要。UIの実装や説明の簡略化には不要。
