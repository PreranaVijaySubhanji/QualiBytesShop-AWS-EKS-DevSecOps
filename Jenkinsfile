
pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'preranavijaysubhanji/qualibyteshop:v1'
        AWS_REGION   = 'ap-south-1'
        EKS_CLUSTER  = 'qualibyteshop-dev-eks'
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
                bat '"C:\\Program Files\\Docker\\Docker\\resources\\bin\\docker.exe" build -f app/src/Dockerfile -t preranavijaysubhanji/qualibyteshop:v1 app'
            }
        }

        stage('Trivy Security Scan') {
            steps {
                bat 'docker run --rm -v /var/run/docker.sock:/var/run/docker.sock aquasec/trivy:latest image --severity HIGH,CRITICAL --exit-code 0 %DOCKER_IMAGE%'
            }
        }

        stage('Docker Hub Push') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASS'
                )]) {
                    bat 'echo %DOCKER_PASS% | docker login -u %DOCKER_USER% --password-stdin'
                    bat 'docker push %DOCKER_IMAGE%'
                    bat 'docker logout'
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
