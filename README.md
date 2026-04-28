# Portfolio Interviewer CLI 🚀

Gemini CLI を活用して、ポートフォリオリポジトリを面接官の視点から客観的に分析する CLI ツールです。README、package.json、src 構成、および求人票の内容を統合的に解析し、想定質問・技術的な強み・弱点・README 改善案を自動生成します。ポートフォリオを提出する前に、自身のプロジェクトを「面接で自信を持って説明できる状態」に整えることを強力にサポートします。

## 📝 プロジェクト概要

`portfolio-interviewer` は、GitHubなどのポートフォリオ用リポジトリをAI（Gemini）が客観的に分析し、採用面接で聞かれそうな技術的質問、プロジェクトの強み・弱み、そしてREADMEの改善案を提案するツールです。

「自分のコードのどこが深掘りされるか分からない」「技術選定の理由を言語化したい」という求職者の悩みを解決するために開発されました。

## 💡 開発背景

エンジニアの採用面接において、自身のポートフォリオに対する深い理解と、技術的決断の言語化は非常に重要です。しかし、自分一人では「当たり前」だと思っている実装が、面接官にとっては「なぜそうしたのか？」という格好の質問材料になることが多々あります。

このツールは、AIを「模擬面接官」として活用し、客観的な視点からリポジトリをレビューさせることで、面接の準備を効率化し、より質の高いポートフォリオへとブラッシュアップすることを目的としています。

## ✨ 主な機能

- **リポジトリ構造解析**: `package.json`, `README.md`, `src/` 配下のディレクトリ構造をスキャン。
- **AI面接レポート生成**: 
    - 🎤 **想定質問**: 技術選定や設計意図に関する深掘り質問を生成。
    - 💪 **技術的な強み**: 良い設計、使用ライブラリの適切な活用などを評価。
    - ⚠️ **技術的な弱点**: 欠落している要素（テスト、エラー処理等）や深掘りされると危うい点を指摘。
    - 📝 **README改善案**: 採用担当者に響く構成や情報の追加提案。
    - 🚀 **企業向け紹介文**: 面接の冒頭で使える魅力的なプロジェクト概要を提案。
- **求人票連携**: 応募先の職務記述書（Job Description）に基づいた最適化。
- **Markdown出力**: `reports/interview-report.md` として保存。

## 🛠 技術スタック

- **Runtime**: Node.js (TypeScript)
- **CLI Framework**: [Commander.js](https://github.com/tj/commander.js)
- **File System**: `fs-extra`, `glob`
- **LLM Integration**: Gemini CLI (via `child_process`)

## 📦 インストール方法

```bash
# リポジトリをクローン
git clone https://github.com/yourusername/portfolio-interviewer.git
cd portfolio-interviewer

# 依存関係のインストール
npm install

# ビルド
npm run build

# ローカルでリンク（pi コマンドとして使用可能にする場合）
npm link
```

## 🚀 使い方

### 基本的な実行
解析したいリポジトリのパスを指定します。

```bash
pi /path/to/your/portfolio
```

### 求人票に合わせた最適化 (`--job`)
特定の企業向けにカスタマイズされたアドバイスが欲しい場合、求人票をテキストファイルとして渡します。

```bash
pi /path/to/your/portfolio --job job-description.txt
```

### AI連携なしで実行 (`--no-ai`)
Gemini CLIがない環境や、コマンドの動作確認のみを行いたい場合に。

```bash
pi /path/to/your/portfolio --no-ai
```

## 🤖 Gemini CLI 連携の仕組み

本ツールは、Googleの [Gemini CLI](https://github.com/google/gemini-cli) を内部で呼び出しています。

1. **データ抽出**: `analyzer` がリポジトリ内のコード構成、依存関係、既存のドキュメントをJSON化。
2. **プロンプト構築**: 抽出したデータを、プロフェッショナルな面接官の役割を演じる高度なプロンプトに埋め込み。
3. **実行**: `execFileSync` を介して `gemini` コマンドを実行し、厳格なJSONフォーマットで回答を受信。
4. **パース & フォールバック**: 応答からJSONを抽出し、失敗した場合は用意されたモックデータへフォールバックする堅牢な設計。

## 📄 出力レポート例 (`interview-report.md`)

```markdown
# Portfolio Interview Report

## 🎤 想定質問
- なぜ CLI フレームワークに Commander.js を採用したのですか？
- `execFileSync` を用いた外部 CLI (Gemini) 連携において、セキュリティやエラーハンドリングで工夫した点は？

## 💪 技術的な強み
- TypeScript による厳格な型定義により、解析データの構造が堅牢に保たれている。
- README や package.json だけでなく src のファイル構造まで網羅的にスキャンできている。

## ⚠️ 技術的な弱点・深掘り懸念点
- 現時点ではソースコードの中身までは解析していないため、実装ロジックの詳細に関する質問への備えが必要です。
...
```

## 🛠 今後の改善予定
