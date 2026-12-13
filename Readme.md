# Student Management System

## Project Description
A simple Student Management System built using HTML, CSS, and JavaScript.

The application allows users to:
- Add new students.
- Display students in a table.
- Delete students.
- Save student data using Local Storage.

## Technologies Used
- HTML
- CSS
- JavaScript
- Docker
- Nginx
- Kubernetes
- Docker Hub

## Docker Setup

### Build Docker Image
```bash
docker build -t student-management:v1 .
```

### Run Docker Container
```bash
docker run -d -p 8080:80 --name student-app student-management:v1
```

Open:
http://localhost:8080

## Docker Hub

Docker Hub Image:

abdoesawy123/student-management:v1

## Kubernetes Deployment

The application is deployed on Kubernetes using a Deployment with 3 Replicas.

### Apply Deployment
```bash
kubectl apply -f deployment.yaml
```

### Check Deployment
```bash
kubectl get deployments
```

### Check Pods
```bash
kubectl get pods
```

### Create Service
```bash
kubectl expose deployment student-deployment --type=NodePort --port=80
```

### Open Application
```bash
minikube service student-deployment
```

## Project Structure

```text
Student-Management/
├── index.html
├── style.css
├── script.js
├── Dockerfile
├── deployment.yaml
└── README.md
```

## Author
Student Management System Project