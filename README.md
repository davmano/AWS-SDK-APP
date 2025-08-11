# Hello World ECS Fargate Application

A containerized Hello World application deployed to AWS ECS Fargate using TypeScript CDK and Azure DevOps CI/CD.

## 🚀 **Deployment Status: LIVE**

**Application URL:** http://hello-world-alb-1768825931.us-east-1.elb.amazonaws.com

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
├── .dockerignore                   # Docker ignore file
├── azure-pipelines.yml            # Azure DevOps CI/CD pipeline
├── infrastructure/                 # CDK Infrastructure code
│   ├── bin/app.ts                 # CDK app entry point
│   ├── lib/hello-world-ecs-stack.ts # Main infrastructure stack
│   ├── package.json               # CDK dependencies
│   ├── cdk.json                   # CDK configuration
│   └── tsconfig.json              # TypeScript configuration
└── README.md                      # This file
```

## 📋 **Complete Deployment Steps & Commands Used**

### 1. AWS Authentication Setup
```bash
# Configure AWS credentials
unset AWS_ACCESS_KEY_ID
unset AWS_SECRET_ACCESS_KEY
unset AWS_SESSION_TOKEN

# Verify authentication
aws sts get-caller-identity --region us-east-1
```

### 2. Project Initialization
```bash
# Create project directory
mkdir hello-world-ecs-app
cd hello-world-ecs-app

# Initialize Node.js project
npm init -y
npm install express
```

### 3. Application Development
Created the following files:
- `app.js` - Express server with Hello World and health endpoints
- `package.json` - Node.js dependencies
- `Dockerfile` - Multi-stage container build
- `.dockerignore` - Docker ignore patterns

### 4. Infrastructure Setup (TypeScript CDK)
```bash
# Create infrastructure directory
mkdir infrastructure
cd infrastructure

# Initialize CDK project
npm init -y
npm install aws-cdk-lib constructs
npm install -D typescript @types/node ts-node

# Install CDK CLI globally
npm install -g aws-cdk

# Create CDK configuration files
# - cdk.json
# - tsconfig.json
# - bin/app.ts
# - lib/hello-world-ecs-stack.ts
```

### 5. CDK Bootstrap & Initial Deployment
```bash
cd infrastructure

# Set environment variables
export CDK_DEFAULT_ACCOUNT=151972243519
export CDK_DEFAULT_REGION=us-east-1

# Bootstrap CDK (first time setup)
cdk bootstrap

# Synthesize CloudFormation template
cdk synth

# Deploy infrastructure (initial attempt - got stuck due to missing Docker image)
cdk deploy --require-approval never
```

### 6. Docker Image Build & ECR Push
```bash
# Authenticate with ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin 151972243519.dkr.ecr.us-east-1.amazonaws.com

# Build Docker image
docker build -t hello-world-ecs-app .

# Tag for ECR
docker tag hello-world-ecs-app:latest 151972243519.dkr.ecr.us-east-1.amazonaws.com/hello-world-ecs-app:latest

# Push to ECR
docker push 151972243519.dkr.ecr.us-east-1.amazonaws.com/hello-world-ecs-app:latest
```

### 7. ECS Service Deployment
```bash
# Force new deployment with updated image
aws ecs update-service --cluster hello-world-cluster --service hello-world-service --force-new-deployment --region us-east-1

# Wait for service to stabilize
aws ecs wait services-stable --cluster hello-world-cluster --services hello-world-service --region us-east-1
```

### 8. Final CDK Deployment
```bash
cd infrastructure

# Complete CDK deployment
export CDK_DEFAULT_ACCOUNT=151972243519
export CDK_DEFAULT_REGION=us-east-1
cdk deploy --require-approval never
```

### 9. Verification & Testing
```bash
# Check ECS service status
aws ecs describe-services --cluster hello-world-cluster --services hello-world-service --region us-east-1

# Get load balancer DNS
aws elbv2 describe-load-balancers --region us-east-1

# Test application endpoints
curl -s "http://hello-world-alb-1768825931.us-east-1.elb.amazonaws.com"
curl -s "http://hello-world-alb-1768825931.us-east-1.elb.amazonaws.com/health"
```

### 10. Git Repository Setup
```bash
# Initialize git repository
git init

# Create feature branch
TIMESTAMP=$(date +%s)
git checkout -b "devin/${TIMESTAMP}-hello-world-ecs-fargate"

# Stage and commit files
git add app.js package.json Dockerfile .dockerignore README.md .gitignore azure-pipelines.yml
git add infrastructure/
git add -f .dockerignore
git commit -m "Initial commit: Hello World ECS Fargate app with TypeScript CDK"

