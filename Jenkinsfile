pipeline {
    agent any

    tools {
        nodejs 'node_v22.20.0'
    }

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    environment {
        AES_IV              = credentials('aes-iv')
        AES_KEY             = credentials('aes-key')
        DOCKER_REPOSITORY   = 'authenticationserviceinrpac'
        ENVIRONMENT         = "${env.BRANCH_NAME}"
        IMAGE_NAME          = 'inrpac_api-visor-clinico'
        MYSQL_HOST          = credentials('mysql_host_qa')
        MYSQL_DB            = credentials('mysql_database_qa')
        MYSQL_USER          = credentials('mysql_user_qa')
        MYSQL_PWD           = credentials('mysql_password_qa')
        URL_API_AUTHENTICATION  = 'http://10.5.150.103:30100'
        API_KEY_AUTHENTICATION  = credentials('api_key_service_authentication_qa')
    }

    stages {

        /* ============================
         * DEV PIPELINE
         * ============================ */

        stage('DEV - Install dependencies') {
            when {
                branch 'DEV'
            }
            steps {
                sh 'npm install'
            }
        }

        stage('DEV - Build') {
            when {
                branch 'DEV'
            }
            steps {
                sh 'npm run build'
            }
        }

        stage('DEV - Test') {
            when {
                branch 'DEV'
            }
            steps {
                sh 'npm run test'
            }
        }

        /* ============================
         * QA / PROD PIPELINE
         * ============================ */

        stage('Docker Build (QA / PROD)') {
            when {
                anyOf {
                    branch 'QA'
                    branch 'Production'
                }
            }
            steps {
                sh """
                  docker build \
                    -t ${DOCKER_REPOSITORY}/${IMAGE_NAME}:${BRANCH_NAME}-${BUILD_NUMBER} \
                    -t ${DOCKER_REPOSITORY}/${IMAGE_NAME}:${BRANCH_NAME}-latest \
                    .
                """
            }
        }

        stage('Docker Push (QA / PROD)') {
            when {
                anyOf {
                    branch 'QA'
                    branch 'Production'
                }
            }
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'docker-credentials',
                    usernameVariable: 'DOCKER_USER_LOGIN',
                    passwordVariable: 'DOCKER_PASS'
                )]) {
                    sh """
                        echo "\$DOCKER_PASS" | docker login -u "\$DOCKER_USER_LOGIN" --password-stdin
                        docker push ${DOCKER_REPOSITORY}/${IMAGE_NAME}:${BRANCH_NAME}-${BUILD_NUMBER}
                        docker push ${DOCKER_REPOSITORY}/${IMAGE_NAME}:${BRANCH_NAME}-latest
                        docker logout
                    """
                }
            }
        }

        stage('Deploy to QA (K8s)') {
            when {
                branch 'QA'
            }
            steps {
                withCredentials([file(
                    credentialsId: 'Kubeconfig-VisorClinico-QA',
                    variable: 'KUBECONFIG'
                )]) {
                    sh """
                        kubectl set image deployment/api-visor-clinico-deployment \
                          api-visor-clinico=${DOCKER_REPOSITORY}/${IMAGE_NAME}:${BRANCH_NAME}-${BUILD_NUMBER}
                        
                        kubectl rollout status deployment/api-visor-clinico-deployment
                    """
                }
            }
        }

        stage('Deploy to PROD (K8s)') {
            when {
                branch 'Production'
            }
            steps {
                withCredentials([file(
                    credentialsId: 'Kubeconfig-VisorClinico-PROD',
                    variable: 'KUBECONFIG'
                )]) {
                    sh """
                        kubectl set image deployment/api-visor-clinico-deployment \
                          api-visor-clinico=${DOCKER_REPOSITORY}/${IMAGE_NAME}:${BRANCH_NAME}-${BUILD_NUMBER}
                        
                        kubectl rollout status deployment/api-visor-clinico-deployment
                    """
                }
            }
        }
    }

    post {
        always {
            cleanWs()
        }
    }
}
