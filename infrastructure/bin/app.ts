#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { HelloWorldEcsStack } from '../lib/hello-world-ecs-stack';

const app = new cdk.App();

new HelloWorldEcsStack(app, 'HelloWorldEcsStack', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION || 'us-east-1',
  },
});
