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

### UIとスタイル

UIコンポーネントの第一選択は [Base UI](https://base-ui.com/react/overview/about)。ボタンやフォーム部品も含め、対応する部品があればまず Base UI を使う。見出しやレイアウト、対応する部品がない要素は標準HTMLで構成する。Radix UIは使わない。スマホで入力を伴う部品はソフトキーボード表示中も確かめる。

スタイルは CSS Modules で部品に閉じ、色や余白の共通値はCSS変数に置く。必要な箇所で OKLCH、コンテナクエリ、[@starting-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@starting-style) などの標準機能を使う。

最初の試作は元レシピと自分版の切り替え。スマホで「その場で切り替える」と「別画面として見せる」を比較し、迷わず元に戻れる方を選ぶ。動きが役に立つ場合だけ [View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/ViewTransition) を試す。動きを減らす設定や非対応ブラウザでも同じ操作ができること。本番の画面変更やUI依存の追加は、試作で必要性を確認してから。
