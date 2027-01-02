
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                url: 'https://github.com/prachitivalsangkar/my-first-devops-project.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t student-management-app .'
            }
        }

        stage('Deploy Container') {
            steps {
                sh '''
                    docker rm -f student-app || true
                    docker run -d -p 3000:3000 \
                    --name student-app student-management-app
                '''
            }
        }

        stage('Test Application') {
            steps {
                sh 'curl -f http://localhost:3000'
            }
        }
    }
}

