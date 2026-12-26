# REI / LAB

高嶺玲の小さな研究室。静的サイトなのでビルド不要です。

- `index.html`: ページ構造・試験管のSVG
- `styles.css`: デザイントークン、レイアウト、レスポンシブ表示
- `experiment.js`: 有限体の積を表示するミニ実験

ローカル確認: `python3 -m http.server 8000` を実行して http://localhost:8000/ を開きます。

## デザイン方針

- [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/typography): 読みやすい文字組み、優先順位、44px以上の操作領域、フォーカス。
- [Material Design 3](https://m3.material.io/foundations/layout/canonical-examples/overview): 横幅に合わせた2列・1列の再配置。
- [Fluent 2](https://fluent2.microsoft.design/layout): スペーシングのトークン化と階層。
- [Carbon](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview): 余白の再利用と関連情報のグループ化。
- [Atlassian](https://atlassian.design/foundations/spacing): 8pxベースのリズム（4pxを補助単位に使用）。
- [Ant Design](https://ant.design/components/grid/): 24列の論理グリッドでカード・実験・プロフィールを整列。

デザインシステムの原則のみを参考にし、外部UIライブラリには依存しません。

## ブラウザ回帰検証

Playwright と Chromium を利用できる環境で `node tests/browser.cjs`。
`BROWSER_EXECUTABLE` と `SCREENSHOT_DIR` は必要に応じて指定できます。
1440、768、390、320pxで表示・フォーカス・操作領域・実験の計算・動きの軽減を検証します。
