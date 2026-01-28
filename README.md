# AWS CDK 学習プロジェクト

AWS CDKを学習するためのプロジェクトです。

## ドキュメント

環境構築から順を追って解説しています。

1. [Node.js環境のセットアップ](docs/01-nodejs-setup.md)
2. [AWS CLIのセットアップ](docs/02-aws-cli-setup.md)
3. [AWS CDKのセットアップ](docs/03-aws-cdk-setup.md)
4. [プロジェクトのセットアップ](docs/04-project-setup.md)
5. [CDK プロジェクトの構成](docs/05-cdk-project-structure.md)

## プロジェクト構成

```
.
├── docs/              # ドキュメント
├── packages/          # CDKプロジェクト群
│   ├── a-hello-cdk/
│   └── ...
└── README.md
```

## クイックスタート

環境構築済みの場合：

```bash
# Node.jsバージョンの切り替え
nvm use

# CDKプロジェクトに移動
cd packages/a-hello-cdk

# 依存関係のインストール
yarn install

# デプロイ
cdk deploy
```
