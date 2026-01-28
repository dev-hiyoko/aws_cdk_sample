# CLAUDE.md

このファイルはClaude Codeがプロジェクトを理解するためのガイドです。

## プロジェクト概要

AWS CDKを学習するためのプロジェクトです。TypeScriptを使用してAWSリソースをコードで定義・管理します。

## 技術スタック

- **言語**: TypeScript
- **ランタイム**: Node.js v24.13.0 (LTS: Krypton)
- **IaC**: AWS CDK
- **パッケージ管理**: yarn

## ディレクトリ構成

```
.
├── docs/              # ドキュメント
├── packages/          # CDKプロジェクト群
│   ├── a-hello-cdk/  # 最初のCDKプロジェクト
│   ├── 02-xxx/        # 次のトピック
│   └── ...
├── .gitignore
├── .nvmrc
├── CLAUDE.md
└── README.md
```

各CDKプロジェクト（packages/配下）の構成：

```
packages/a-hello-cdk/
├── bin/           # CDKアプリケーションのエントリーポイント
├── lib/           # CDKスタックの定義
├── test/          # テストコード
├── cdk.json       # CDK設定ファイル
└── package.json   # npm設定ファイル
```

## よく使うコマンド

```bash
# Node.jsバージョンの切り替え
nvm use

# 各CDKプロジェクトに移動してから実行
cd packages/a-hello-cdk

# 依存関係のインストール
yarn install

# TypeScriptのコンパイル（watchモード）
yarn watch

# テストの実行
yarn test

# CloudFormationテンプレートの生成
cdk synth

# 差分確認
cdk diff

# デプロイ
cdk deploy

# スタック削除
cdk destroy
```

## コーディング規約

- CDKスタックは `lib/` ディレクトリに配置
- スタック名は PascalCase（例: `MyFirstStack`）
- コンストラクトIDは意味のある名前を使用
- リソースにはタグを付与することを推奨

## 注意事項

- デプロイ前に必ず `cdk diff` で変更内容を確認する
- 本番環境へのデプロイは慎重に行う
- 機密情報（APIキー等）はコードに直接書かず、Secrets ManagerやParameter Storeを使用する
