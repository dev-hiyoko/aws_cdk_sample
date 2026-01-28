import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as cloudwatch from 'aws-cdk-lib/aws-cloudwatch';

export class BCloudwatchDashboardStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // CloudWatchダッシュボードを作成
    const dashboard = new cloudwatch.Dashboard(this, 'MyDashboard', {
      dashboardName: 'MyFirstDashboard',
    });

    // テキストウィジェットを追加
    dashboard.addWidgets(
      new cloudwatch.TextWidget({
        markdown: '# Hello CloudWatch\n\nCDKで作成したダッシュボードです。',
        width: 24,
        height: 3,
      }),
    );
  }
}
