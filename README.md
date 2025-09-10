## Note Taker

A serverless note-taking application built with AWS CDK, DynamoDB, and Lambda.

## Overview
This project deploys a backend API for managing to-do tasks. It uses AWS resources provisioned via AWS CDK (TypeScript):
- **DynamoDB Table**: Stores tasks with CRUD operations.
- **Lambda Function**: Handles API requests and interacts with DynamoDB.

## Architecture
- **AWS CDK**: Infrastructure as code for AWS resources.
- **DynamoDB**: NoSQL database for storing tasks.
- **Lambda**: Node.js function for business logic and API handling.

## Project Structure
```
├── bin/
│   └── note-taker.ts         # CDK app entry point
├── lib/
│   └── note-taker-stack.ts   # CDK stack definition (DynamoDB, Lambda)
├── lambda/
│   └── handler.js            # Lambda function code (implement CRUD logic)
├── test/
│   └── note-taker.test.ts    # Unit tests
├── package.json              # Project dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── jest.config.js            # Jest test configuration
├── README.md                 # Project documentation
```

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- AWS CLI configured
- AWS CDK installed globally (`npm install -g aws-cdk`)

### Installation
1. Clone the repository:
   ```sh
   git clone <repo-url>
   cd note-taker
   ```
2. Install dependencies:
   ```sh
   npm install
   ```

### Deployment
Deploy the stack to your AWS account:
```sh
cdk deploy
```

### Lambda Function
- The Lambda function code should be placed in the `lambda/` directory.
- The handler file should export a `main` function (e.g., `exports.main = async (event) => { ... }`).
- The function uses the environment variable `TODO_TABLE_NAME` to access the DynamoDB table.

### Testing
Run unit tests:
```sh
npm test
```

## Resources Created
- **DynamoDB Table**: `TaskTable` (partition key: `id`)
- **Lambda Function**: `ApiLambdaHandler` (Node.js runtime)

## Customization
- Modify `lib/note-taker-stack.ts` to add more AWS resources or change configuration.
- Update Lambda logic in `lambda/handler.js` as needed.

## License
MIT

