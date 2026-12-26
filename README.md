# ☁️ Unlox | Cloud Computing & DevOps – Minor Projects

A collection of academic minor projects completed as part of the **Cloud Computing & DevOps Training Program at Unlox**.

This repository documents hands-on exercises and practical implementations covering cloud infrastructure, networking, storage, identity management, containerization, CI/CD automation, Infrastructure as Code, and Kubernetes-based application deployment.

## 📚 Projects

### 01. Static Website Hosting Using AWS EC2 and S3 (Nginx)

**Objective:** Deploy a static website on an Amazon EC2 instance using Nginx and configure Amazon S3 for backup storage.

**Concepts Covered:**
- Amazon EC2 instance provisioning
- Amazon Linux 2023
- SSH connectivity and key-pair management
- Nginx installation and configuration
- Security Group configuration
- Static website hosting
- Amazon S3 bucket and file storage

📄 **Documentation:** `Minor-Project-01/minor-project-01.pdf`

---

### 02. Secure AWS Network Infrastructure Using VPC

**Objective:** Design and implement a secure AWS network infrastructure using Virtual Private Cloud (VPC) and its networking components.

**Concepts Covered:**
- Amazon VPC
- Public and Private Subnets
- Internet Gateway
- Route Tables
- Security Groups
- Network Access Control Lists (NACLs)
- Bastion Host
- Multi-tier network architecture

📄 **Documentation:** `Minor-Project-02/minor-project-02.pdf`

---

### 03. AWS IAM – Roles, Policies & Permission Best Practices

**Objective:** Implement secure identity and access management for different organizational roles using AWS IAM.

**Concepts Covered:**
- IAM Users and Groups
- Custom IAM Policies
- IAM Roles
- Principle of Least Privilege
- Multi-Factor Authentication (MFA)
- Amazon S3 access management
- EC2 instance role association
- IAM Policy Simulator
- Permission validation and AWS Organizations SCPs

📄 **Documentation:** `Minor-Project-03/minor-project-03.pdf`

---

### 04. Docker & Jenkins – CI/CD Pipeline Automation Using GitHub

**Objective:** Build and deploy a containerized web application through an automated CI/CD pipeline using Jenkins, Docker, and GitHub.

**Concepts Covered:**
- Docker installation and containerization
- Dockerfile creation
- Building and managing Docker images
- Jenkins installation and configuration
- Jenkins Pipeline using Jenkinsfile
- GitHub repository integration
- Automated source code checkout
- Docker image building through Jenkins
- Automated container deployment
- CI/CD pipeline execution and verification

**Technologies Used:** Docker, Jenkins, GitHub, Nginx, HTML, Groovy

📂 **Project Files:** `Minor-Project-04/Docker-Jenkins-Automation/`

📸 **Project Evidence:** `Minor-Project-04/Project-Evidence/`

---

### 05. End-to-End CI/CD Pipeline for React Application Using Jenkins, Docker, Terraform & Amazon EKS

**Objective:** Build, test, scan, containerize, and deploy a React application using an automated CI/CD pipeline and Kubernetes infrastructure on AWS.

**Concepts Covered:**
- React application development using Vite
- Jenkins declarative pipeline automation
- GitHub source code integration
- Automated dependency installation using npm
- Unit testing and ESLint code quality checks
- SonarQube static code analysis
- SonarQube Quality Gate verification
- Docker image creation and containerization
- Trivy image vulnerability scanning
- Docker Hub image publishing
- Infrastructure as Code using Terraform
- Amazon VPC and public/private subnet architecture
- Internet Gateway and NAT Gateway configuration
- Amazon EKS cluster provisioning
- Kubernetes Deployments and Services
- LoadBalancer-based application exposure
- Application deployment and verification

**Technologies Used:** React, Vite, Node.js, Jenkins, Docker, SonarQube, Trivy, Terraform, AWS EKS, Kubernetes, Docker Hub, Git, GitHub

📂 **Project Files:** `minor-project-05/`

📸 **Project Evidence:** `minor-project-05/screenshots/`

---

## 🛠️ Technologies & Services

| Category | Technologies |
|---|---|
| Cloud Platform | Amazon Web Services (AWS) |
| Compute | Amazon EC2, Amazon EKS |
| Storage | Amazon S3 |
| Networking | VPC, Public and Private Subnets, Route Tables, Internet Gateway, NAT Gateway |
| Security | IAM, Security Groups, NACLs, MFA, AWS Organizations SCPs |
| Containerization | Docker |
| Container Orchestration | Kubernetes, Amazon EKS |
| CI/CD | Jenkins |
| Code Quality | SonarQube, ESLint |
| Security Scanning | Trivy |
| Infrastructure as Code | Terraform |
| Image Registry | Docker Hub |
| Version Control | Git, GitHub |
| Web Server | Nginx |
| Frontend | React, Vite, HTML, CSS, JavaScript |
| Operating System | Amazon Linux 2023, macOS, Linux |
| Connectivity | SSH |
| Scripting | Groovy, Shell |

## 🎯 Learning Outcomes

Through these projects, I gained practical exposure to:

- Deploying and managing cloud-based resources on AWS.
- Hosting static websites using Amazon EC2, Nginx, and S3.
- Designing secure cloud networking environments using VPC.
- Managing user identities, roles, and permissions using AWS IAM.
- Implementing cloud security best practices.
- Containerizing applications using Docker.
- Automating application builds and deployments using Jenkins.
- Integrating GitHub with CI/CD workflows.
- Performing static code analysis using SonarQube.
- Scanning container images for vulnerabilities using Trivy.
- Provisioning cloud infrastructure using Terraform.
- Understanding Kubernetes architecture and container orchestration.
- Deploying applications on Amazon EKS.
- Exposing containerized applications using Kubernetes Services.
- Understanding end-to-end DevOps workflows and automation.

## 📁 Repository Structure

```text
.
├── README.md
│
├── Minor-Project-01/
│   └── minor-project-01.pdf
│
├── Minor-Project-02/
│   └── minor-project-02.pdf
│
├── Minor-Project-03/
│   └── minor-project-03.pdf
│
├── Minor-Project-04/
│   ├── Docker-Jenkins-Automation/
│   │   ├── index.html
│   │   ├── Dockerfile
│   │   ├── Dockerfile.jenkins
│   │   ├── Jenkinsfile
│   │   └── README.md
│   │
│   └── Project-Evidence/
│       └── Project screenshots
│
└── minor-project-05/
    ├── src/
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

## 🎓 About

**Training Institute:** Unlox  
**Program:** Cloud Computing & DevOps  
**Repository Type:** Academic Minor Project Submissions

---

*This repository serves as a record of my practical learning and progress in Cloud Computing and DevOps.*