# AWS CLIのセットアップ

## IAMユーザーの作成

AWS CLIを使用するためのIAMユーザーを作成します。

1. [AWSマネジメントコンソール](https://console.aws.amazon.com/)にログイン
2. **IAM** サービスに移動
3. 左メニューから **ユーザー** → **ユーザーの作成**
4. ユーザー名を入力（例: `cdk-user`）
5. **次へ** をクリック
6. **ポリシーを直接アタッチする** を選択
7. `AdministratorAccess` を選択（学習目的のため）
8. **次へ** → **ユーザーの作成**

### アクセスキーの作成

1. 作成したユーザーをクリック
2. **セキュリティ認証情報** タブ
3. **アクセスキーを作成**
4. **コマンドラインインターフェイス (CLI)** を選択
5. **次へ** → **アクセスキーを作成**
6. **Access Key ID** と **Secret Access Key** をメモ（後で使用）

### MFAの設定（推奨）

セキュリティ強化のためMFA（多要素認証）を設定します。

1. 作成したユーザーをクリック
2. **セキュリティ認証情報** タブ
3. **MFAデバイスの割り当て**
4. デバイス名を入力（例: `cdk-user-mfa`）
5. **認証アプリケーション** を選択 → **次へ**
6. QRコードを認証アプリ（Google Authenticator等）でスキャン
7. 連続する2つのMFAコードを入力 → **MFAを追加**
8. **MFAデバイスのARN** をメモ（`arn:aws:iam::ACCOUNT_ID:mfa/cdk-user-mfa` の形式）

---

## AWS CLIのインストール

```bash
# Homebrewを使用
brew install awscli

# インストール確認
aws --version
```

---

## 認証情報の管理

2通りの方法があります：

1. [aws configure](#方法1-aws-configure) - シンプルな方法
2. [aws-vault](#方法2-aws-vault) - セキュアな方法（推奨）

---

## 方法1: aws configure

```bash
aws configure
```

以下の情報を入力します：

| 項目 | 説明 | 例 |
|------|------|-----|
| AWS Access Key ID | IAMユーザーのアクセスキー | `AKIAIOSFODNN7EXAMPLE` |
| AWS Secret Access Key | IAMユーザーのシークレットキー | `wJalrXUtnFEMI/K7MDENG/...` |
| Default region name | デフォルトリージョン | `ap-northeast-1` |
| Default output format | 出力形式 | `json` |

---

## 方法2: aws-vault

認証情報をmacOSのキーチェーンで安全に管理する方法です。

### aws-vaultのインストール

```bash
brew install aws-vault
```

### aws-vaultに認証情報を追加

```bash
# プロファイルを追加（キーチェーンに保存される）
aws-vault add my-profile
```

Access Key IDとSecret Access Keyを入力します。

### MFAの設定（MFAを有効にした場合）

`~/.aws/config` にMFAデバイスのARNを追加します：

```
[profile my-profile]
region=ap-northeast-1
mfa_serial=arn:aws:iam::ACCOUNT_ID:mfa/MFA_DEVICE_NAME
```

例：
```
[profile my-profile]
region=ap-northeast-1
mfa_serial=arn:aws:iam::123456789012:mfa/cdk-user-mfa
```

この設定により、`aws-vault exec` 実行時にMFAコードの入力を求められます。

### 使い方

```bash
# aws-vaultのprofile確認
aws-vault list

# aws-vaultで一時的な認証情報を取得してコマンドを実行
aws-vault exec my-profile -- aws s3 ls

# サブシェルを起動（複数コマンドを実行する場合）
aws-vault exec my-profile
aws s3 ls
aws sts get-caller-identity
exit  # サブシェルを終了
```

### メリット

- 認証情報がmacOSキーチェーンで暗号化される
- 一時的な認証情報（STS）を使用するため安全

---

## 次のステップ

[AWS CDKのセットアップ](03-aws-cdk-setup.md) に進んでください。