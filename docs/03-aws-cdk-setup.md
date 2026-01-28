# AWS CDKのセットアップ

## AWS CDK CLIのインストール

```bash
# グローバルインストール
yarn global add aws-cdk

# バージョン確認
cdk --version
```

## 次のステップ

[プロジェクトのセットアップ](04-project-setup.md) に進んでください。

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
