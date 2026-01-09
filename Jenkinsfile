pipeline{
    agent any

    stages {
      stage('Build Images'){
          setps{
              sh 'docker compose build'
            }
        }

        stage('Deploy'){
            steps{
                sh 'docker compose up'
              }
          }
        
      }
  }
