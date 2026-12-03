# うち味

作ってうまくいったアレンジを残して、うちの定番を育てるレシピ帳。

## ローカルで試す

```sh
pnpm install --frozen-lockfile
pnpm dev
```

レシピを1品登録して、材料や作り方を自分版として保存できます。
次に開いたときは自分版を表示します。元のレシピは上書きしません。

入力したレシピはこのブラウザにだけ保存します。
同期・バックアップはまだなく、サイトデータを消すとレシピも消えます。

## 確認

```sh
pnpm exec playwright install chromium
pnpm verify
```

Codexでのpstack利用とFE構成は[開発ガイド](docs/development.md)を参照。
