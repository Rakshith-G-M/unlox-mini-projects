# 🚀 End-to-End CI/CD Pipeline for React Application Using Jenkins, Docker & Amazon EKS

## 📌 Project Overview

This project demonstrates the design and implementation of an end-to-end CI/CD pipeline for a React application using modern DevOps tools and AWS cloud infrastructure.

The pipeline automates source code checkout, dependency installation, unit testing, code quality analysis, Docker image creation, vulnerability scanning, and image publishing. The application is deployed on Amazon Elastic Kubernetes Service (EKS) using Kubernetes manifests, with AWS infrastructure provisioned through Terraform.

## 🎯 Objectives

- Automate application build and testing using Jenkins.
- Integrate GitHub with Jenkins for continuous integration.
- Perform static code analysis using SonarQube.
- Verify code quality through SonarQube Quality Gate.
- Containerize the React application using Docker.
- Scan Docker images for vulnerabilities using Trivy.
- Publish Docker images to Docker Hub.
- Provision AWS infrastructure using Terraform.
- Deploy the application on Amazon EKS using Kubernetes.
- Expose the application through a Kubernetes LoadBalancer Service.

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript |
| Runtime & Package Management | Node.js, npm |
| Version Control | Git, GitHub |
| CI/CD | Jenkins |
| Code Quality | SonarQube, ESLint |
| Containerization | Docker |
| Image Registry | Docker Hub |
| Security Scanning | Trivy |
| Infrastructure as Code | Terraform |
| Cloud Platform | Amazon Web Services |
| Container Orchestration | Amazon EKS, Kubernetes |
| Scripting | Groovy, Shell |

## 🏗️ System Architecture

The project follows this automated workflow:

```text
             Developer
                 |
                 v
              GitHub
                 |
                 v
              Jenkins
                 |
                 v
       Install Dependencies
                 |
                 v
           Unit Testing
                 |
                 v
           Code Linting
                 |
                 v
        React Application Build
                 |
                 v
        SonarQube Analysis
                 |
                 v
          Quality Gate
                 |
                 v
            Docker Build
                 |
                 v
           Trivy Scan
                 |
                 v
            Docker Hub
                 |
                 v
          Amazon EKS
                 |
                 v
       Kubernetes Deployment
                 |
                 v
       LoadBalancer Service
                 |
                 v
        Public React Application
```

## 🔄 CI/CD Pipeline Stages

The Jenkins pipeline is defined in the `Jenkinsfile` and consists of the following stages:

| Stage | Description |
|---|---|
| Clean Workspace | Cleans the previous Jenkins workspace. |
| Checkout Source Code | Retrieves the application source code from GitHub. |
| Install Dependencies | Installs project dependencies using `npm ci`. |
| Unit Testing | Executes automated tests using Vitest. |
| Code Linting | Performs code quality checks using ESLint. |
| Build React Application | Generates the production build using Vite. |
| SonarQube Analysis | Performs static code analysis. |
| Quality Gate | Checks the SonarQube Quality Gate result. |
| Docker Build | Builds the application Docker image. |
| Trivy Image Scan | Scans the Docker image for HIGH and CRITICAL vulnerabilities. |
| Docker Push | Publishes the versioned and latest images to Docker Hub. |

## 🐳 Docker Containerization

The React application is containerized using Docker.

**Docker Image:**

`rakshith5513/minor-project-05:latest`

The Jenkins pipeline:
- Builds the Docker image.
- Scans the image using Trivy.
- Tags the image using the Jenkins build number and `latest`.
- Pushes both tags to Docker Hub.

**Docker Hub Repository:**  
https://hub.docker.com/r/rakshith5513/minor-project-05

## 🔐 Code Quality & Security

### SonarQube
- Performs static code analysis.
- Identifies potential code quality issues.
- Evaluates the project against the configured Quality Gate.
- The completed pipeline successfully passed the Quality Gate.

### Trivy
- Scans the Docker image for security vulnerabilities.
- Checks for HIGH and CRITICAL severity vulnerabilities.
- The completed image scan reported zero vulnerabilities.

## ☁️ AWS Infrastructure Using Terraform

Terraform was used to provision the AWS infrastructure in the **Asia Pacific (Mumbai) – `ap-south-1`** region.

**Infrastructure Components:**
- Amazon VPC (`10.0.0.0/16`)
- Two public subnets across two Availability Zones
- Two private subnets across two Availability Zones
- Internet Gateway
- Public and private route tables
- NAT Gateway
- Elastic IP
- Amazon EKS cluster
- Managed EKS worker node group

