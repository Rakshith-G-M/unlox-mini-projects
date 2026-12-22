# Docker and Jenkins Automation Using GitHub

## Minor Project 04

A simple CI/CD automation project that integrates **GitHub, Jenkins, and Docker** to automate the process of fetching source code, building a Docker image, deploying an application container, and verifying deployment.

## Project Overview

This project demonstrates a basic Continuous Integration and Continuous Deployment (CI/CD) workflow using Jenkins and Docker.

The application is a simple DevOps Automation Dashboard built using HTML and CSS. Its source code is stored in GitHub, while Jenkins automates the build and deployment process using a declarative pipeline.

## Technologies Used

- **GitHub** – Source code management and version control.
- **Jenkins** – CI/CD pipeline automation.
- **Docker** – Application containerization and deployment.
- **Nginx** – Web server for hosting the dashboard.
- **HTML and CSS** – Frontend development.
- **macOS and Docker Desktop** – Local development environment.

## Project Architecture

```text
Developer
   |
   v
GitHub Repository
   |
   v
Jenkins Pipeline
   |
   +---- Checkout Source Code
   |
   +---- Build Docker Image
   |
   +---- Deploy Docker Container
   |
   +---- Verify Deployment
   |
   v
DevOps Automation Dashboard
   |
   v
http://localhost:8082
```

## Project Structure

```text
Minor-Project-04/
│
├── Docker-Jenkins-Automation/
│   ├── index.html
│   ├── Dockerfile
│   ├── Dockerfile.jenkins
│   ├── Jenkinsfile
│   └── README.md
│
└── Project-Evidence/
```

## Implementation

### 1. Application Development

Created a DevOps Automation Dashboard using HTML and CSS. It explains the roles of GitHub, Jenkins, and Docker and presents the CI/CD workflow.

### 2. Docker Configuration

Created a Dockerfile using the Nginx Alpine image to package and serve the web application.

### 3. Jenkins Configuration

Configured Jenkins inside a Docker container and installed the Docker CLI to allow Jenkins to communicate with the Docker daemon.

### 4. GitHub Integration

Stored the project source code in GitHub. Jenkins retrieves the source code from the repository during pipeline execution.

### 5. CI/CD Pipeline

Created a declarative Jenkinsfile containing four stages:

1. **Checkout:** Retrieves source code from GitHub.
2. **Build Docker Image:** Builds the application Docker image.
3. **Deploy Container:** Runs the application in a Docker container.
4. **Verify Deployment:** Checks whether the deployed container is running.

## How to Run the Application

Build the Docker image:

```bash
docker build -t devops-dashboard:latest .
```

Run the container:

```bash
docker run -d \
  --name devops-test \
  -p 8081:80 \
  devops-dashboard:latest
```

Open the application:

```text
http://localhost:8081
