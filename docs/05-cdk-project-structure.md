# CDKプロジェクトの構成

`cdk init --language typescript` で作成されるファイルについて解説します。

## ディレクトリ構成

```
a-hello-cdk/
├── bin/
│   └── a-hello-cdk.ts      # エントリーポイント
├── lib/
│   └── a-hello-cdk-stack.ts # スタック定義
├── test/
│   └── a-hello-cdk.test.ts  # テストコード
├── cdk.out/                   # CDK出力（自動生成）
├── cdk.json                   # CDK設定
├── package.json               # npm設定
├── tsconfig.json              # TypeScript設定
├── jest.config.js             # Jest設定
├── .gitignore
└── .npmignore
```

---

## bin/a-hello-cdk.ts

**CDKアプリケーションのエントリーポイント**です。

```typescript
#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { AHelloCdkStack } from '../lib/a-hello-cdk-stack';

const app = new cdk.App();
new AHelloCdkStack(app, 'AHelloCdkStack', {
  // env: { account: '123456789012', region: 'ap-northeast-1' },
});
```

### 役割

- `cdk.App()` でCDKアプリケーションを作成
- スタックをインスタンス化してアプリに登録
- `env` オプションでデプロイ先のアカウント/リージョンを指定可能

### env オプションについて

| 設定 | 動作 |
|-----|------|
| 指定なし | 環境に依存しないテンプレートを生成（どこでもデプロイ可能） |
| `CDK_DEFAULT_*` | 現在のCLI設定（aws-vault等）のアカウント/リージョンを使用 |
| 直接指定 | 特定のアカウント/リージョンにのみデプロイ可能 |

---

## lib/a-hello-cdk-stack.ts

**スタックの定義**を行うファイルです。AWSリソースはここに記述します。

```typescript
import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';

export class AHelloCdkStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // ここにAWSリソースを定義する
  }
}
```

### 役割

- `cdk.Stack` を継承してスタッククラスを定義
- コンストラクタ内でAWSリソースを定義
- 1つのスタック = 1つのCloudFormationスタック

### 主要な概念

| 用語 | 説明 |
|-----|------|
| Stack | CloudFormationスタックに対応。リソースのグループ |
| Construct | CDKの基本単位。リソースやリソースのグループを表す |
| scope | 親要素。スタックの場合はApp |
| id | スタック内で一意な識別子 |

---

## cdk.json

**CDKの設定ファイル**です。

```json
{
  "app": "npx ts-node --prefer-ts-exts bin/a-hello-cdk.ts",
  "watch": { ... },
  "context": { ... }
}
```

### 主要な設定

| キー | 説明 |
|-----|------|
| `app` | CDKアプリを実行するコマンド |
| `watch` | `cdk watch` で監視するファイルの設定 |
| `context` | CDKの機能フラグ（Feature Flags） |

### context について

`context` にはCDKのバージョンごとの動作を制御するフラグが含まれています。新しいプロジェクトでは最新のベストプラクティスがデフォルトで有効になります。

---

## package.json

**npmの設定ファイル**です。

```json
{
  "name": "a-hello-cdk",
  "scripts": {
    "build": "tsc",
    "watch": "tsc -w",
    "test": "jest",
    "cdk": "cdk"
  },
  "devDependencies": {
    "aws-cdk": "2.x.x",
    "typescript": "~5.x.x",
    ...
  },
  "dependencies": {
    "aws-cdk-lib": "^2.x.x",
    "constructs": "^10.0.0"
  }
}
```

### 主要なスクリプト

| スクリプト | 説明 |
|-----------|------|
| `yarn build` | TypeScriptをコンパイル |
| `yarn watch` | ファイル変更を監視してコンパイル |
| `yarn test` | テストを実行 |
| `yarn cdk` | CDKコマンドを実行 |

### 主要な依存関係

| パッケージ | 説明 |
|-----------|------|
| `aws-cdk-lib` | CDKのコアライブラリ（すべてのAWSサービスを含む） |
| `constructs` | Constructの基本クラス |
| `aws-cdk` | CDK CLI（devDependencies） |

---

## tsconfig.json

**TypeScriptの設定ファイル**です。

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "strict": true,
    ...
  }
}
```

CDK用に最適化された設定が含まれています。通常は変更不要です。

---

## test/a-hello-cdk.test.ts

**テストコード**です。Jestを使用してスタックをテストします。

```typescript
import * as cdk from 'aws-cdk-lib/core';
import { Template } from 'aws-cdk-lib/assertions';
import * as HelloCdk from '../lib/a-hello-cdk-stack';

test('S3 Bucket Created', () => {
  const app = new cdk.App();
  const stack = new HelloCdk.AHelloCdkStack(app, 'MyTestStack');
  const template = Template.fromStack(stack);

  template.hasResourceProperties('AWS::S3::Bucket', {
    // 期待するプロパティ
  });
});
```

### テストの種類

| 種類 | 説明 |
|-----|------|
| Snapshot Test | 生成されるテンプレート全体を比較 |
| Fine-grained Test | 特定のリソースやプロパティを検証 |
| Validation Test | スタックの検証ルールをテスト |

---

## cdk.out/

**CDKの出力ディレクトリ**です。`cdk synth`や`cdk deploy`を実行すると生成されます。

- 生成されたCloudFormationテンプレートが格納される
- `.gitignore`に含まれているのでGitにはコミットされない
- 手動で削除しても、次回のsynth/deployで再生成される

---

## .gitignore / .npmignore

### .gitignore

Gitで管理しないファイル：

```
*.js
!jest.config.js
*.d.ts
node_modules
cdk.out
```

### .npmignore

npmパッケージに含めないファイル（ライブラリとして公開する場合）。