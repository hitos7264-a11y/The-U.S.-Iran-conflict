# 米国とイランの戦争 2026.4.20

> スマホ特化・モダンUIの戦争レポート Webサイト。ファクトチェック訂正反映済み。

---

## 📱 プロジェクト概要

**目的:** 2026年2月28日の米イスラエル開戦から4月20日までの「米国とイランの戦争」を、一次資料に基づき、スマホでの閲覧に完全特化したモダンUIで提示する。

**特徴:**
- 📱 モバイルファースト設計(最大幅520px、ボトムナビ+サイドドロワー)
- 🎨 ダークモード基調のモダンUI(radial gradient + glass morphism + accent red)
- 🔍 用語集の検索機能
- 📑 タブ・アコーディオン・インタラクティブ要素
- 🛡️ ファクトチェック訂正6件を**全ページ**に反映
- ⚡ 軽量(外部CDN: Google Fonts / Font Awesome のみ)

---

## ✅ 実装済み機能

| # | ページ | URL | 内容 |
|---|---|---|---|
| 1 | ホーム | `index.html` | ヒーロー・統計・ナビグリッド・LIVEティッカー |
| 2 | 戦争 年表 | `timeline.html` | 5フェーズ全50+項目、訂正反映ボックス付き |
| 3 | 開戦までの経緯 | `overview.html` | 12日戦争→2/28まで、ハメネイ暗殺、国際法論争 |
| 4 | 軍事作戦の実態 | `military.html` | Tabs: 米イスラエル/イラン/見通しのズレ |
| 5 | 新指導部と国内 | `iran.html` | モジュタバ師プロフィール、国内分裂、ディアスポラ |
| 6 | 地域への波及 | `region.html` | Tabs: レバノン/湾岸/フーシ/海上封鎖 |
| 7 | 総合見取り図 | `summary.html` | 5つの構造的結論、三すくみ分析 |
| 8 | 専門用語集 | `glossary.html` | A〜M 13カテゴリ、170+語、検索機能 |
| 9 | ファクトチェック | `factcheck.html` | 6件の訂正を差分表示・一次情報源付き |

---

## 🛡️ ファクトチェック訂正反映(6件)

本サイトは『ファクトチェック訂正事項(明確な誤りのみ)』を**最優先の信頼情報源**として採用:

1. **Roaring Lion作戦** (NOT Rolling Lion)
2. **USSブッシュ打撃群 出港日 = 3/31** (3/7は海兵隊+第82空挺の増派)
3. **ベカー高原ヘリ作戦 = 3/6夜〜7未明・約4機** (NOT 3/9・15機)
4. **ナバティーエ死者 = 国家安全保障局要員13人**のみ (レバノン軍14人は未確認)
5. **インドネシアUNIFIL隊員3人戦死 = 3/30〜31** (NOT 4/10)
6. **2025年処刑数 = 少なくとも1,639人** (IHR/ECPM第18回報告。NOT 657人)
7. **モジュタバ選出正式発表 = 3/8(日)** (NOT 3/9月曜早朝)

---

## 🗂️ ファイル構造

```
/
├── index.html             (ホーム)
├── timeline.html          (戦争 年表)
├── overview.html          (開戦までの経緯)
├── military.html          (軍事作戦)
├── iran.html              (新指導部・国内)
├── region.html            (地域波及)
├── summary.html           (総合見取り図)
├── glossary.html          (用語集)
├── factcheck.html         (訂正事項)
├── README.md
├── css/
│   └── style.css          (統一デザインシステム / 34KB+)
├── js/
│   └── app.js             (ドロワー/タブ/アコーディオン/バーアニメ)
└── source/                (元資料のバックアップ)
    ├── main.txt
    ├── timeline.txt
    ├── glossary.txt
    └── factcheck.txt
```

---

## 🎨 デザインシステム

### カラー
- **背景:** `#07080c` (Deep war black)
- **アクセント赤:** `#ef3b4a` (炎・危険・戦闘)
- **アクセント琥珀:** `#f5a623` (警告・政治)
- **アクセント青:** `#4c8dff` (外交・米国色)
- **アクセント緑:** `#22c55e` (訂正反映・イラン色)

### フォント
- 本文: Noto Sans JP
- 見出し: Noto Serif JP (重厚感)
- 数字/コード: JetBrains Mono

### コンポーネント(一部)
- `.hero` `.topbar` `.bnav` `.drawer` (ナビ系)
- `.card` `.stat` `.kv` `.callout` `.quote` (情報カード)
- `.timeline .tl-item` (年表、訂正反映ボックス付)
- `.fc-diff` (誤⇔正の差分表示)
- `.acc` (アコーディオン)
- `.tabs .tab` (タブ切替)
- `.casbar` (横棒グラフ)
- `.chip` (タグ)
- `.ticker` (ニュースティッカー)
- `.navgrid .navcard` (ホームのナビグリッド)

### インタラクション
- タブ切替 (`data-tab-group` / `data-tab`)
- アコーディオン開閉
- サイドドロワー(右スライド)
- スクロールフェードイン (IntersectionObserver)
- 横棒グラフのバーアニメーション
- 用語集の検索フィルタ(動的hide)
- LIVEティッカーの自動スクロール(60秒周期)

---

## 🚫 意図的に**導入していない**要素

- **進捗バー(プログレスバー):** ユーザーの要望により非導入。

---

## 🛠 使用技術

- Pure HTML5 / CSS3 / Vanilla JavaScript
- Google Fonts (Noto Sans JP / Noto Serif JP / JetBrains Mono)
- Font Awesome 6.4.0 (CDN)
- 外部JSフレームワーク **不使用**(軽量)

---

## 📊 主要データ (2026.4.20時点)

| 指標 | 値 |
|---|---|
| 開戦からの日数 | 52日 |
| 関与国・地域 | 9+ |
| 米兵KIA | 13〜15 |
| 米兵負傷 | 300〜538 |
| レバノン死者 | 2,167 (4/15保健省) |
| 米ガソリン | $4+/ガロン |
| UAE迎撃累計 | 弾道537 / 巡航26 / ドローン2,256 |

---

## 🔄 今後の拡張(次のステップ候補)

- [ ] 地図ビジュアライゼーション(ホルムズ海峡・湾岸基地)
- [ ] Chart.js/ECharts による迎撃実績の動的チャート
- [ ] PWA対応(オフライン閲覧)
- [ ] 多言語(英語版)
- [ ] 関連人物の相関図(Mojtaba周辺の権力構造)
- [ ] 4/22以降の停戦延長情報の自動更新フィード
- [ ] 情報源へのリンクリスト(一次ソース原文URL集)

---

## 📚 主要情報源

**政府・軍:** CENTCOM, 米海軍公式リリース, Department of Defense Casualty Announcement, アウン大統領発表, インドネシア政府発表, 国連事務総長

**報道:** Reuters, Al Jazeera, Al Arabiya, New York Times, Guardian, PBS, NPR, USNI News, Navy Times, iranintl, BBC, ABC, ワシントンポスト, タイムズ, ル・ポワン, ドイチェ・ヴェレ, Army Recognition, SOFREP

**NGO・研究機関:** HRANA, Iran Human Rights(IHR), ECPM, Amnesty International, 国境なき医師団, Just Security, クインシー研究所, ブルッキングス研究所, ASIL(米国際法協会)

**一次学術:** IAEA, Wikipedia「2026 Iranian supreme leader election」

---

## 🚀 公開

デプロイは **Publishタブ** から1クリックで公開できます。

---

**© 2026 War Documentation Project**
本サイトは報道と人権記録のための非営利プロジェクトです。
