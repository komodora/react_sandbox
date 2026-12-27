# react_sandbox

React と Next.js の機能、ライブラリ、設計手法を小さく動くコードで試す学習用リポジトリ。

| ディレクトリ | 中身 |
|---|---|
| `react/` | Vite + React。Next.js がなくても試せるネタ（`src/topics/`）と、再利用する部品（`src/components/`） |
| `next/` | Next.js（App Router）。Server Components やキャッシュなど、Next.js でしか試せないネタ |

## セットアップ

[mise](https://mise.jdx.dev/) で Node、Bun、Task を入れてから、依存をインストールする。

```sh
mise install
task install
```

## よく使うコマンド

```sh
task dev:react   # React アプリ（http://localhost:5173）
task dev:next    # Next.js アプリ（http://localhost:3000）
task storybook   # 部品の確認（http://localhost:6006）
task test        # React アプリのテスト（Vitest）
task lint        # Biome でチェック
task format      # Biome で修正
task build       # 両方のアプリをビルド
```

すべてのタスクは `task --list` で確認できる。
