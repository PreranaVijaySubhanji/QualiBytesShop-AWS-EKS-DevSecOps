pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'preranavijaysubhanji/qualibyteshop:v1'
        AWS_REGION   = 'ap-south-1'
        EKS_CLUSTER  = 'qualibyteshop-dev-eks'
        DOCKER_EXE   = 'C:\\Users\\Prerana\\AppData\\Local\\Programs\\DockerDesktop\\resources\\bin\\docker.exe'
    }

    stages {

        stage('Git Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Node.js Application Build') {
            steps {
                dir('app') {
                    bat 'npm ci'
                    bat 'npm run build'
                }
            }
        }

        stage('Docker Image Build') {
            steps {
                bat '"%DOCKER_EXE%" build -f app/src/Dockerfile -t %DOCKER_IMAGE% app'
            }
        }

        stage('Trivy Security Scan') {
            steps {
                bat '"%DOCKER_EXE%" run --rm -v /var/run/docker.sock:/var/run/docker.sock aquasec/trivy:latest image %DOCKER_IMAGE%'
            }
        }

        stage('Docker Hub Push') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASS'
                )]) {
                    bat 'echo %DOCKER_PASS% | "%DOCKER_EXE%" login -u %DOCKER_USER% --password-stdin'
                    bat '"%DOCKER_EXE%" push %DOCKER_IMAGE%'
                    bat '"%DOCKER_EXE%" logout'
                }
            }
        }

        stage('AWS EKS Deployment') {
            steps {
                bat 'aws eks update-kubeconfig --region %AWS_REGION% --name %EKS_CLUSTER%'
                bat 'kubectl apply -f kubernetes/'
                bat 'kubectl rollout status deployment/qualibyteshop -n qualibyteshop --timeout=180s'
            }
        }
    }

    post {
        success {
            echo 'QualiBytesShop CI/CD Pipeline completed successfully!'
        }

        failure {
            echo 'Pipeline failed. Check the stage logs.'
        }
    }
}