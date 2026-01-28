import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as cloudwatch from 'aws-cdk-lib/aws-cloudwatch';
// import * as s3 from 'aws-cdk-lib/aws-s3';
// import * as ssm from 'aws-cdk-lib/aws-ssm';

export class BCloudwatchDashboardStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // =====================================================
    // 別スタックのリソースを参照する方法
    // =====================================================
    //
    // 1. 直接指定（シンプル、学習用途向け）
    //    - 既存リソースの名前やARNを直接指定
    //    - メリット: シンプル、依存関係なし
    //    - デメリット: ハードコードになる
    //
    // const bucket = s3.Bucket.fromBucketName(this, 'ImportedBucket', 'バケット名');
    //
    // 2. CloudFormation Export/Import（同一アカウント内の連携）
    //    - エクスポート側: new cdk.CfnOutput(this, 'BucketName', {
    //        value: bucket.bucketName,
    //        exportName: 'MyBucketName',
    //      });
    //    - インポート側: const bucketName = cdk.Fn.importValue('MyBucketName');
    //    - メリット: 自動で依存関係を解決
    //    - デメリット: 削除順序の制約あり（参照先を先に削除できない）
    //
    // 3. SSM Parameter Store経由（本番環境推奨）
    //    - 保存側: new ssm.StringParameter(this, 'BucketNameParam', {
    //        parameterName: '/myapp/bucket-name',
    //        stringValue: bucket.bucketName,
    //      });
    //    - 参照側: const bucketName = ssm.StringParameter.valueForStringParameter(
    //        this, '/myapp/bucket-name');
    //    - メリット: 柔軟、スタック間の依存を緩やかにできる
    //    - デメリット: 別途管理が必要
    //
    // =====================================================

    // CloudWatchダッシュボードを作成
    // ダッシュボードは24列のグリッドシステム
    const dashboard = new cloudwatch.Dashboard(this, 'MyDashboard', {
      dashboardName: 'MyFirstDashboard',
    });

    // 1行目: ヘッダー（幅24 = 全幅）
    dashboard.addWidgets(
      new cloudwatch.TextWidget({
        markdown: '# My Dashboard\n\nCDKで作成したCloudWatchダッシュボードです。',
        width: 24,
        height: 2,
      }),
    );

    // 2行目: 3カラムレイアウト（8 + 8 + 8 = 24）
    dashboard.addWidgets(
      new cloudwatch.TextWidget({
        markdown: '## セクション1\n\n左カラム',
        width: 8,
        height: 4,
      }),
      new cloudwatch.TextWidget({
        markdown: '## セクション2\n\n中央カラム',
        width: 8,
        height: 4,
      }),
      new cloudwatch.TextWidget({
        markdown: '## セクション3\n\n右カラム',
        width: 8,
        height: 4,
      }),
    );

    // 3行目: 2カラムレイアウト（12 + 12 = 24）
    dashboard.addWidgets(
      new cloudwatch.TextWidget({
        markdown: '## 左半分\n\nwidth: 12',
        width: 12,
        height: 3,
      }),
      new cloudwatch.TextWidget({
        markdown: '## 右半分\n\nwidth: 12',
        width: 12,
        height: 3,
      }),
    );
  }
}
