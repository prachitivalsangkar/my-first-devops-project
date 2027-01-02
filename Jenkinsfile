pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Fetching application from GitHub'
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building Docker image'
                sh 'docker build -t student-management-app .'
            }
        }

        stage('Verify Image') {
            steps {
                sh 'docker images student-management-app'
            }
        }

        stage('Deploy Container') {
            steps {
                echo 'Deploying Student Management System'

                sh '''
                    docker rm -f student-app || true

                    docker run -d \
                    --restart unless-stopped \
                    -p 3000:3000 \
                    --name student-app \
                    student-management-app
                '''
            }
        }

        stage('Test Application') {
            steps {
                sh 'sleep 5'
                sh 'curl -f http://localhost:3000'
            }
        }
    }
}pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out Student Management System'
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building Docker image'
                sh 'docker build -t student-management-app .'
            }
        }

        stage('Verify Image') {
            steps {
                sh 'docker images student-management-app'
            }
        }
    }
}
