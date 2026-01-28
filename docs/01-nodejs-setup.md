# Node.js環境のセットアップ

Node.jsのバージョン管理には **nvm (Node Version Manager)** を使用します。

## nvmのインストール

```bash
# nvmのインストール
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash

# シェルの再読み込み
source ~/.zshrc  # または source ~/.bashrc

# インストール確認
nvm --version
```

## Node.jsのインストール

```bash
# プロジェクトディレクトリに移動
cd /path/to/project

# .nvmrc に指定されたバージョンをインストール
nvm install

# バージョンを切り替え
nvm use

# バージョン確認
node --version
npm --version
```

## yarnのセットアップ

Node.js 16.10以降には corepack が含まれており、yarnを簡単に有効化できます。

```bash
# corepackを有効化
corepack enable

# yarnのバージョン確認
yarn --version
```

## 次のステップ

[AWS CLIのセットアップ](02-aws-cli-setup.md) に進んでください。
