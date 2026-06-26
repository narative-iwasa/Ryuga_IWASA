---
title: "Astro View Transitions の魔法"
pubDate: 2026-06-25
description: "Astro の View Transitions API を使って、SPA (Single Page Application) のような滑らかなページ遷移アニメーションを最小限のコードで実現する方法を解説します。"
author: "Narative Team"
tags: ["Astro", "WebDesign", "UX"]
---

# Astro View Transitions の魔法

現代の Web 開発において、優れたユーザー体験（UX）を提供する上で、ページ遷移のアニメーションは重要な役割を果たします。従来の静的サイトジェネレーター（SSG）では、ページ遷移のたびにブラウザが完全にリロードされ、一瞬画面が白くなったり、状態がリセットされたりしていました。

Astro はバージョン 3 から **View Transitions** を標準でサポートし、静的サイトの高速さを維持したまま、まるでシングルページアプリケーション（SPA）のような滑らかな画面遷移を容易に実装できるようになりました。

## 基本的なセットアップ

Astro で View Transitions を導入するのは驚くほど簡単です。共通の `Layout.astro` などの `<head>` タグ内に、`<ViewTransitions />` コンポーネントを追加するだけです。

```astro
---
import { ViewTransitions } from 'astro:transitions';
---
<html>
  <head>
    <title>My Portfolio</title>
    <ViewTransitions />
  </head>
  <body>
    <!-- コンテンツ -->
  </body>
</html>
```

これだけで、同一ドメイン内のすべてのリンク移動が自動的に傍受され、デフォルトのフェードアウト/フェードインアニメーションが適用されます。

## ダークモード等での状態の維持

View Transitions を使う際、最も直面しやすい課題の1つが「JavaScript の状態の再実行」です。通常の `DOMContentLoaded` イベントは最初のページ読み込み時にしか発火しないため、別ページに遷移した後に JavaScript で制御している要素（ダークモードのトグルなど）が動作しなくなります。

Astro では、以下のような専用のイベントリスナーが提供されています：

- `astro:page-load`: ページの初回読み込み、および View Transitions による遷移完了後の両方で発火します。
- `astro:after-swap`: 新しいページの DOM が現在のページと入れ替わった直後に発火します。

例えば、ダークモードを維持するためには以下のように記述します：

```html
<script>
  function setupTheme() {
    // テーマ切り替えスイッチの初期化処理
  }

  // 初回ロード時
  setupTheme();
  // ページ遷移後
  document.addEventListener('astro:page-load', setupTheme);
</script>
```

これによって、別ページに移動してもダークモードの設定やスクリプトが正しく引き継がれ、シームレスな操作感が維持されます。

## まとめ

Astro の View Transitions は、静的サイトのメリットである「圧倒的な表示速度・SEO性能」を損なうことなく、SPA と同等以上の「リッチで滑らかなインタラクション」を提供するための強力なツールです。ぜひあなたのポートフォリオサイトにも導入して、ワンランク上のユーザー体験を設計してみてください！