# Add remote repository
git remote add origin https://github.com/davmano/AWS-SDK-APP.git
```

## 🏗️ **Infrastructure Components Created**

### AWS Resources Deployed:
- **ECR Repository**: `hello-world-ecs-app` (151972243519.dkr.ecr.us-east-1.amazonaws.com/hello-world-ecs-app)
- **ECS Cluster**: `hello-world-cluster`
- **ECS Service**: `hello-world-service` (2 Fargate tasks)
- **Task Definition**: `HelloWorldEcsStackHelloWorldTaskDef77D864E7:1`
- **Application Load Balancer**: `hello-world-alb-1768825931.us-east-1.elb.amazonaws.com`
- **VPC**: Custom VPC with public/private subnets
- **Security Groups**: Configured for ALB and ECS communication
- **CloudWatch Logs**: `/ecs/hello-world-app`

### Resource ARNs:
- **ECS Service**: `arn:aws:ecs:us-east-1:151972243519:service/hello-world-cluster/hello-world-service`
- **ECS Cluster**: `arn:aws:ecs:us-east-1:151972243519:cluster/hello-world-cluster`
- **ECR Repository**: `arn:aws:ecr:us-east-1:151972243519:repository/hello-world-ecs-app`

## 🧪 **Testing Results**

### Local Testing:
✅ Docker container builds successfully  
✅ Application runs locally on port 3000  
✅ Health endpoint responds correctly  

### AWS Deployment Testing:
✅ ECR repository created and image pushed  
✅ ECS service running 2/2 healthy tasks  
✅ Load balancer health checks passing  
✅ Public endpoint accessible  
✅ CDK deployment completed successfully  

### Application Endpoints:
- **Main Page**: http://hello-world-alb-1768825931.us-east-1.elb.amazonaws.com
  - Returns: "Hello World from ECS Fargate!" HTML page
- **Health Check**: http://hello-world-alb-1768825931.us-east-1.elb.amazonaws.com/health
  - Returns: `{"status":"healthy","timestamp":"..."}`

## 🔧 **Troubleshooting Steps Encountered**

### Issue 1: CDK Deployment Stuck
**Problem**: Initial CDK deployment got stuck because ECS service couldn't pull Docker image  
**Root Cause**: Docker image didn't exist in ECR yet  
**Solution**: Built and pushed Docker image to ECR first, then forced ECS service deployment  

### Issue 2: ECS Tasks Failing
**Problem**: 24 failed tasks in ECS service  
**Root Cause**: Task definition referenced non-existent Docker image  
**Solution**: Pushed image to ECR and forced new deployment  

### Commands Used for Debugging:
```bash
# Check CloudFormation stack status
aws cloudformation describe-stacks --stack-name HelloWorldEcsStack --region us-east-1

# Check ECS service events
aws ecs describe-services --cluster hello-world-cluster --services hello-world-service --region us-east-1

# Check ECR repositories
aws ecr describe-repositories --repository-names hello-world-ecs-app --region us-east-1
```

## 🔄 **CI/CD Pipeline (Azure DevOps)**

The Azure DevOps pipeline configuration is ready in `azure-pipelines.yml` and includes:

### Build Stage:
- Node.js dependency installation
- Docker image build and push to ECR
- Automated testing

### Deploy Stage:
- CDK infrastructure deployment
- ECS service updates
- Deployment verification

### Required Service Connections:
- **aws-credentials**: AWS service connection with ECR and ECS permissions
- **aws-ecr-connection**: Docker registry service connection for ECR

## 📊 **Performance & Monitoring**

### Current Configuration:
- **ECS Service**: 2 Fargate tasks (0.25 vCPU, 0.5 GB memory each)
- **Health Check**: 60-second grace period
- **Load Balancer**: HTTP health checks on port 3000
- **Logging**: CloudWatch Logs group `/ecs/hello-world-app`

### Monitoring Commands:
```bash
# View ECS service metrics
aws ecs describe-services --cluster hello-world-cluster --services hello-world-service

# Check application logs
aws logs tail /ecs/hello-world-app --follow

# Monitor load balancer health
aws elbv2 describe-target-health --target-group-arn <target-group-arn>
```

## 🔒 **Security Configuration**

- **Network**: ECS tasks run in private subnets
- **Access**: Only ALB has public internet access
- **Security Groups**: Restricted to necessary ports (80, 3000)
- **IAM**: Least privilege access for ECS tasks and CDK deployment
- **ECR**: Private repository with IAM-based access control

## 🧹 **Cleanup Commands**

To destroy all AWS resources:
```bash
cd infrastructure
cdk destroy

# Verify cleanup
aws ecs describe-clusters --clusters hello-world-cluster
aws ecr describe-repositories --repository-names hello-world-ecs-app
aws elbv2 describe-load-balancers --names hello-world-alb
```

## 📝 **Next Steps**

1. **Azure DevOps Setup**: Provide Azure credentials to complete CI/CD pipeline
2. **Monitoring**: Set up CloudWatch dashboards and alarms
3. **Security**: Implement HTTPS with SSL certificates
4. **Scaling**: Configure auto-scaling based on CPU/memory metrics
5. **Logging**: Enhanced structured logging with correlation IDs
