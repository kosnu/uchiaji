# 開発環境

## Codexでpstackを使う

このリポジトリを開いたCodexで、冒頭に `$poteto-mode` を付けて依頼する。手でスキルを順に選ぶのではなく、入口が依頼に応じて実行手順を選ぶ。課題ごとに単体のスキルを使ってもいい。

### 最初の練習

- **調査**: `$poteto-mode 元レシピと自分版をどう保存・表示しているか、コードと既存テストを根拠に確認して。コードは変えないで。`
- **試作**: `$poteto-mode スマホで元レシピと自分版を切り替えるUIを2案、使い捨ての試作で比較して。アプリ本体は変更しないで。`

現時点の対象は調査と試作。うち味向けに範囲を限定した入口で、本家の全機能版ではない。機能実装や自動マージを行う手順は有効にしていない。

[snapshot: backnotprop/pstack](https://github.com/backnotprop/pstack/tree/0bd986baf1396abce4fdfbf9b9fad072c9ef1c5c) のうち、確認したスキルと2つの手順書、Codex用メタデータを `.agents/skills/` に固定した。[MITライセンス](pstack/LICENSE)を参照。上流の全体モード、セットアップフック、自動更新、別サービスへの送信と有料モデルの利用は含めない。上流のスキルは差分を読んで必要なものだけ更新する。

## フロントエンド

[ViteのReactプラグインとReact Compiler](https://vite.dev/blog/announcing-vite8)を、いまのレシピ画面を変更せずに試す。手書きのメモ化を増やす前に、コンパイラで生成したビルドが既存の操作を保つかを見る。レシピ1品では性能向上を前提にしない。

- `pnpm build`: Compilerあり。
- `UCHIAJI_REACT_COMPILER=0 pnpm build`: 比較用のCompilerなし。
- `pnpm verify`: 型チェック・本番ビルド後、その成果物をブラウザで検証。
- `pnpm test`: ビルド済みの成果物だけをブラウザで再確認。

次にUIを変えるときは、標準のHTML/CSSで足りるかを先に見る。たとえばレシピと自分版を切り替える遷移では [View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/ViewTransition) を比較できる。動きを減らす設定や非対応ブラウザでも操作は変えない。UIの新機能・アニメーション自体はこのセットアップに含めない。
