# U-NEXT to MyAnimeList Linker

U-NEXTの作品ページから、MyAnimeList（MAL）の該当作品ページへワンクリックで遷移できる非公式Chrome拡張機能です。

## 概要・開発背景

動画配信サービスで視聴したアニメをMyAnimeListで記録する際、毎回別タブを開いて日本語・英語タイトルを検索し直す手間を解消するために開発。

## 主な機能

- U-NEXTの作品詳細ページに「MALで開く」ボタンを自動配置
- ボタンクリック時に外部API（Jikan API）へ作品タイトルを検索し、該当作品ページを新しいタブで表示

※作品によっては異なるシーズンやOVAに飛ばされるため要調整

## 技術構成

- **Manifest Version**: 3
- **使用技術**: JavaScript (ES6+), Fetch API, DOM Manipulation
- **外部API**: Jikan API（認証不要の公開REST API）

### ファイル構成

```text
unext-to-mal/
├── manifest.json   # 拡張機能の設定・権限定義
├── content.js      # 画面監視・ボタン生成・API検索処理
└── README.md       # ドキュメント
