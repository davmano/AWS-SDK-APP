# Hello World ECS Fargate Application

A containerized Hello World application deployed to AWS ECS Fargate using TypeScript CDK and Azure DevOps CI/CD.

## Architecture

- **Application**: Node.js Express server serving a simple Hello World page
- **Container**: Docker container based on Node.js 18 Alpine
- **Registry**: Amazon ECR for container image storage
- **Compute**: AWS ECS Fargate for serverless container execution
- **Load Balancer**: Application Load Balancer for public access
- **Infrastructure**: AWS CDK (TypeScript) for Infrastructure as Code
- **CI/CD**: Azure DevOps pipelines for automated build and deployment

## Project Structure

```
├── app.js                          # Main Node.js application
├── package.json                    # Node.js dependencies
├── Dockerfile                      # Container definition
├── azure-pipelines.yml            # Azure DevOps CI/CD pipeline
├── infrastructure/                 # CDK Infrastructure code
│   ├── bin/app.ts                 # CDK app entry point
│   ├── lib/hello-world-ecs-stack.ts # Main infrastructure stack
│   ├── package.json               # CDK dependencies
│   ├── cdk.json                   # CDK configuration
│   └── tsconfig.json              # TypeScript configuration
└── README.md                      # This file
```

## Local Development

### Prerequisites
- Node.js 18+
- Docker
- AWS CLI configured
- AWS CDK CLI

### Running Locally

1. Install dependencies:
```bash
npm install
```

2. Build and run Docker container:
```bash
docker build -t hello-world-ecs-app .
docker run -p 3000:3000 hello-world-ecs-app
```

3. Access the application at http://localhost:3000

## Infrastructure Deployment

### Prerequisites
- AWS CLI configured with appropriate permissions
- AWS CDK CLI installed globally

### Deploy Infrastructure

1. Navigate to infrastructure directory:
```bash
cd infrastructure
npm install
```

2. Bootstrap CDK (first time only):
```bash
export CDK_DEFAULT_ACCOUNT=<your-aws-account-id>
export CDK_DEFAULT_REGION=us-east-1
cdk bootstrap
```

3. Deploy the stack:
```bash
cdk deploy
```

### Infrastructure Components

The CDK stack creates:
- **VPC**: Custom VPC with public and private subnets
- **ECR Repository**: For storing Docker images
- **ECS Cluster**: Fargate cluster for running containers
- **ECS Service**: Fargate service with 2 tasks for high availability
- **Application Load Balancer**: For public access and health checks
- **Security Groups**: Proper network security configuration
- **CloudWatch Logs**: For application logging

## CI/CD Pipeline

The Azure DevOps pipeline (`azure-pipelines.yml`) includes:

### Build Stage
- Install Node.js dependencies
- Run tests (if available)
- Build Docker image
- Push image to ECR

### Deploy Stage
- Install CDK dependencies
- Bootstrap CDK environment
- Deploy infrastructure updates
- Update ECS service with new image
- Wait for deployment completion

### Required Service Connections
- **aws-credentials**: AWS service connection with ECR and ECS permissions
- **aws-ecr-connection**: Docker registry service connection for ECR

## Application Endpoints

- **Main Page**: `/` - Returns Hello World HTML page
- **Health Check**: `/health` - Returns JSON health status

## Environment Variables

- `PORT`: Application port (default: 3000)
- `CDK_DEFAULT_ACCOUNT`: AWS account ID for CDK
- `CDK_DEFAULT_REGION`: AWS region for CDK (default: us-east-1)

## Monitoring and Logs

- Application logs are sent to CloudWatch Logs group: `/ecs/hello-world-app`
- ECS service metrics available in CloudWatch
- Load balancer health checks monitor application health

## Security

- ECS tasks run in private subnets
- Only load balancer has public access
- Security groups restrict traffic to necessary ports
- ECR repository uses IAM for access control

## Cleanup

To destroy all resources:
```bash
cd infrastructure
cdk destroy
```

## Troubleshooting

### Common Issues

1. **CDK Bootstrap Error**: Ensure AWS credentials are configured and have necessary permissions
2. **ECR Push Failed**: Verify ECR repository exists and credentials have push permissions
3. **ECS Service Unhealthy**: Check CloudWatch logs for application errors
4. **Load Balancer 503 Error**: Verify ECS tasks are running and healthy

### Useful Commands

```bash
# Check ECS service status
aws ecs describe-services --cluster hello-world-cluster --services hello-world-service

# View application logs
aws logs tail /ecs/hello-world-app --follow

# Check ECR repositories
aws ecr describe-repositories

# View CDK stack outputs
cdk list
cdk diff
```
