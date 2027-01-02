pipeline {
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
