# プロジェクトのセットアップ

## 新規プロジェクトの場合

### 1. プロジェクトディレクトリの作成

```bash
cd packages
mkdir a-hello-cdk
cd a-hello-cdk
```

### 2. CDKプロジェクトの初期化

```bash
cdk init --language typescript
```

### 3. AWS認証

```bash
aws-vault exec my-profile
```

### 4. Bootstrap（初回のみ）

```bash
cdk bootstrap
```

### 5. コードの確認

```bash
# TypeScriptのコンパイル
yarn build

# テストの実行
yarn test
```

### 6. CloudFormationテンプレートの生成

```bash
cdk synth
```

生成されたテンプレートは `cdk.out/` に出力されます。  
デプロイ前に生成されるテンプレートを確認したい場合に実行する。  

### 7. 差分確認

```bash
cdk diff
```

デプロイ前に変更内容を確認します。

### 8. デプロイ

```bash
cdk deploy
```

### 9. スタックの削除

```bash
cdk destroy
```

作成したAWSリソースを削除します。

---

## 既存プロジェクトの場合

### 1. プロジェクトディレクトリに移動

```bash
cd packages/a-hello-cdk
```

### 2. 依存関係のインストール

```bash
yarn install
```

### 3. AWS認証

```bash
aws-vault exec my-profile
```

### 4. コードの確認

```bash
yarn build
yarn test
```

### 5. 差分確認

```bash
cdk diff
```

### 6. デプロイ

```bash
cdk deploy
```

### 7. スタックの削除

```bash
cdk destroy
```

---

## よく使うコマンド

| コマンド | 説明 |
|---------|------|
| `cdk list` | スタック一覧を表示 |
| `cdk diff` | デプロイ済みスタックとの差分を表示 |
| `cdk synth` | CloudFormationテンプレートを生成 |
| `cdk deploy` | スタックをデプロイ |
| `cdk deploy --all` | 全スタックをデプロイ |
| `cdk destroy` | スタックを削除 |
| `yarn watch` | TypeScriptのコンパイル（watchモード） |
| `yarn test` | テストの実行 |