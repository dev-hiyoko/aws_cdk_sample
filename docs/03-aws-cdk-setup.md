# AWS CDKのセットアップ

## AWS CDK CLIのインストール

```bash
# グローバルインストール
yarn global add aws-cdk

# バージョン確認
cdk --version
```

## CDK Bootstrap

CDKを使用するAWSアカウント・リージョンで **初回のみ** 実行が必要です。

CDK Bootstrapは、CDKがデプロイに必要とするリソース（S3バケット、IAMロールなど）を作成します。

> **注意**: CDKプロジェクト（cdk.jsonがあるディレクトリ）内で実行してください。

```bash
# CDKプロジェクトに移動
cd packages/a-hello-cdk

# aws-vaultでAWS認証情報を設定
aws-vault exec my-profile

# bootstrapを実行
cdk bootstrap
```

## CDKの基本コマンド

| コマンド | 説明 |
|---------|------|
| `cdk init --language typescript` | 新しいCDKプロジェクトを初期化 |
| `cdk list` | スタック一覧を表示 |
| `cdk synth` | CloudFormationテンプレートを生成 |
| `cdk diff` | デプロイ済みスタックとの差分を表示 |
| `cdk deploy` | スタックをデプロイ |
| `cdk destroy` | スタックを削除 |

## 次のステップ

[プロジェクトのセットアップ](04-project-setup.md) に進んでください。