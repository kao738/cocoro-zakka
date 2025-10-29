# cocoro雑貨店（模写コーディング）
学習目的の**模写コーディング**作品。HTML/CSS/JS で構築し、GitHub Pages で公開。  
公開URL: https://kao738.github.io/cocoro-zakka/

## 作品のポイント
- firstView：JSでフェード演出（transform競合回避・アクセシブル対応）
- 相対パス統一（`./image/`, `./css/`, `./js/`）→ GitHub Pagesで崩れない
- 画像最適化：下層画像に `loading="lazy"`、主要画像に `width`/`height` 付与（CLS対策）
- `prefers-reduced-motion` に対応（動きが苦手なユーザー配慮）
- `.nojekyll` 追加でPages安定化

## 使った技術
- HTML5 / CSS3（モバイルファースト、clamp, content-visibility など）
- JavaScript（IntersectionObserver, 最小構成）
- GitHub Pages（静的ホスティング）

## フォルダ構成


## ローカル確認
VS Code 拡張 **Live Server** を使用  
`index.html` を開いて「Go Live」

## 免責（著作権）
本ページは**学習目的の模写コーディング作品**です。実在の店舗・団体とは関係ありません。  
オリジナルデザインの権利は各権利者に帰属します。
