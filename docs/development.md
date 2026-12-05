# 開発環境

## Codexでpstackを使う

Codexデスクトップで新しいworktreeを作るときは、ローカル環境 `uchiaji` を選ぶとpstackが自動で入る。既存のworktreeや通常のcloneでCodex CLIを使う場合は、起動前にリポジトリ内で一度だけセットアップする。

```sh
pnpm setup:pstack
```

Codexでこのリポジトリを開き、`$` メニューから `pstack:poteto-mode` を選ぶ。たとえば「スマホで元レシピと自分版を切り替えるUIを2案、使い捨ての試作で比較して。アプリ本体は変更しないで」と渡す。手順の選択はpstackに任せる。

[Codex対応の互換ミラー](https://github.com/backnotprop/pstack/tree/0bd986baf1396abce4fdfbf9b9fad072c9ef1c5c)をコミット固定で一式取得する。独自の簡易ルーターや抜粋版は同梱しない。インストール先は `.agents/skills/pstack/`。既存のインストールや変更は上書きせず、自動更新もしない。

`pnpm setup:pstack` は取得と配置だけを行う。別のコマンドである `$pstack:setup-pstack` はホームディレクトリのモデル設定を変更するため、この手順では実行しない。Codex以外が前提の機能や、利用できないモデル・ツールの動作までは保証しない。スキルのインストールは、外部送信・PR操作・マージ・デプロイの許可を与えるものではない。

## フロントエンド

[ViteのReactプラグインとReact Compiler](https://vite.dev/blog/announcing-vite8)を、いまのレシピ画面を変更せずに試す。手書きのメモ化を増やす前に、コンパイラで生成したビルドが既存の操作を保つかを見る。レシピ1品では性能向上を前提にしない。

- `pnpm build`: Compilerあり。
- `UCHIAJI_REACT_COMPILER=0 pnpm build`: 比較用のCompilerなし。
- `pnpm verify`: 型チェック・本番ビルド後、その成果物をブラウザで検証。
- `pnpm test`: ビルド済みの成果物だけをブラウザで再確認。

### コードの置き場所

- `src/main.tsx` はReactの起動、`src/app/` は画面の組み立てと全体テーマを担当する。
- 画面固有の部品、スタイル、入出力は `src/pages/<画面名>/` にまとめる。今のレシピ画面は `pages/recipe/`。
- 複数画面で使う操作が生まれたら `features/`、共有するレシピの型や保存処理は `entities/recipe/` に切り出す。特定の画面や機能を知らない共通部品だけを `shared/` に置く。使い道ができるまで層は作らない。

### UIとスタイル

UIコンポーネントの第一選択は [Base UI](https://base-ui.com/react/overview/about)。ボタンやフォーム部品も含め、対応する部品があればまず Base UI を使う。見出しやレイアウト、対応する部品がない要素は標準HTMLで構成する。Radix UIは使わない。既存の画面では Base UI の `Button` と `Input` を使い、複数行は標準の `textarea` を使う。スマホで入力を伴う部品はソフトキーボード表示中も確かめる。

スタイルは CSS Modules で部品に閉じ、色や余白の共通値は `src/app/theme.css` のCSS変数に置く。必要な箇所で OKLCH、コンテナクエリ、[@starting-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@starting-style) などの標準機能を使う。

次の試作は元レシピと自分版の切り替え。スマホで「その場で切り替える」と「別画面として見せる」を比較し、迷わず元に戻れる方を選ぶ。動きが役に立つ場合だけ [View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/ViewTransition) を試す。動きを減らす設定や非対応ブラウザでも同じ操作ができること。切り替え方の変更は、試作で必要性を確認してから。
