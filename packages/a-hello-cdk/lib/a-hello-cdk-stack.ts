import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as s3 from 'aws-cdk-lib/aws-s3';

export class AHelloCdkStack extends cdk.Stack {
  // scope: 親要素（通常はApp）
  // id: スタックの識別子（CloudFormationスタック名のベース）
  // props: オプション設定（env, description, tagsなど）
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    // 親クラス（cdk.Stack）のコンストラクタを呼び出し
    // スタックをscopeに登録し、基本設定を初期化
    super(scope, id, props);

    // S3バケットを作成
    new s3.Bucket(this, 'MyFirstBucket', {
      // スタック削除時にバケットも削除（学習用）
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      // バケット内のオブジェクトも自動削除（学習用）
      autoDeleteObjects: true,
    });
  }
}