**EKS Configuration:**

| Component | Configuration |
|---|---|
| Cluster Name | `minor-project-05-eks` |
| AWS Region | `ap-south-1` |
| Kubernetes Version | `1.35` |
| Node Group | `minor-project-05-workers` |
| Instance Type | `t4g.medium` |
| Desired Nodes | 1 |

The worker node group was configured to use private subnets.

## ☸️ Kubernetes Deployment

The application was deployed on Amazon EKS using Kubernetes manifests.

### 1. Deployment

File: `kubernetes/deployment.yaml`

- Creates a Kubernetes Deployment named `minor-project-05`.
- Runs one application replica.
- Uses the Docker Hub image.
- Exposes container port 80.
- Defines CPU and memory requests and limits.

### 2. Service

File: `kubernetes/service.yaml`

- Creates a Service named `minor-project-05-service`.
- Uses the `LoadBalancer` service type.
- Exposes the application on port 80.
- Routes incoming traffic to the application pods.

The application was successfully deployed and accessed through its public LoadBalancer endpoint.

## 📁 Project Structure

```text
minor-project-05/
│
├── src/
│   └── React application source code
│
├── public/
│
├── screenshots/
│   ├── AWS-EKS-Cluster.png
│   ├── DockerHub-Image.png
│   ├── Jenkins-Pipeline-Success.png
│   ├── React-Public-Deployment.png
│   ├── SonarQube-Quality-Gate.png
│   ├── Trivy-Scan.png
│   └── kubectl.png
│
├── kubernetes/
│   ├── deployment.yaml
│   └── service.yaml
│
├── terraform/
│   ├── main.tf
│   ├── .gitignore
│   └── .terraform.lock.hcl
│
├── Dockerfile
├── Jenkinsfile
├── package.json
├── package-lock.json
└── README.md
```

## ▶️ Running the React Application Locally

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Rakshith-G-M/unlox-mini-projects.git
```

### 2. Navigate to the Project Directory

```bash
cd unlox-mini-projects/minor-project-05
```

### 3. Install Dependencies

```bash
npm ci
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Run Unit Tests

```bash
npm run test:ci
```

### 6. Run ESLint

```bash
npm run lint
```

### 7. Build the Application

```bash
npm run build
```

## 📸 Project Evidence

The `screenshots/` directory contains evidence of the project implementation and successful execution.

| Screenshot | Description |
|---|---|
| `Jenkins-Pipeline-Success.png` | Successful Jenkins CI/CD pipeline execution |
| `SonarQube-Quality-Gate.png` | SonarQube Quality Gate passed |
| `Trivy-Scan.png` | Docker image vulnerability scan |
| `DockerHub-Image.png` | Docker image published to Docker Hub |
| `AWS-EKS-Cluster.png` | AWS EKS cluster configuration |
| `kubectl.png` | Kubernetes nodes, pods, and LoadBalancer verification |
| `React-Public-Deployment.png` | Successfully deployed React application |

## ✅ Project Outcome

The project successfully demonstrates an end-to-end DevOps workflow.

- Jenkins CI/CD pipeline executed successfully.
- Automated unit testing and linting were performed.
- React production build completed successfully.
- SonarQube Quality Gate passed.
- Trivy image scan reported zero vulnerabilities.
- Docker image was successfully pushed to Docker Hub.
- AWS infrastructure was provisioned using Terraform.
- Amazon EKS cluster and managed node group were created.
- Kubernetes Deployment and LoadBalancer Service were configured.
- React application was successfully accessed through its public endpoint.

**Infrastructure Cleanup:** AWS resources created for this project were destroyed after successful deployment verification to avoid unnecessary ongoing cloud charges.

## 🎓 Learning Outcomes

Through this project, I gained practical experience in:

- Implementing end-to-end CI/CD automation.
- Integrating GitHub with Jenkins.
- Automating application testing and builds.
- Performing static code analysis using SonarQube.
- Scanning Docker images using Trivy.
- Containerizing and publishing applications using Docker.
- Provisioning AWS infrastructure using Terraform.
- Understanding Amazon EKS and Kubernetes architecture.
- Deploying containerized applications using Kubernetes.
- Exposing applications through LoadBalancer Services.
- Verifying deployments and managing cloud infrastructure.

---

**Training Institute:** Unlox  
**Program:** Cloud Computing & DevOps  
**Project:** Minor Project 05