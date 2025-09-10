import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class NoteTakerStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // creating a Cognito user pool
    const userPool = new cdk.aws_cognito.UserPool(this, "UserPool", {
      selfSignUpEnabled: true,
      signInAliases: { email: true },
    });

    // creating a Cognito user pool client
    const userPoolClient = new cdk.aws_cognito.UserPoolClient(
      this,
      "UserPoolClient",
      {
        userPool,
        authFlows: {
          userPassword: true,
        },
      }
    );

    // creating a DynamoDB table for tasks
    const taskTable = new cdk.aws_dynamodb.Table(this, "TaskTable", {
      partitionKey: { name: "id", type: cdk.aws_dynamodb.AttributeType.STRING },
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // creating a Lambda function to handle API requests
    // this function will manage CRUD operations for the to-do items
    const apiLambda = new cdk.aws_lambda.Function(this, "ApiLambdaHandler", {
      runtime: cdk.aws_lambda.Runtime.NODEJS_LATEST,
      handler: "handler.main",
      code: cdk.aws_lambda.Code.fromAsset("lambda"),
      environment: {
        TODO_TABLE_NAME: taskTable.tableName,
      },
    });

    // Grant the Lambda function permissions to interact with the DynamoDB table
    taskTable.grantReadWriteData(apiLambda);

    // integration between API Gateway and Lambda
    var lambdaIntegration = new cdk.aws_apigateway.LambdaIntegration(apiLambda);
    // creating the API Gateway
    const api = new cdk.aws_apigateway.LambdaRestApi(this, "ApiGateway", {
      handler: apiLambda,
      proxy: false,
    });

    // creating a Cognito user pool authorizer
    const authorizer = new cdk.aws_apigateway.CognitoUserPoolsAuthorizer(
      this,
      "ApiGatewayAuthorizer",
      {
        cognitoUserPools: [userPool],
      }
    );

    // Define the options for the "todos" resource
    var todoResourceOptions = {
      authorizer,
      authorizationType: cdk.aws_apigateway.AuthorizationType.COGNITO,
    };

    // Create the "todos" resource
    const todoResource = api.root.addResource("todos");
    // Define the methods for the "todos" resource
    todoResource.addMethod("POST", lambdaIntegration, todoResourceOptions);
    todoResource.addMethod("GET", lambdaIntegration, todoResourceOptions);
    todoResource.addMethod("PUT", lambdaIntegration, todoResourceOptions);
    todoResource.addMethod("DELETE", lambdaIntegration, todoResourceOptions);
    todoResource.addMethod("OPTIONS", lambdaIntegration);
  }
}
