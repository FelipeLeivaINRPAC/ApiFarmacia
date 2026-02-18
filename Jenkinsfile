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
        NAMESPACE_K3S       = 'api-authentication'
        ENVIRONMENT         = "${BRANCH_NAME}"
        IMAGE_NAME          = 'inrpac_api_authentication'
        PUBLIC_KEY_JWT      = credentials('public-key-jwt')
        PRIVATE_KEY_JWT     = credentials('private-key-jwt')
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

        stage('DEV - Eslint') {
            when {
                branch 'DEV'
            }
            steps {
                sh 'npm run lint'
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

        stage('Deploy to QA (K3s)') {
            when {
                branch 'QA'
            }
            steps {
                withCredentials([file(
                    credentialsId: 'kubeconfig-qa',
                    variable: 'KUBECONFIG'
                )]) {
                    sh """
                        kubectl set image deployment/api-authentication-deployment \
                          api-authentication=${DOCKER_REPOSITORY}/${IMAGE_NAME}:${BRANCH_NAME}-${BUILD_NUMBER} \
                          --namespace=${NAMESPACE_K3S}
                        
                        kubectl rollout status deployment/api-authentication-deployment --namespace=${NAMESPACE_K3S}
                    """
                }
            }
        }

        stage('Deploy to Production (K3s)') {
            when {
                branch 'Production'
            }
            steps {
                withCredentials([file(
                    credentialsId: 'kubeconfig-prod',
                    variable: 'KUBECONFIG'
                )]) {
                    sh """
                        kubectl set image deployment/api-authentication-deployment \
                          api-authentication=${DOCKER_REPOSITORY}/${IMAGE_NAME}:${BRANCH_NAME}-${BUILD_NUMBER} \
                          --namespace=${NAMESPACE_K3S}
                        
                        kubectl rollout status deployment/api-authentication-deployment --namespace=${NAMESPACE_K3S}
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
