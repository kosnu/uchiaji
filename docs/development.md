# 開発環境

## Codexでpstackを使う

このリポジトリを開いたCodexで、目的に合ったスキルを `$` から選ぶ。リポジトリに含まれるためグローバルインストールは不要。

| 何をしたいか | 呼び出すスキル |
| --- | --- |
| 依頼の境界を確認する、検証できる問いにする | `$in-your-own-words`、`$sharpen` |
| 問題の捉え方を見直す | `$reframe` |
| 保存や表示を支える状態の持ち方を考える | `$principle-model-the-domain` |
| 小さく再現できる不具合を直す | `$tdd` |
| テストが実装詳細に依存していないか、実際に動くかを確認する | `$principle-test-behavior-not-implementation`、`$principle-prove-it-works` |
| 文書を推敲する | `$unslop` |

### 最初の練習

1. `$sharpen 元レシピと自分版の切り替えで、現状の仕様と決めていないことを分けて。変更はせず、確認方法を一つ選んで。`
2. `$principle-test-behavior-not-implementation その確認と既存のPlaywrightテストを見比べて。重複するならテストを増やさないで。`
3. `$principle-prove-it-works 選んだ確認を実行し、結果と未確認事項を分けて。`

[snapshot: backnotprop/pstack](https://github.com/backnotprop/pstack/tree/0bd986baf1396abce4fdfbf9b9fad072c9ef1c5c) のうち、確認したテキストとCodex用メタデータだけを `.agents/skills/` に固定した。[MITライセンス](pstack/LICENSE)を参照。全体モード、セットアップフック、自動更新、別サービスへの送信と有料モデルの利用は含めない。上流のスキルは差分を読んで必要なものだけ更新する。

## フロントエンド

[ViteのReactプラグインとReact Compiler](https://vite.dev/blog/announcing-vite8)を、いまのレシピ画面を変更せずに試す。手書きのメモ化を増やす前に、コンパイラで生成したビルドが既存の操作を保つかを見る。レシピ1品では性能向上を前提にしない。

- `pnpm build`: Compilerあり。
- `UCHIAJI_REACT_COMPILER=0 pnpm build`: 比較用のCompilerなし。
- `pnpm verify`: 型チェック・本番ビルド後、その成果物をブラウザで検証。
- `pnpm test`: ビルド済みの成果物だけをブラウザで再確認。

次にUIを変えるときは、標準のHTML/CSSで足りるかを先に見る。たとえばレシピと自分版を切り替える遷移では [View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/ViewTransition) を比較できる。動きを減らす設定や非対応ブラウザでも操作は変えない。UIの新機能・アニメーション自体はこのセットアップに含めない。
