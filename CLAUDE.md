# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## リポジトリの性質

React (Next.js) の機能, ライブラリ, 設計手法を小さく動くコードで試す個人の学習用リポジトリ. プロダクトコードではないので, 動作の確認と理解のしやすさを優先する.

## 構成

React の学習と Next.js の学習が混ざらないよう, アプリを 2 つに分けている.

- `react/`: Vite + React. フレームワークに依存しない React とライブラリ (TanStack Query など) を試す
  - `src/topics/<ネタ名>/`: 勉強ネタ. `index.ts` で `Topic` を export し, `src/topics/index.ts` に登録するとサイドバーと `/topics/<slug>` に出る
  - `src/components/<名前>/`: 勉強ネタではない再利用する部品. Storybook (`task storybook`) で動作を確かめる
- `next/`: Next.js (App Router). Server Components, キャッシュ, ルーティングなど Next.js でしか試せないことを試す

ネタを置く場所は「Next.js がなくても試せるか」で決める. 試せるなら `react/` に置く.

`mise.toml` (Node, Bun, Task) と `biome.json` はルートで共有する. 主なコマンドは `task --list` で確認する.
